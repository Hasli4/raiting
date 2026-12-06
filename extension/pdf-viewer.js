const elements = {
  file: document.querySelector("#pdfFile"),
  choose: document.querySelector("#choosePdf"),
  chooseEmpty: document.querySelector("#choosePdfEmpty"),
  embed: document.querySelector("#pdfEmbed"),
  empty: document.querySelector("#emptyState"),
  toggleHeroes: document.querySelector("#toggleHeroes"),
  heroSize: document.querySelector("#heroSize"),
  toggleFullscreen: document.querySelector("#toggleFullscreen")
};

const HERO_SIZE_IDS = new Set(["small", "normal", "large"]);
const state = { objectUrl: null, heroesVisible: true, heroSize: "normal" };
const suppliedPdfUrl = new URLSearchParams(location.search).get("file");
const viewerId = new URLSearchParams(location.search).get("viewer");

function fileNameFromUrl(value) {
  const url = new URL(value);
  const parts = url.pathname.split("/");
  return decodeURIComponent(parts[parts.length - 1]) || "Презентация.pdf";
}

function choosePdf() {
  elements.file.click();
}

function showFileAccessHelp(message) {
  const help = document.querySelector("#fileAccessHelp");
  help.textContent = message;
  help.hidden = false;
  elements.embed.hidden = true;
  elements.empty.hidden = false;
}

function clearFileAccessHelp() {
  const help = document.querySelector("#fileAccessHelp");
  help.hidden = true;
  help.textContent = "";
}

function checkFileSchemeAccess() {
  if (!globalThis.chrome?.extension?.isAllowedFileSchemeAccess) return;
  chrome.extension.isAllowedFileSchemeAccess(function (allowed) {
    if (!allowed) {
      showFileAccessHelp("Чтобы автоматически открывать PDF со страниц курса, включите для «Героев урока» «Разрешить доступ к URL файлов» / Allow access to file URLs в chrome://extensions или edge://extensions.");
    }
  });
}

function displayPdf(blob, name) {
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  state.objectUrl = URL.createObjectURL(blob);
  elements.embed.src = state.objectUrl;
  elements.embed.hidden = false;
  elements.empty.hidden = true;
  clearFileAccessHelp();
  document.title = name + " — PDF с героями";
}

function loadPdf(file) {
  if (!file) return;
  if (file.type && file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    window.alert("Выберите файл в формате PDF.");
    return;
  }
  displayPdf(file, file.name);
}

async function loadLocalPdfFromUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch (error) {
    return;
  }
  if (url.protocol !== "file:" || !url.pathname.toLocaleLowerCase().endsWith(".pdf")) return;

  try {
    const response = await fetch(url.href);
    if (!response.ok) throw new Error("Файл не найден");
    const blob = await response.blob();
    displayPdf(blob, fileNameFromUrl(url.href));
  } catch (error) {
    showFileAccessHelp("Не удалось открыть локальный PDF. Проверьте, что файл существует, а в chrome://extensions или edge://extensions для «Героев урока» включено «Разрешить доступ к URL файлов» / Allow access to file URLs.");
  }
}

function setHeroesVisible(visible) {
  state.heroesVisible = visible;
  const overlay = window.__classWorldOverlay;
  if (overlay) {
    if (visible) overlay.show();
    else overlay.hide();
  }
  elements.toggleHeroes.textContent = visible ? "Скрыть героев" : "Показать героев";
  elements.toggleHeroes.setAttribute("aria-pressed", String(visible));
}

async function persistHeroesVisible() {
  if (!viewerId) return;
  const stored = await chrome.storage.session.get(["classWorldPdfViewerControls"]);
  await chrome.storage.session.set({
    classWorldPdfViewerControls: {
      ...(stored.classWorldPdfViewerControls || {}),
      [viewerId]: { visible: state.heroesVisible, changedAt: Date.now() }
    }
  });
}

async function loadHeroesVisible() {
  if (!viewerId) return;
  const stored = await chrome.storage.session.get(["classWorldPdfViewerControls"]);
  const visible = stored.classWorldPdfViewerControls?.[viewerId]?.visible;
  if (typeof visible === "boolean") setHeroesVisible(visible);
}

function normalizeHeroSize(value) {
  return HERO_SIZE_IDS.has(value) ? value : "normal";
}

function applyHeroSize(value) {
  state.heroSize = normalizeHeroSize(value);
  elements.heroSize.value = state.heroSize;
  window.__classWorldOverlay?.setHeroSize(state.heroSize);
}

async function saveHeroSize(value) {
  applyHeroSize(value);
  const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
  await chrome.storage.local.set({
    classWorldOverlayPreferences: {
      ...(stored.classWorldOverlayPreferences || {}),
      heroSize: state.heroSize
    }
  });
}

async function loadHeroSize() {
  const stored = await chrome.storage.local.get(["classWorldOverlayPreferences"]);
  applyHeroSize(stored.classWorldOverlayPreferences?.heroSize);
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (error) {
    window.alert("Браузер не смог включить полноэкранный режим.");
  }
}

function updateFullscreenButton() {
  const isFullscreen = Boolean(document.fullscreenElement);
  elements.toggleFullscreen.textContent = isFullscreen ? "Выйти из полного экрана" : "Во весь экран";
  elements.toggleFullscreen.setAttribute("aria-pressed", String(isFullscreen));
}

elements.choose.addEventListener("click", choosePdf);
elements.chooseEmpty.addEventListener("click", choosePdf);
elements.file.addEventListener("change", function () {
  loadPdf(elements.file.files && elements.file.files[0]);
});
elements.toggleHeroes.addEventListener("click", function () {
  setHeroesVisible(!state.heroesVisible);
  persistHeroesVisible();
});
elements.heroSize.addEventListener("change", function () {
  saveHeroSize(elements.heroSize.value).catch(function () {
    applyHeroSize("normal");
  });
});
elements.toggleFullscreen.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", updateFullscreenButton);
chrome.storage.onChanged.addListener(function (changes, areaName) {
  if (areaName === "local" && changes.classWorldOverlayPreferences) {
    applyHeroSize(changes.classWorldOverlayPreferences.newValue?.heroSize);
  }
  if (areaName === "session" && changes.classWorldPdfViewerControls && viewerId) {
    const visible = changes.classWorldPdfViewerControls.newValue?.[viewerId]?.visible;
    if (typeof visible === "boolean") setHeroesVisible(visible);
  }
});
window.addEventListener("beforeunload", function () {
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
});

checkFileSchemeAccess();
loadHeroSize();
loadHeroesVisible();
if (suppliedPdfUrl) loadLocalPdfFromUrl(suppliedPdfUrl);
