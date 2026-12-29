// Shared progression rules. Keep the extension copy in sync.
(function (root) {
  const levels = [
    { min: 0, title: "Путешественник", mood: "curious", soft: "#e6f2dc" },
    { min: 5, title: "Исследователь", mood: "happy", soft: "#dceef0" },
    { min: 15, title: "Знаток", mood: "proud", soft: "#f8ebc8" },
    { min: 30, title: "Мастер", mood: "cool", soft: "#efe1f3" },
    { min: 50, title: "Виртуоз", mood: "bright", soft: "#ffe6b5" },
    { min: 75, title: "Архитектор", mood: "focused", soft: "#d9e7fa" },
    { min: 105, title: "Мудрец", mood: "wise", soft: "#e8dafa" },
    { min: 140, title: "Легенда", mood: "legend", soft: "#f9d9c6" }
  ];
  levels.forEach(function (level, index) {
    level.max = index + 1 < levels.length ? levels[index + 1].min - 1 : Infinity;
  });
  function index(score) {
    let found = 0;
    levels.forEach(function (level, i) { if (Number(score) >= level.min) found = i; });
    return found;
  }
  function get(score) { return levels[index(score)]; }
  function scale(score, small) {
    const i = index(score), level = levels[i], next = levels[i + 1];
    const fraction = next ? Math.max(0, Math.min(1, (Number(score) - level.min) / (next.min - level.min))) : 0;
    return (small ? 0.74 : 0.94) + (small ? 0.078 : 0.12) * (i + fraction);
  }
  function face(mood) {
    const ink = "#17332b";
    if (mood === "legend") return '<path d="M34 53 Q45 66 56 53 M28 39 l5 -5 l5 5 M52 39 l5 -5 l5 5" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (mood === "wise") return '<path d="M27 42 q6 -5 12 0 M51 42 q6 -5 12 0 M38 55 q7 5 14 0" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (mood === "focused") return '<path d="M28 37 l11 4 M51 41 l11 -4 M38 56 q7 4 14 0" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="34" cy="45" r="3" fill="' + ink + '"/><circle cx="56" cy="45" r="3" fill="' + ink + '"/>';
    if (mood === "bright") return '<path d="M29 43 l5 -5 l5 5 M51 43 l5 -5 l5 5 M36 53 q9 13 18 0" stroke="' + ink + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    if (mood === "cool") return '<path d="M25 39 h17 v8 H25z M48 39 h17 v8 H48z M42 43 h6" stroke="' + ink + '" stroke-width="2.6" fill="#fff7d0" stroke-linejoin="round"/><path d="M37 56 Q45 61 53 56" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (mood === "happy") return '<path d="M29 42 q5 5 10 0 M51 42 q5 5 10 0 M37 52 Q45 64 54 52" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return '<circle cx="34" cy="42" r="3" fill="' + ink + '"/><circle cx="56" cy="42" r="3" fill="' + ink + '"/><path d="M39 54 Q45 ' + (mood === "proud" ? 63 : 57) + ' 51 54" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  function eyes(mood, leftX, rightX, y, color, radius) {
    if (mood === "happy" || mood === "bright" || mood === "wise" || mood === "legend") {
      const bend = mood === "bright" || mood === "legend" ? -4 : 4;
      return '<path d="M' + (leftX - 4) + ' ' + y + ' q4 ' + bend + ' 8 0 M' + (rightX - 4) + ' ' + y + ' q4 ' + bend + ' 8 0" fill="none" stroke="' + color + '" stroke-width="2.6" stroke-linecap="round"/>';
    }
    const brows = mood === "focused" || mood === "cool"
      ? '<path d="M' + (leftX - 5) + ' ' + (y - 6) + ' l10 2 M' + (rightX - 5) + ' ' + (y - 4) + ' l10 -2" stroke="' + color + '" stroke-width="2" stroke-linecap="round"/>'
      : "";
    return brows + '<circle cx="' + leftX + '" cy="' + y + '" r="' + radius + '" fill="' + color + '"/><circle cx="' + rightX + '" cy="' + y + '" r="' + radius + '" fill="' + color + '"/>';
  }
  function decorate(svg, score) {
    const i = index(score);
    if (i === 0) return svg;
    const colors = ["", "#a9e3ed", "#f4ce69", "#91cfff", "#ffc85c", "#80baff", "#bb91ff", "#ffd15b"];
    const c = colors[i];
    const aura = i >= 2 ? '<g class="hero-level-aura" aria-hidden="true"><ellipse cx="45" cy="56" rx="39" ry="40" fill="' + c + '" opacity="' + Math.min(.38, .08 + i * .04) + '"/></g>' : "";
    const details = [
      "",
      '<circle cx="13" cy="48" r="2" fill="' + c + '"/>',
      '<path d="M10 40 l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="' + c + '"/>',
      '<path d="M9 35 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z M79 59 l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="' + c + '"/>',
      '<g fill="' + c + '"><path d="M9 35 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M78 59 l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/><circle cx="74" cy="28" r="2"/></g>',
      '<g fill="none" stroke="' + c + '" stroke-width="2" opacity=".8"><path d="M5 69 q8 8 16 9 M70 24 q9 5 13 14"/></g>',
      '<g fill="' + c + '"><path d="M8 32 l3 6 6 3-6 3-3 6-3-6-5-3 5-3z M80 49 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle cx="18" cy="21" r="2"/></g>',
      '<g fill="' + c + '"><path d="M8 31 l3 6 6 3-6 3-3 6-3-6-5-3 5-3z M80 49 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle cx="15" cy="19" r="2"/><circle cx="78" cy="23" r="3"/></g>'
    ][i];
    return svg.replace(/(<svg\b[^>]*>)/, "$1" + aura)
      .replace("</svg>", '<g class="hero-level-spark" aria-hidden="true">' + details + '</g></svg>');
  }
  let noticeTimer;
  function announce(previous, current) {
    if (!Number.isFinite(Number(previous)) || index(current) <= index(previous)) return;
    let notice = document.querySelector(".hero-level-notice");
    if (!notice) {
      notice = document.createElement("div");
      notice.className = "hero-level-notice";
      notice.setAttribute("role", "status");
      document.body.appendChild(notice);
    }
    notice.textContent = "✨ Новый уровень! " + get(current).title;
    notice.classList.add("is-visible");
    window.clearTimeout(noticeTimer);
    noticeTimer = window.setTimeout(function () { notice.classList.remove("is-visible"); }, 3400);
  }
  root.HeroLevels = { levels: levels, index: index, get: get, scale: scale, face: face, eyes: eyes, decorate: decorate, announce: announce };
})(globalThis);
