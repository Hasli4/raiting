const DEFAULT_SITE_URL = "https://hasli4.github.io/raiting/";
const HERO_SIZE_IDS = new Set(["small", "normal", "large"]);
const TIMER_OPTIONS = [
  { id: "stopwatch", label: "Общий секундомер" },
  { id: "oneMinute", label: "Таймер на 1 минуту" },
  { id: "tenMinutes", label: "Таймер на 10 минут" }
];
const timerSuppressed = {};

const elements = {
  status: document.querySelector("#status"),
  actions: document.querySelector("#connectedActions"),
  settings: document.querySelector("#settings"),
  siteUrl: document.querySelector("#siteUrl"),
  supabaseUrl: document.querySelector("#supabaseUrl"),
  publishableKey: document.querySelector("#publishableKey"),
  connectSite: document.querySelector("#connectSite"),
  saveManual: document.querySelector("#saveManual"),
  openPdfViewer: document.querySelector("#openPdfViewer"),
  showOverlay: document.querySelector("#showOverlay"),
  hideOverlay: document.querySelector("#hideOverlay"),
  timerVisibilityControls: document.querySelector("#timerVisibilityControls"),
  heroSize: document.querySelector("#heroSize")
};

function normalizeSiteUrl(value) {
  const url = new URL(value);
  return url.href.endsWith("/") ? url.href : url.href + "/";
}

function setStatus(message, isError) {
  elements.status.textContent = message;
  elements.status.classList.toggle("is-error", Boolean(isError));
}

async function getConfig() {
  const stored = await chrome.storage.local.get(["classWorldConfig"]);
  return stored.classWorldConfig || null;
}

async function saveConfig(config) {
  await chrome.storage.local.set({ classWorldConfig: config });
}

async function getHeroSize() {
  const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
  const heroSize = stored.classWorldOverlayPreferences?.heroSize;
  return HERO_SIZE_IDS.has(heroSize) ? heroSize : "normal";
}

function renderTimerVisibility() {
  elements.timerVisibilityControls.querySelectorAll("[data-timer-visibility]").forEach(function (button) {
    const visible = !timerSuppressed[button.dataset.timerVisibility];
    button.setAttribute("aria-pressed", String(visible));
    button.querySelector("[data-timer-visibility-action]").textContent = visible ? "Скрыть" : "Показать";
  });
}

async function loadTimerVisibility() {
  const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
  const layout = stored.classWorldOverlayPreferences?.timerLayout || {};
  const suppressed = layout.suppressed || {};
  TIMER_OPTIONS.forEach(function (timer) {
    timerSuppressed[timer.id] = Boolean(suppressed[timer.id]);
  });
  renderTimerVisibility();
}

async function toggleTimerVisibility(id) {
  const timer = TIMER_OPTIONS.find(function (item) { return item.id === id; });
  if (!timer) return;
  const nextSuppressed = !timerSuppressed[id];
  const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
  const preferences = stored.classWorldOverlayPreferences || {};
  const layout = preferences.timerLayout || {};
  const suppressed = { ...(layout.suppressed || {}), [id]: nextSuppressed };
  const hidden = { ...(layout.hidden || {}) };
  if (!nextSuppressed) hidden[id] = false;
  await chrome.storage.local.set({
    classWorldOverlayPreferences: {
      ...preferences,
      timerLayout: { ...layout, hidden: hidden, suppressed: suppressed }
    }
  });
  timerSuppressed[id] = nextSuppressed;
  renderTimerVisibility();
  setStatus(timer.label + (nextSuppressed ? " и кнопка показа скрыты." : " показан."));
}

async function saveHeroSize(value) {
  const heroSize = HERO_SIZE_IDS.has(value) ? value : "normal";
  const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
  await chrome.storage.local.set({
    classWorldOverlayPreferences: {
      ...(stored.classWorldOverlayPreferences || {}),
      heroSize: heroSize
    }
  });
  const tab = await getActiveTab().catch(function () { return null; });
  if (tab?.id) {
    await chrome.tabs.sendMessage(tab.id, { type: "set-overlay-size", heroSize: heroSize }).catch(function () {});
  }
}

async function setupFromSite() {
  const siteUrl = normalizeSiteUrl(elements.siteUrl.value || DEFAULT_SITE_URL);
  setStatus("Подключаюсь к сайту рейтинга…");
  const response = await chrome.runtime.sendMessage({
    type: "setup-from-site",
    siteUrl: siteUrl
  });
  if (!response?.ok) {
    setStatus(response?.error || "Не удалось получить настройки.", true);
    elements.settings.open = true;
    return;
  }
  await saveConfig(response.config);
  elements.siteUrl.value = response.config.siteUrl;
  elements.supabaseUrl.value = response.config.supabaseUrl;
  elements.publishableKey.value = response.config.publishableKey;
  await updateView();
}

