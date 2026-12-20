(() => {
  if (window.__classWorldOverlay) {
    window.__classWorldOverlay.show();
    return;
  }

  const COLORS = {
    amber: { primary: "#ed9a55", accent: "#fff0c7", dark: "#8c4e2c" },
    mint: { primary: "#78bb9a", accent: "#dbf2cf", dark: "#2f6e57" },
    sky: { primary: "#75aed6", accent: "#d5f0f2", dark: "#32698f" },
    lilac: { primary: "#aa91cf", accent: "#eee2f6", dark: "#684d92" },
    coral: { primary: "#e97c70", accent: "#ffe0cb", dark: "#a64443" }
  };

  const LEVELS = [
    { min: 0, name: "Путешественник" },
    { min: 5, name: "Исследователь" },
    { min: 15, name: "Знаток" },
    { min: 30, name: "Мастер" },
    { min: 50, name: "Легенда" }
  ];

  const HERO_SIZES = {
    small: 0.72,
    normal: 1,
    large: 1.18
  };

  const state = {
    root: null,
    stage: null,
    status: null,
    timers: null,
    scores: new Map(),
    heroes: new Map(),
    positions: new Map(),
    started: false,
    pollTimer: null,
    moveTimer: null,
    firstLoad: true,
    visible: true,
    heroSize: "normal",
    clock: {
      renderTimer: null,
      drag: null,
      layout: { positions: {}, hidden: {}, suppressed: {}, large: {} },
      stopwatch: { elapsed: 0, startedAt: Date.now(), running: true },
      oneMinute: { duration: 60 * 1000, remaining: 60 * 1000, startedAt: null, running: false, finished: false },
      tenMinutes: { duration: 10 * 60 * 1000, remaining: 10 * 60 * 1000, startedAt: null, running: false, finished: false }
    }
  };

  function normalizeHeroSize(value) {
    return Object.prototype.hasOwnProperty.call(HERO_SIZES, value) ? value : "normal";
  }

  function applyVisibility() {
    if (!state.root) return;
    state.root.style.display = "block";
    state.root.classList.toggle("is-heroes-hidden", !state.visible);
  }

  const TIMER_IDS = ["stopwatch", "oneMinute", "tenMinutes"];
  const TIMER_DEFAULT_RIGHT = { stopwatch: 16, oneMinute: 118, tenMinutes: 220 };

  function normalizeTimerLayout(value) {
    const source = value && typeof value === "object" ? value : {};
    const positions = source.positions && typeof source.positions === "object" ? source.positions : {};
    const hidden = source.hidden && typeof source.hidden === "object" ? source.hidden : {};
    const suppressed = source.suppressed && typeof source.suppressed === "object" ? source.suppressed : {};
    const large = source.large && typeof source.large === "object" ? source.large : {};
    const result = { positions: {}, hidden: {}, suppressed: {}, large: {} };
    TIMER_IDS.forEach(function (id) {
      const position = positions[id];
      if (position && Number.isFinite(Number(position.x)) && Number.isFinite(Number(position.y))) {
        result.positions[id] = { x: Number(position.x), y: Number(position.y) };
      }
      result.hidden[id] = Boolean(hidden[id]);
      result.suppressed[id] = Boolean(suppressed[id]);
      result.large[id] = Boolean(large[id]);
    });
    return result;
  }

  function timerCard(id) {
    return state.timers && state.timers.querySelector('[data-clock-card="' + id + '"]');
  }

  function clampTimerPosition(card, x, y) {
    const width = card.offsetWidth || 94;
    const height = card.offsetHeight || 82;
    return {
      x: Math.round(Math.max(8, Math.min(window.innerWidth - width - 8, x))),
      y: Math.round(Math.max(8, Math.min(window.innerHeight - height - 8, y)))
    };
  }

  function applyTimerLayout() {
    if (!state.timers) return;
    TIMER_IDS.forEach(function (id) {
      const card = timerCard(id);
      if (!card) return;
      card.classList.toggle("is-large", Boolean(state.clock.layout.large[id]));
      const sizeButton = card.querySelector("[data-clock-action^=\"size-\"]");
      if (sizeButton) {
        const large = Boolean(state.clock.layout.large[id]);
        sizeButton.textContent = large ? "A−" : "A+";
        sizeButton.setAttribute("aria-label", large ? "Уменьшить цифры таймера" : "Увеличить цифры таймера");
        sizeButton.title = large ? "Уменьшить цифры" : "Увеличить цифры";
      }
      const stored = state.clock.layout.positions[id];
      const initial = stored || {
        x: window.innerWidth - (card.offsetWidth || 94) - TIMER_DEFAULT_RIGHT[id],
        y: 16
      };
      const position = clampTimerPosition(card, initial.x, initial.y);
      card.style.left = position.x + "px";
      card.style.top = position.y + "px";
      card.hidden = Boolean(state.clock.layout.suppressed[id] || state.clock.layout.hidden[id]);
    });
    updateTimerDock();
  }

  async function saveTimerLayout() {
    try {
      const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
      await chrome.storage.local.set({
        classWorldOverlayPreferences: {
          ...(stored.classWorldOverlayPreferences || {}),
          timerLayout: state.clock.layout
        }
      });
    } catch (error) {
      // Таймер остаётся рабочим, если браузер временно не дал доступ к storage.
    }
  }

  function updateTimerDock() {
    if (!state.timers) return;
    const dock = state.timers.querySelector("[data-timer-dock]");
    if (!dock) return;
    const labels = { stopwatch: "Общий", oneMinute: "1 мин", tenMinutes: "10 мин" };
    const hiddenIds = TIMER_IDS.filter(function (id) { return state.clock.layout.hidden[id] && !state.clock.layout.suppressed[id]; });
    dock.hidden = hiddenIds.length === 0;
    dock.innerHTML = hiddenIds.map(function (id) {
      return '<button type="button" data-clock-action="show-' + id + '">Показать: ' + labels[id] + '</button>';
    }).join("");
  }

  function setTimerHidden(id, hidden) {
    if (!TIMER_IDS.includes(id)) return;
    state.clock.layout.hidden[id] = Boolean(hidden);
    applyTimerLayout();
    saveTimerLayout();
  }

  function setTimerLarge(id, large) {
    if (!TIMER_IDS.includes(id)) return;
    state.clock.layout.large[id] = Boolean(large);
    applyTimerLayout();
    saveTimerLayout();
  }

  function startTimerDrag(event) {
    const handle = event.target.closest("[data-timer-drag]");
    if (!handle || event.target.closest("button") || event.button !== undefined && event.button !== 0) return;
    const card = handle.closest("[data-clock-card]");
    if (!card) return;
    event.preventDefault();
    const rect = card.getBoundingClientRect();
    state.clock.drag = {
      id: card.dataset.clockCard,
      pointerId: event.pointerId,
      card: card,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top
    };
    card.classList.add("is-dragging");
    if (card.setPointerCapture) card.setPointerCapture(event.pointerId);
  }

  function moveTimerDrag(event) {
    const drag = state.clock.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    event.preventDefault();
    const position = clampTimerPosition(drag.card, event.clientX - drag.offsetX, event.clientY - drag.offsetY);
    state.clock.layout.positions[drag.id] = position;
    drag.card.style.left = position.x + "px";
    drag.card.style.top = position.y + "px";
  }

  function endTimerDrag(event) {
    const drag = state.clock.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag.card.classList.remove("is-dragging");
    if (drag.card.hasPointerCapture && drag.card.hasPointerCapture(event.pointerId)) drag.card.releasePointerCapture(event.pointerId);
    state.clock.drag = null;
    saveTimerLayout();
  }

  function formatTime(milliseconds) {
    const seconds = Math.max(0, Math.floor(milliseconds / 1000));
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    const hours = Math.floor(minutes / 60);
    const minuteText = String(hours ? minutes % 60 : minutes).padStart(2, "0");
    const secondText = String(rest).padStart(2, "0");
    return hours ? String(hours).padStart(2, "0") + ":" + minuteText + ":" + secondText : minuteText + ":" + secondText;
  }

  function clockValue(clock) {
    if (!clock.running || !clock.startedAt) return clock.remaining === undefined ? clock.elapsed : clock.remaining;
    const passed = Date.now() - clock.startedAt;
    return clock.remaining === undefined ? clock.elapsed + passed : Math.max(0, clock.remaining - passed);
  }

  function snapshotCountdown(clock) {
    clock.remaining = clockValue(clock);
    clock.startedAt = null;
    clock.running = false;
    if (clock.remaining <= 0) clock.finished = true;
  }

  function updateTimerView() {
    if (!state.timers) return;
    const stopwatch = state.clock.stopwatch;
    const oneMinute = state.clock.oneMinute;
    const tenMinutes = state.clock.tenMinutes;
    const stopwatchValue = clockValue(stopwatch);
    const oneMinuteValue = clockValue(oneMinute);
    const tenMinutesValue = clockValue(tenMinutes);

    state.timers.querySelector('[data-clock-value="stopwatch"]').textContent = formatTime(stopwatchValue);
    state.timers.querySelector('[data-clock-value="oneMinute"]').textContent = formatTime(oneMinuteValue);
    state.timers.querySelector('[data-clock-value="tenMinutes"]').textContent = formatTime(tenMinutesValue);

    const stopwatchButton = state.timers.querySelector('[data-clock-action="toggle-stopwatch"]');
    stopwatchButton.textContent = stopwatch.running ? "Пауза" : "Старт";
    stopwatchButton.setAttribute("aria-label", stopwatch.running ? "Поставить секундомер на паузу" : "Запустить секундомер");

    ["oneMinute", "tenMinutes"].forEach(function (id) {
      const clock = state.clock[id];
      const value = id === "oneMinute" ? oneMinuteValue : tenMinutesValue;
      const card = state.timers.querySelector('[data-clock-card="' + id + '"]');
      const toggle = state.timers.querySelector('[data-clock-action="toggle-' + id + '"]');
      card.classList.toggle("is-finished", value <= 0);
      toggle.textContent = clock.running ? "Пауза" : value <= 0 ? "Повторить" : "Старт";
      toggle.setAttribute("aria-label", clock.running ? "Поставить таймер на паузу" : value <= 0 ? "Запустить таймер заново" : "Запустить таймер");
    });

    if (oneMinute.running && oneMinuteValue <= 0) snapshotCountdown(oneMinute);
    if (tenMinutes.running && tenMinutesValue <= 0) snapshotCountdown(tenMinutes);
  }

  function startTimerLoop() {
    if (state.clock.renderTimer) return;
    updateTimerView();
    state.clock.renderTimer = window.setInterval(updateTimerView, 250);
  }

  function toggleStopwatch() {
    const stopwatch = state.clock.stopwatch;
    if (stopwatch.running) {
      stopwatch.elapsed = clockValue(stopwatch);
      stopwatch.startedAt = null;
      stopwatch.running = false;
    } else {
      stopwatch.startedAt = Date.now();
      stopwatch.running = true;
    }
    updateTimerView();
  }

  function resetStopwatch() {
    const stopwatch = state.clock.stopwatch;
    stopwatch.elapsed = 0;
    stopwatch.startedAt = Date.now();
    stopwatch.running = true;
    updateTimerView();
  }

  function toggleCountdown(id) {
    const clock = state.clock[id];
    const current = clockValue(clock);
    if (clock.running) {
      snapshotCountdown(clock);
    } else {
      if (current <= 0) {
        clock.remaining = clock.duration;
        clock.finished = false;
      }
      clock.startedAt = Date.now();
      clock.running = true;
    }
    updateTimerView();
  }

  function resetCountdown(id) {
    const clock = state.clock[id];
    clock.remaining = clock.duration;
    clock.startedAt = Date.now();
    clock.running = true;
    clock.finished = false;
    updateTimerView();
  }

  function timerMarkup() {
    return '<aside class="cw-timers" aria-label="Таймеры урока">' +
      '<section class="cw-timer" data-clock-card="stopwatch"><div class="cw-timer__top" data-timer-drag title="Перетащить таймер"><span class="cw-timer__drag" aria-hidden="true">⠿</span><span class="cw-timer__title">Общий</span><button type="button" class="cw-timer__size" data-clock-action="size-stopwatch" aria-label="Увеличить цифры секундомера" title="Увеличить цифры">A+</button><button type="button" class="cw-timer__close" data-clock-action="hide-stopwatch" aria-label="Скрыть общий секундомер">×</button></div><strong data-clock-value="stopwatch">00:00</strong><div><button type="button" data-clock-action="toggle-stopwatch">Пауза</button><button type="button" class="cw-timer__reset" data-clock-action="reset-stopwatch" aria-label="Сбросить общий секундомер">↺</button></div></section>' +
      '<section class="cw-timer" data-clock-card="oneMinute"><div class="cw-timer__top" data-timer-drag title="Перетащить таймер"><span class="cw-timer__drag" aria-hidden="true">⠿</span><span class="cw-timer__title">1 минута</span><button type="button" class="cw-timer__size" data-clock-action="size-oneMinute" aria-label="Увеличить цифры таймера" title="Увеличить цифры">A+</button><button type="button" class="cw-timer__close" data-clock-action="hide-oneMinute" aria-label="Скрыть таймер на одну минуту">×</button></div><strong data-clock-value="oneMinute">01:00</strong><div><button type="button" data-clock-action="toggle-oneMinute">Старт</button><button type="button" class="cw-timer__reset" data-clock-action="reset-oneMinute" aria-label="Перезапустить таймер на одну минуту">↺</button></div></section>' +
      '<section class="cw-timer" data-clock-card="tenMinutes"><div class="cw-timer__top" data-timer-drag title="Перетащить таймер"><span class="cw-timer__drag" aria-hidden="true">⠿</span><span class="cw-timer__title">10 минут</span><button type="button" class="cw-timer__size" data-clock-action="size-tenMinutes" aria-label="Увеличить цифры таймера" title="Увеличить цифры">A+</button><button type="button" class="cw-timer__close" data-clock-action="hide-tenMinutes" aria-label="Скрыть таймер на десять минут">×</button></div><strong data-clock-value="tenMinutes">10:00</strong><div><button type="button" data-clock-action="toggle-tenMinutes">Старт</button><button type="button" class="cw-timer__reset" data-clock-action="reset-tenMinutes" aria-label="Перезапустить таймер на десять минут">↺</button></div></section>' +
      '</aside><div class="cw-timer-dock" data-timer-dock aria-label="Скрытые таймеры"></div>';
  }

  function handleTimerAction(event) {
    const button = event.target.closest("[data-clock-action]");
    if (!button) return;
    const action = button.dataset.clockAction;
    if (action === "size-stopwatch") setTimerLarge("stopwatch", !state.clock.layout.large.stopwatch);
    if (action === "size-oneMinute") setTimerLarge("oneMinute", !state.clock.layout.large.oneMinute);
    if (action === "size-tenMinutes") setTimerLarge("tenMinutes", !state.clock.layout.large.tenMinutes);
    if (action === "toggle-stopwatch") toggleStopwatch();
    if (action === "reset-stopwatch") resetStopwatch();
    if (action === "toggle-oneMinute") toggleCountdown("oneMinute");
    if (action === "reset-oneMinute") resetCountdown("oneMinute");
    if (action === "toggle-tenMinutes") toggleCountdown("tenMinutes");
    if (action === "reset-tenMinutes") resetCountdown("tenMinutes");
    if (action === "hide-stopwatch") setTimerHidden("stopwatch", true);
    if (action === "hide-oneMinute") setTimerHidden("oneMinute", true);
    if (action === "hide-tenMinutes") setTimerHidden("tenMinutes", true);
    if (action === "show-stopwatch") setTimerHidden("stopwatch", false);
    if (action === "show-oneMinute") setTimerHidden("oneMinute", false);
    if (action === "show-tenMinutes") setTimerHidden("tenMinutes", false);
  }

  function applyHeroSize(value) {
    state.heroSize = normalizeHeroSize(value);
    if (!state.root) return;
    const scale = HERO_SIZES[state.heroSize];
    state.root.style.setProperty("--cw-size", String(scale));
    state.root.style.setProperty("--cw-overlay-height", Math.round(172 * scale) + "px");
    state.root.style.setProperty("--cw-ground-height", Math.round(50 * scale) + "px");
    state.root.style.setProperty("--cw-status-bottom", Math.round(13 * scale) + "px");
    state.root.style.setProperty("--cw-hero-bottom", Math.round(26 * scale) + "px");
  }

  async function loadHeroSizePreference() {
    try {
      const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
      applyHeroSize(stored.classWorldOverlayPreferences?.heroSize);
      state.clock.layout = normalizeTimerLayout(stored.classWorldOverlayPreferences?.timerLayout);
      applyTimerLayout();
    } catch (error) {
      applyHeroSize("normal");
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function levelIndex(score) {
    let result = 0;
    LEVELS.forEach(function (level, index) {
      if (Number(score) >= level.min) result = index;
    });
    return result;
  }

  function getScale(score) {
    return Math.min(1.38, 0.74 + Math.sqrt(Math.max(0, Number(score))) * 0.09);
  }

  function normalizeCrownScale(value) {
    const numeric = Number(value);
    return Number.isFinite(numeric) ? Math.max(0.45, Math.min(0.85, numeric)) : 0.65;
  }

  function normalizeCrownPosition(value) {
    return ["head", "side", "hidden"].includes(value) ? value : "head";
  }

  function crownSvg(score, crownScale, crownPosition) {
    if (Number(score) < 50) return "";
    const position = normalizeCrownPosition(crownPosition);
    if (position === "hidden") return "";
    const scale = normalizeCrownScale(crownScale);
    const anchor = position === "side" ? "translate(72 44) scale(" + (scale * 0.82) + ") translate(-45 -31)" : "translate(45 23) scale(" + scale + ") translate(-45 -31)";
    return '<g transform="' + anchor + '"><path d="M28 24 l7 7 10-13 10 13 7-7 3 17H25z" fill="#ffd15b" stroke="#a66a23" stroke-width="2"/></g>';
  }

  const ACCESSORY_POSITIONS = {
    head: { x: 21, y: -2, width: 48, height: 42 },
    face: { x: 12, y: 29, width: 66, height: 31 },
    neck: { x: 18, y: 57, width: 54, height: 34 },
    body: { x: 19, y: 53, width: 52, height: 37 },
    back: { x: 0, y: 34, width: 38, height: 49 },
    paw: { x: 52, y: 67, width: 37, height: 28 }
  };

  function getAccessoryPosition(slot, avatarId) {
    const position = ACCESSORY_POSITIONS[slot];
    if (slot === "neck" && (avatarId === "cat" || avatarId === "fox")) {
      return { ...position, x: 13, y: 27, width: 64, height: 64 };
    }
    return position;
  }

  function normalizeAccessoryPlacement(value) {
    const placement = value && typeof value === "object" ? value : {};
    const clamp = function (number, min, max, fallback) {
      const parsed = Number(number);
      return Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback;
    };
    return {
      offset_x: clamp(placement.offset_x, -50, 50, 0), offset_y: clamp(placement.offset_y, -60, 60, 0),
      scale: clamp(placement.scale, 0.35, 2.2, 1), crop_x: clamp(placement.crop_x, -90, 90, 0),
      crop_y: clamp(placement.crop_y, -90, 90, 0), crop_scale: clamp(placement.crop_scale, 1, 3, 1)
    };
  }

  function equippedAccessorySvg(hero) {
    const equipped = hero && hero.equipped_accessories && typeof hero.equipped_accessories === "object"
      ? hero.equipped_accessories
      : {};
    return ["head", "face", "neck", "body", "back", "paw"].map(function (slot) {
      const accessory = equipped[slot];
      const imageUrl = accessory && typeof accessory === "object" ? String(accessory.image_url || "").trim() : "";
      if (!imageUrl || /^javascript:/i.test(imageUrl) || /^data:/i.test(imageUrl)) return "";
      const position = getAccessoryPosition(slot, hero.avatar_id);
      if (!accessory.placement) {
        return '<image href="' + escapeHtml(imageUrl) + '" x="' + position.x + '" y="' + position.y + '" width="' + position.width + '" height="' + position.height + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true" />';
      }
      const placement = normalizeAccessoryPlacement(accessory.placement);
      const width = position.width * placement.scale;
      const height = position.height * placement.scale;
      const x = position.x + (position.width - width) / 2 + placement.offset_x;
      const y = position.y + (position.height - height) / 2 + placement.offset_y;
      const imageWidth = width * placement.crop_scale;
      const imageHeight = height * placement.crop_scale;
      const imageX = x - (imageWidth - width) / 2 + placement.crop_x;
      const imageY = y - (imageHeight - height) / 2 + placement.crop_y;
      const clipId = "accessory-" + String(hero.id || "hero").replace(/[^a-z0-9_-]/gi, "") + "-" + slot + "-" + String(accessory.item_id || "item").replace(/[^a-z0-9_-]/gi, "");
      return '<defs><clipPath id="' + clipId + '"><rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '" rx="2" /></clipPath></defs>' +
        '<image href="' + escapeHtml(imageUrl) + '" x="' + imageX + '" y="' + imageY + '" width="' + imageWidth + '" height="' + imageHeight + '" preserveAspectRatio="none" clip-path="url(#' + clipId + ')" aria-hidden="true" />';
    }).join("");
  }

  function animalSvg(hero) {
    const color = COLORS[hero.color] || COLORS.amber;
    const body = color.primary;
    const accent = color.accent;
    const dark = color.dark;
    const open = '<svg viewBox="0 0 90 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
    const face = '<circle cx="34" cy="44" r="3" fill="#17332b"/><circle cx="56" cy="44" r="3" fill="#17332b"/><path d="M38 55 Q45 61 52 55" stroke="#17332b" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    const accessories = equippedAccessorySvg(hero);
    const crown = crownSvg(hero.score, hero.crown_scale, hero.crown_position);

    if (hero.avatar_id === "owl") {
      return open + '<ellipse cx="45" cy="63" rx="29" ry="31" fill="' + body + '"/><path d="M21 40 l8-23 13 14 3-14 14-1 9 24" fill="' + dark + '"/><circle cx="34" cy="45" r="13" fill="' + accent + '"/><circle cx="56" cy="45" r="13" fill="' + accent + '"/><circle cx="34" cy="45" r="4" fill="#17332b"/><circle cx="56" cy="45" r="4" fill="#17332b"/><path d="M40 52 l5 8 5-8z" fill="#f4b554"/><path d="M22 64 Q10 76 24 81 M68 64 Q80 76 66 81" stroke="' + dark + '" stroke-width="7" fill="none" stroke-linecap="round"/>' + crown + accessories + '</svg>';
    }
    if (hero.avatar_id === "capybara") {
      return open + '<ellipse cx="45" cy="65" rx="33" ry="25" fill="' + body + '"/><circle cx="31" cy="43" r="7" fill="' + dark + '"/><circle cx="59" cy="43" r="7" fill="' + dark + '"/><ellipse cx="45" cy="49" rx="25" ry="23" fill="' + body + '"/><ellipse cx="45" cy="55" rx="13" ry="9" fill="' + accent + '"/>' + face + '<path d="M24 80 v7 M65 80 v7" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/>' + crown + accessories + '</svg>';
    }
    if (hero.avatar_id === "cat") {
      return open + '<path d="M19 47 l2-31 19 14 11-14 18 28v36H20z" fill="' + body + '"/><path d="M24 24 l3 15 9-8 M62 24 l-3 15-9-8" fill="' + accent + '"/><ellipse cx="45" cy="56" rx="24" ry="20" fill="' + body + '"/>' + face + '<path d="M22 55 h14 M54 55 h14 M21 61 h14 M55 61 h14" stroke="' + dark + '" stroke-width="2.3" stroke-linecap="round"/><path d="M28 76 Q17 87 8 81" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' + crown + accessories + '</svg>';
    }
    if (hero.avatar_id === "panda") {
      return open + '<circle cx="26" cy="31" r="12" fill="#273d39"/><circle cx="64" cy="31" r="12" fill="#273d39"/><ellipse cx="45" cy="62" rx="31" ry="31" fill="' + body + '"/><ellipse cx="45" cy="49" rx="25" ry="24" fill="#fffdf2"/><ellipse cx="32" cy="43" rx="9" ry="11" fill="#273d39"/><ellipse cx="58" cy="43" rx="9" ry="11" fill="#273d39"/><circle cx="34" cy="43" r="2.5" fill="#fff"/><circle cx="56" cy="43" r="2.5" fill="#fff"/><ellipse cx="45" cy="53" rx="5" ry="3" fill="#273d39"/><path d="M38 59 Q45 65 52 59" stroke="#273d39" stroke-width="3" fill="none" stroke-linecap="round"/>' + crown + accessories + '</svg>';
    }
    return open + '<path d="M24 47 l5-31 16 16 16-16 5 31v33H24z" fill="' + body + '"/><path d="M31 26 l3 14 8-8 M59 26 l-3 14-8-8" fill="' + accent + '"/><ellipse cx="45" cy="58" rx="24" ry="22" fill="' + body + '"/>' + face + '<ellipse cx="45" cy="52" rx="4" ry="3" fill="' + dark + '"/><path d="M25 65 Q8 71 10 89 Q22 92 28 79" fill="' + accent + '" stroke="' + dark + '" stroke-width="3"/><path d="M29 80 v7 M61 80 v7" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/>' + crown + accessories + '</svg>';
  }

  async function installStyle(shadow) {
    const response = await fetch(chrome.runtime.getURL("overlay.css"));
    const style = document.createElement("style");
    style.textContent = await response.text();
    shadow.appendChild(style);
  }

  async function mount() {
    if (state.root) return;
    const root = document.createElement("div");
    root.id = "class-world-extension-root";
    const shadow = root.attachShadow({ mode: "open" });
    const overlay = document.createElement("div");
    overlay.className = "cw-overlay";
    const stage = document.createElement("div");
    const status = document.createElement("div");
    status.className = "cw-status";
    overlay.append(stage, status);
    const timers = document.createElement("div");
    timers.innerHTML = timerMarkup();
    timers.addEventListener("click", handleTimerAction);
    timers.addEventListener("pointerdown", startTimerDrag);
    timers.addEventListener("pointermove", moveTimerDrag);
    timers.addEventListener("pointerup", endTimerDrag);
    timers.addEventListener("pointercancel", endTimerDrag);
    shadow.append(overlay, timers);
    document.documentElement.append(root);
    state.root = root;
    state.stage = stage;
    state.status = status;
    state.timers = timers;
    applyHeroSize(state.heroSize);
    applyVisibility();
    await installStyle(shadow);
    startTimerLoop();
    applyTimerLayout();
  }

  function setStatus(message, visible) {
    state.status.textContent = message;
    state.status.classList.toggle("is-visible", Boolean(visible));
  }

  function createHeroElement(hero) {
    const element = document.createElement("div");
    element.className = "cw-hero";
    element.dataset.id = hero.id;
    element.innerHTML = '<div class="cw-hero__motion"><div class="cw-hero__animal">' + animalSvg(hero) + '</div><span class="cw-hero__label">' + escapeHtml(hero.display_name) + '<span class="cw-hero__points">· ' + hero.score + '</span></span></div>';
    state.stage.appendChild(element);
    state.heroes.set(hero.id, element);
    return element;
  }

  function updateHeroElement(element, hero) {
    const animal = element.querySelector(".cw-hero__animal");
    const label = element.querySelector(".cw-hero__label");
    animal.innerHTML = animalSvg(hero);
    label.innerHTML = escapeHtml(hero.display_name) + '<span class="cw-hero__points">· ' + hero.score + "</span>";
    element.style.setProperty("--hero-scale", getScale(hero.score));
  }

  function placeHeroes(heroes, isMoving) {
    const total = heroes.length;
    heroes.forEach(function (hero, index) {
      const element = state.heroes.get(hero.id);
      const base = total === 1 ? 50 : 6 + (index * 88) / (total - 1);
      const prior = state.positions.get(hero.id);
      const target = isMoving
        ? Math.max(5, Math.min(95, (prior === undefined ? base : prior) + (Math.random() * 18 - 9)))
        : base;
      state.positions.set(hero.id, target);
      element.style.left = target + "%";
    });
  }

  function celebrate(element, delta, isLevelUp) {
    const plus = document.createElement("span");
    plus.className = "cw-hero__plus";
    plus.textContent = "+" + delta;
    element.appendChild(plus);
    element.classList.add("is-celebrating");
    if (isLevelUp) element.classList.add("is-level-up");
    window.setTimeout(function () {
      plus.remove();
      element.classList.remove("is-celebrating", "is-level-up");
    }, 2400);
  }

  function render(heroes) {
    const activeIds = new Set(heroes.map(function (hero) { return hero.id; }));
    state.heroes.forEach(function (element, id) {
      if (!activeIds.has(id)) {
        element.remove();
        state.heroes.delete(id);
        state.positions.delete(id);
        state.scores.delete(id);
      }
    });

    heroes.forEach(function (hero) {
      const oldScore = state.scores.get(hero.id);
      const element = state.heroes.get(hero.id) || createHeroElement(hero);
      updateHeroElement(element, hero);
      if (!state.firstLoad && Number.isFinite(oldScore) && hero.score > oldScore) {
        celebrate(element, hero.score - oldScore, levelIndex(hero.score) > levelIndex(oldScore));
      }
      state.scores.set(hero.id, hero.score);
    });

    placeHeroes(heroes, false);
    state.firstLoad = false;
  }

  async function refresh() {
    try {
      const response = await chrome.runtime.sendMessage({ type: "fetch-heroes" });
      if (!response || !response.ok) throw new Error(response && response.error ? response.error : "Нет данных");
      render(response.heroes || []);
      setStatus(response.heroes && response.heroes.length ? "" : "Пока нет героев с 2+ баллами.", !response.heroes || !response.heroes.length);
    } catch (error) {
      const message = String(error && error.message ? error.message : "");
      setStatus(message || "Не удалось обновить героев.", true);
    }
  }

  function startMoving() {
    if (state.moveTimer) return;
    state.moveTimer = window.setInterval(function () {
      const heroes = Array.from(state.heroes.keys()).map(function (id) { return { id: id }; });
      placeHeroes(heroes, true);
    }, 4700);
  }

  async function show() {
    state.visible = true;
    await mount();
    if (!state.visible) return;
    applyVisibility();
    await refresh();
    if (!state.started) {
      state.started = true;
      state.pollTimer = window.setInterval(refresh, 2000);
      startMoving();
    }
  }

  function hide() {
    state.visible = false;
    applyVisibility();
  }

  chrome.runtime.onMessage.addListener(function (message) {
    if (message.type === "show-overlay") show();
    if (message.type === "hide-overlay") hide();
    if (message.type === "set-overlay-size") applyHeroSize(message.heroSize);
  });

  chrome.storage.onChanged.addListener(function (changes, areaName) {
    if (areaName !== "local" || !changes.classWorldOverlayPreferences) return;
    const preferences = changes.classWorldOverlayPreferences.newValue || {};
    applyHeroSize(preferences.heroSize);
    state.clock.layout = normalizeTimerLayout(preferences.timerLayout);
    applyTimerLayout();
  });

  window.addEventListener("resize", applyTimerLayout);

  window.__classWorldOverlay = { show: show, hide: hide, setHeroSize: applyHeroSize };
  loadHeroSizePreference().finally(show);
})();