async function saveManualConfig() {
  const supabaseUrl = elements.supabaseUrl.value.trim().replace(/\/$/, "");
  const publishableKey = elements.publishableKey.value.trim();
  if (!/^https:\/\/[^/]+\.supabase\.co$/i.test(supabaseUrl) || !publishableKey) {
    setStatus("Укажите корректный Supabase URL и Publishable key.", true);
    return;
  }
  await saveConfig({
    siteUrl: normalizeSiteUrl(elements.siteUrl.value || DEFAULT_SITE_URL),
    supabaseUrl: supabaseUrl,
    publishableKey: publishableKey,
    refreshSeconds: 2
  });
  await updateView();
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function getPdfViewerId(tab) {
  try {
    const tabUrl = new URL(tab?.url || "");
    const viewerUrl = new URL(chrome.runtime.getURL("pdf-viewer.html"));
    if (tabUrl.origin !== viewerUrl.origin || tabUrl.pathname !== viewerUrl.pathname) return null;
    return tabUrl.searchParams.get("viewer");
  } catch (error) {
    return null;
  }
}

async function setPdfViewerVisibility(tab, visible) {
  const viewerId = getPdfViewerId(tab);
  if (!viewerId) return false;
  const stored = await chrome.storage.session.get(["classWorldPdfViewerControls"]);
  await chrome.storage.session.set({
    classWorldPdfViewerControls: {
      ...(stored.classWorldPdfViewerControls || {}),
      [viewerId]: { visible: Boolean(visible), changedAt: Date.now() }
    }
  });
  return true;
}

async function showHeroes() {
  const tab = await getActiveTab();
  if (await setPdfViewerVisibility(tab, true)) {
    setStatus("Герои показываются в PDF.");
    return;
  }
  if (!tab?.id || !/^(https?|file):/i.test(tab.url || "")) {
    setStatus("Откройте веб- или локальную HTML-страницу.", true);
    return;
  }
  if (/^file:/i.test(tab.url || "")) {
    const fileAccessAllowed = await chrome.extension.isAllowedFileSchemeAccess();
    if (!fileAccessAllowed) {
      setStatus("Разрешите доступ к URL файлов в настройках расширения.", true);
      return;
    }
  }
  const response = await chrome.runtime.sendMessage({ type: "show-overlay", tabId: tab.id });
  if (!response?.ok) setStatus(response?.error || "Не удалось показать героев.", true);
  else setStatus("Герои показываются на этой вкладке.");
}

async function hideHeroes() {
  const tab = await getActiveTab();
  if (!tab?.id) return;
  if (await setPdfViewerVisibility(tab, false)) {
    setStatus("Герои скрыты в PDF.");
    return;
  }
  await chrome.tabs.sendMessage(tab.id, { type: "hide-overlay" }).catch(function () {});
  setStatus("Герои скрыты, таймеры остаются на экране.");
}

async function openPdfViewer() {
  const response = await chrome.runtime.sendMessage({ type: "open-pdf-viewer" });
  if (!response?.ok) setStatus(response?.error || "Не удалось открыть просмотрщик PDF.", true);
}

async function updateView() {
  const config = await getConfig();
  elements.siteUrl.value = config?.siteUrl || DEFAULT_SITE_URL;
  elements.supabaseUrl.value = config?.supabaseUrl || "";
  elements.publishableKey.value = config?.publishableKey || "";
  elements.heroSize.value = await getHeroSize();
  await loadTimerVisibility();
  elements.actions.hidden = !config;
  if (config) {
    setStatus("Рейтинг подключён. Можно открыть героев на вкладке.");
  } else {
    setStatus("Подключите расширение к сайту рейтинга.");
    elements.settings.open = true;
  }
}

elements.connectSite.addEventListener("click", function () {
  setupFromSite().catch(function (error) {
    setStatus("Ошибка подключения: " + error.message, true);
  });
});
elements.saveManual.addEventListener("click", saveManualConfig);
elements.openPdfViewer.addEventListener("click", openPdfViewer);
elements.showOverlay.addEventListener("click", showHeroes);
elements.hideOverlay.addEventListener("click", hideHeroes);
elements.timerVisibilityControls.addEventListener("click", function (event) {
  const button = event.target.closest("[data-timer-visibility]");
  if (!button) return;
  toggleTimerVisibility(button.dataset.timerVisibility).catch(function () {
    setStatus("Не удалось изменить видимость таймера.", true);
  });
});
elements.heroSize.addEventListener("change", function () {
  saveHeroSize(elements.heroSize.value).catch(function () {
    setStatus("Не удалось сохранить размер героев.", true);
  });
});

chrome.storage.onChanged.addListener(function (changes, areaName) {
  if (areaName === "local" && changes.classWorldOverlayPreferences) {
    loadTimerVisibility().catch(function () {});
  }
});

updateView();

