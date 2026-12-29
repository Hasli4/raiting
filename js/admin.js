const AVATARS = [
  { id: "fox", label: "Лиса" },
  { id: "owl", label: "Сова" },
  { id: "capybara", label: "Капибара" },
  { id: "cat", label: "Кот" },
  { id: "panda", label: "Панда" }
];

const COLORS = [
  { id: "amber", label: "Янтарный", primary: "#ed9a55", accent: "#fff0c7", dark: "#8c4e2c" },
  { id: "mint", label: "Мятный", primary: "#78bb9a", accent: "#dbf2cf", dark: "#2f6e57" },
  { id: "sky", label: "Небесный", primary: "#75aed6", accent: "#d5f0f2", dark: "#32698f" },
  { id: "lilac", label: "Сиреневый", primary: "#aa91cf", accent: "#eee2f6", dark: "#684d92" },
  { id: "coral", label: "Коралловый", primary: "#e97c70", accent: "#ffe0cb", dark: "#a64443" }
];

const LEVELS = [
  { min: 0, max: 4, title: "Путешественник", mood: "curious" },
  { min: 5, max: 14, title: "Исследователь", mood: "happy" },
  { min: 15, max: 29, title: "Знаток", mood: "proud" },
  { min: 30, max: 49, title: "Мастер", mood: "cool" },
  { min: 50, max: Infinity, title: "Легенда", mood: "legend" }
];

const SHOP_CATEGORIES = {
  pet_accessory: "Аксессуар героя",
  teacher_bonus: "Бонус от преподавателя",
  home_decoration: "Украшение дома",
  kitchen: "Кухня",
  entertainment: "Развлечение героя"
};

const SHOP_IMAGE_BUCKET = "custom-accessories";
const SHOP_IMAGE_MAX_BYTES = 2 * 1024 * 1024;
const SHOP_IMAGE_EXTENSIONS = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };

const ATTACHMENT_SLOTS = {
  head: "Голова",
  face: "Лицо",
  neck: "Шея",
  body: "Тело",
  back: "Спина",
  paw: "Лапы",
  home: "Дом",
  none: "Не нужно"
};

const ACCESSORY_POSITIONS = {
  head: { x: 21, y: -2, width: 48, height: 42 },
  face: { x: 12, y: 29, width: 66, height: 31 },
  neck: { x: 18, y: 57, width: 54, height: 34 },
  body: { x: 19, y: 53, width: 52, height: 37 },
  back: { x: 0, y: 34, width: 38, height: 49 },
  paw: { x: 52, y: 67, width: 37, height: 28 }
};

const PURCHASE_STATUSES = {
  requested: "Ожидает решения",
  approved: "Подтверждено",
  fulfilled: "Выполнено",
  declined: "Отклонено",
  cancelled: "Отменено"
};

const config = window.CLASS_WORLD_CONFIG || {};
const elements = {
  classTitle: document.querySelector("#classTitle"),
  loginView: document.querySelector("#loginView"),
  adminView: document.querySelector("#adminView"),
  loginMessage: document.querySelector("#loginMessage"),
  signOut: document.querySelector("#signOut"),
  studentForm: document.querySelector("#studentForm"),
  studentName: document.querySelector("#studentName"),
  studentAvatar: document.querySelector("#studentAvatar"),
  studentColor: document.querySelector("#studentColor"),
  studentMessage: document.querySelector("#studentMessage"),
  studentSearch: document.querySelector("#studentSearch"),
  adminRoster: document.querySelector("#adminRoster"),
  walletMessage: document.querySelector("#walletMessage"),
  adminCount: document.querySelector("#adminCount"),
  refreshAccountActivity: document.querySelector("#refreshAccountActivity"),
  tabs: Array.from(document.querySelectorAll("[data-admin-tab]")),
  heroesPanel: document.querySelector("#heroesPanel"),
  requestsPanel: document.querySelector("#requestsPanel"),
  shopPanel: document.querySelector("#shopPanel"),
  betaPanel: document.querySelector("#betaPanel"),
  backupPanel: document.querySelector("#backupPanel"),
  modulePanel: document.querySelector("#modulePanel"),
  targetModule: document.querySelector("#targetModule"),
  moduleTransitionStudents: document.querySelector("#moduleTransitionStudents"),
  previewModuleTransition: document.querySelector("#previewModuleTransition"),
  moduleTransitionMessage: document.querySelector("#moduleTransitionMessage"),
  moduleTransitionPreview: document.querySelector("#moduleTransitionPreview"),
  moduleTransitionSummary: document.querySelector("#moduleTransitionSummary"),
  moduleTransitionConfirmation: document.querySelector("#moduleTransitionConfirmation"),
  applyModuleTransition: document.querySelector("#applyModuleTransition"),
  backupMessage: document.querySelector("#backupMessage"),
  createStudentBackup: document.querySelector("#createStudentBackup"),
  betaMessage: document.querySelector("#betaMessage"),
  betaFeatureList: document.querySelector("#betaFeatureList"),
  requestCount: document.querySelector("#requestCount"),
  showClosedPurchases: document.querySelector("#showClosedPurchases"),
  refreshPurchases: document.querySelector("#refreshPurchases"),
  purchaseMessage: document.querySelector("#purchaseMessage"),
  purchaseList: document.querySelector("#purchaseList"),
  shopItemForm: document.querySelector("#shopItemForm"),
  shopItemId: document.querySelector("#shopItemId"),
  shopFormTitle: document.querySelector("#shopFormTitle"),
  resetShopItem: document.querySelector("#resetShopItem"),
  shopTitle: document.querySelector("#shopTitle"),
  shopCategory: document.querySelector("#shopCategory"),
  shopPrice: document.querySelector("#shopPrice"),
  shopAttachmentSlot: document.querySelector("#shopAttachmentSlot"),
  shopLimit: document.querySelector("#shopLimit"),
  shopIcon: document.querySelector("#shopIcon"),
  shopIconOptions: document.querySelector("#shopIconOptions"),
  shopImageUrl: document.querySelector("#shopImageUrl"),
  shopImageFile: document.querySelector("#shopImageFile"),
  shopAccessoryImageField: document.querySelector("#shopAccessoryImageField"),
  shopImageHelp: document.querySelector("#shopImageHelp"),
  shopImagePreview: document.querySelector("#shopImagePreview"),
  shopImagePreviewImage: document.querySelector("#shopImagePreviewImage"),
  shopRoomImageUrl: document.querySelector("#shopRoomImageUrl"),
  shopRoomImageFile: document.querySelector("#shopRoomImageFile"),
  shopRoomImageField: document.querySelector("#shopRoomImageField"),
  shopRoomImageHelp: document.querySelector("#shopRoomImageHelp"),
  shopRoomImagePreview: document.querySelector("#shopRoomImagePreview"),
  shopRoomImagePreviewImage: document.querySelector("#shopRoomImagePreviewImage"),
  shopDescription: document.querySelector("#shopDescription"),
  shopRequiresTeacher: document.querySelector("#shopRequiresTeacher"),
  shopIsActive: document.querySelector("#shopIsActive"),
  shopMessage: document.querySelector("#shopMessage"),
  refreshShop: document.querySelector("#refreshShop"),
  shopAdminList: document.querySelector("#shopAdminList"),
  customPlacementDialog: document.querySelector("#customPlacementDialog"),
  customPlacementForm: document.querySelector("#customPlacementForm"),
  customPlacementTitle: document.querySelector("#customPlacementTitle"),
  customPlacementStage: document.querySelector("#customPlacementStage"),
  placementScale: document.querySelector("#placementScale"),
  placementScaleValue: document.querySelector("#placementScaleValue"),
  placementCropScale: document.querySelector("#placementCropScale"),
  placementCropScaleValue: document.querySelector("#placementCropScaleValue"),
  customPlacementMessage: document.querySelector("#customPlacementMessage"),
  closeCustomPlacement: document.querySelector("#closeCustomPlacement"),
  cancelCustomPlacement: document.querySelector("#cancelCustomPlacement"),
  resetCustomPlacement: document.querySelector("#resetCustomPlacement")
};

const state = {
  client: null,
  backendReady: false,
  students: [],
  isAdmin: false,
  search: "",
  activeTab: "heroes",
  moduleTransition: null,
  shopItems: [],
  purchases: [],
  accountActivityByStudent: {},
  walletsByStudent: {},
  featureRollouts: [],
  customPlacementPurchase: null,
  customPlacement: null,
  placementDrag: null,
  shopAccessoryPreviewUrl: "",
  shopRoomPreviewUrl: "",
  shopItemOriginal: null
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getLevel(score) {
  return LEVELS.find(function (level) { return score >= level.min && score <= level.max; }) || LEVELS[0];
}

function scoreWord(score) {
  const mod10 = score % 10;
  const mod100 = score % 100;
  if (mod10 === 1 && mod100 !== 11) return "балл";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "балла";
  return "баллов";
}

function emotionSvg(mood) {
  if (mood === "legend") return '<path d="M34 53 Q45 64 56 53" stroke="#17332b" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M28 39 l5 -5 l5 5 M52 39 l5 -5 l5 5" stroke="#17332b" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  if (mood === "cool") return '<path d="M25 39 h17 v8 H25z M48 39 h17 v8 H48z M42 43 h6" stroke="#17332b" stroke-width="2.6" fill="#fff7d0" stroke-linejoin="round"/><path d="M37 56 Q45 61 53 56" stroke="#17332b" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if (mood === "proud") return '<circle cx="34" cy="42" r="3" fill="#17332b"/><circle cx="56" cy="42" r="3" fill="#17332b"/><path d="M37 53 Q45 61 54 52" stroke="#17332b" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  if (mood === "happy") return '<path d="M29 42 q5 5 10 0 M51 42 q5 5 10 0" stroke="#17332b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M37 52 Q45 64 54 52" stroke="#17332b" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  return '<circle cx="34" cy="42" r="3" fill="#17332b"/><circle cx="56" cy="42" r="3" fill="#17332b"/><path d="M39 54 Q45 57 51 54" stroke="#17332b" stroke-width="3" fill="none" stroke-linecap="round"/>';
}

function normalizeCrownScale(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? Math.max(0.45, Math.min(0.85, numeric)) : 0.65;
}

function normalizeCrownPosition(value) {
  return ["head", "side", "hidden"].includes(value) ? value : "head";
}

function crownSvg(mood, crownScale, crownPosition) {
  if (mood === "legend") {
    const position = normalizeCrownPosition(crownPosition);
    if (position === "hidden") return "";
    const scale = normalizeCrownScale(crownScale);
    const anchor = position === "side" ? "translate(72 44) scale(" + (scale * 0.82) + ") translate(-45 -31)" : "translate(45 23) scale(" + scale + ") translate(-45 -31)";
    return '<g transform="' + anchor + '"><path d="M28 24 l7 7 10-13 10 13 7-7 3 17H25z" fill="#ffd15b" stroke="#a66a23" stroke-width="2"/></g>';
  }
  if (mood === "cool") return '<path d="M31 24 Q45 13 59 24" fill="none" stroke="#ffe16c" stroke-width="4" stroke-linecap="round"/>';
  if (mood === "proud") return '<path d="M31 25 Q45 14 59 25" fill="none" stroke="#fff2a7" stroke-width="4" stroke-linecap="round"/>';
  return "";
}

function animalSvg(student) {
  const color = COLORS.find(function (item) { return item.id === student.color; }) || COLORS[0];
  const level = getLevel(Number(student.score));
  const face = emotionSvg(level.mood);
  const crown = crownSvg(level.mood, student.crown_scale, student.crown_position);
  const start = '<svg viewBox="0 0 90 100" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
  const end = "</svg>";
  const body = color.primary;
  const accent = color.accent;
  const dark = color.dark;

  if (student.avatar_id === "owl") {
    return start + '<ellipse cx="45" cy="61" rx="29" ry="33" fill="' + body + '"/><path d="M21 37 l8-22 13 14 3-14 14-1 9 23" fill="' + dark + '"/><circle cx="34" cy="43" r="13" fill="' + accent + '"/><circle cx="56" cy="43" r="13" fill="' + accent + '"/><circle cx="34" cy="43" r="4.5" fill="#17332b"/><circle cx="56" cy="43" r="4.5" fill="#17332b"/><path d="M40 50 l5 8 5-8z" fill="#f4b554"/><path d="M22 62 Q10 76 24 80 M68 62 Q80 76 66 80" stroke="' + dark + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M35 76 Q45 82 55 76" stroke="' + dark + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + crown + end;
  }
  if (student.avatar_id === "capybara") {
    return start + '<ellipse cx="45" cy="65" rx="33" ry="25" fill="' + body + '"/><circle cx="31" cy="43" r="7" fill="' + dark + '"/><circle cx="59" cy="43" r="7" fill="' + dark + '"/><ellipse cx="45" cy="48" rx="25" ry="23" fill="' + body + '"/><ellipse cx="45" cy="54" rx="13" ry="9" fill="' + accent + '"/><circle cx="34" cy="45" r="3" fill="#17332b"/><circle cx="56" cy="45" r="3" fill="#17332b"/><path d="M40 53 q5 3 10 0" stroke="' + dark + '" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M24 80 v7 M65 80 v7" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/>' + crown + end;
  }
  if (student.avatar_id === "cat") {
    return start + '<path d="M19 46 l2-31 19 14 11-14 18 28v36H20z" fill="' + body + '"/><path d="M24 23 l3 15 9-8 M62 23 l-3 15-9-8" fill="' + accent + '"/><ellipse cx="45" cy="55" rx="24" ry="20" fill="' + body + '"/>' + face + '<path d="M22 54 h14 M54 54 h14 M21 60 h14 M55 60 h14" stroke="' + dark + '" stroke-width="2.3" stroke-linecap="round"/><path d="M28 75 Q17 86 8 80" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' + crown + end;
  }
  if (student.avatar_id === "panda") {
    return start + '<circle cx="26" cy="31" r="12" fill="#273d39"/><circle cx="64" cy="31" r="12" fill="#273d39"/><ellipse cx="45" cy="61" rx="31" ry="32" fill="' + body + '"/><ellipse cx="45" cy="48" rx="25" ry="24" fill="#fffdf2"/><ellipse cx="32" cy="42" rx="9" ry="11" fill="#273d39"/><ellipse cx="58" cy="42" rx="9" ry="11" fill="#273d39"/><circle cx="34" cy="43" r="2.5" fill="#fff"/><circle cx="56" cy="43" r="2.5" fill="#fff"/><ellipse cx="45" cy="52" rx="5" ry="3" fill="#273d39"/><path d="M38 58 Q45 64 52 58" stroke="#273d39" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 65 Q8 72 17 82 M72 65 Q82 72 73 82" stroke="#273d39" stroke-width="10" fill="none" stroke-linecap="round"/>' + crown + end;
  }
  return start + '<path d="M24 46 l5-31 16 16 16-16 5 31v33H24z" fill="' + body + '"/><path d="M31 25 l3 14 8-8 M59 25 l-3 14-8-8" fill="' + accent + '"/><ellipse cx="45" cy="57" rx="24" ry="22" fill="' + body + '"/>' + face + '<ellipse cx="45" cy="51" rx="4" ry="3" fill="' + dark + '"/><path d="M25 64 Q8 70 10 88 Q22 91 28 78" fill="' + accent + '" stroke="' + dark + '" stroke-width="3"/><path d="M29 79 v8 M61 79 v8" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/>' + crown + end;
}

function selectOptions(items, selectedId) {
  return items.map(function (item) {
    return '<option value="' + item.id + '"' + (item.id === selectedId ? " selected" : "") + '>' + item.label + "</option>";
  }).join("");
}

function setMessage(element, message, success) {
  element.textContent = message || "";
  element.classList.toggle("is-success", Boolean(message && success));
}

function showLogin(message) {
  state.isAdmin = false;
  elements.loginView.hidden = false;
  elements.adminView.hidden = true;
  elements.signOut.hidden = true;
  setMessage(elements.loginMessage, message || "", false);
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function setActiveTab(tabId) {
  state.activeTab = tabId;
  const panels = {
    heroes: elements.heroesPanel,
    requests: elements.requestsPanel,
    shop: elements.shopPanel,
    beta: elements.betaPanel,
    backup: elements.backupPanel,
    module: elements.modulePanel
  };
  elements.tabs.forEach(function (tab) {
    const selected = tab.dataset.adminTab === tabId;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  Object.entries(panels).forEach(function (entry) {
    entry[1].hidden = entry[0] !== tabId;
  });
  if (tabId === "requests") loadPurchases();
  if (tabId === "shop") loadShopItems();
  if (tabId === "beta") loadFeatureRollouts();
}

function renderFeatureRollouts() {
  if (!state.isAdmin) return;
  // cabinet_beta is only the internal route for the teacher's testing account.
  // It is not a pupil-facing feature and must not be released to the class.
  const configurableFeatures = state.featureRollouts.filter(function (feature) {
    return feature.feature_key !== "cabinet_beta";
  });
  const cards = configurableFeatures.map(function (feature) {
    const enabledIds = new Set(feature.student_ids || []);
    const testers = state.students.map(function (student) {
      const checked = enabledIds.has(student.id) ? " checked" : "";
      return '<label class="beta-feature__tester"><input type="checkbox" data-beta-student value="' + student.id + '"' + checked + ' /><span>' + escapeHtml(student.display_name) + '</span></label>';
    }).join("");
    return '<article class="beta-feature" data-feature-key="' + escapeHtml(feature.feature_key) + '">' +
      '<div class="beta-feature__heading"><div><h3>' + escapeHtml(feature.title) + '</h3><p>' + escapeHtml(feature.description) + '</p></div>' +
      '<label class="beta-feature__global"><input type="checkbox" data-beta-global' + (feature.enabled_for_all ? " checked" : "") + ' /> <span>Открыть всему классу</span></label></div>' +
      '<details><summary>Выбрать тестовые аккаунты (' + enabledIds.size + ')</summary><div class="beta-feature__testers">' + testers + '</div></details>' +
      '<div class="beta-feature__actions"><button class="button button--primary" data-save-beta type="button">Сохранить доступ</button></div></article>';
  }).join("");
  elements.betaFeatureList.innerHTML = cards || '<p class="admin-list__empty">Сейчас тестовых функций нет. Следующая новинка появится здесь отдельно, когда будет готова к проверке.</p>';
}

function categoryLabel(category) {
  return SHOP_CATEGORIES[category] || category;
}

function statusLabel(status) {
  return PURCHASE_STATUSES[status] || status;
}

function publicImageUrl(source) {
  const value = String(source || "").trim();
  if (!value || /^javascript:/i.test(value) || /^data:/i.test(value)) return "";
  if (!value.startsWith("storage:")) return value;
  const parts = value.slice("storage:".length).replace(/^\/+/, "").split("/").filter(Boolean);
  const bucket = parts.shift();
  if (!bucket || !parts.length || !config.supabaseUrl) return "";
  return String(config.supabaseUrl).replace(/\/$/, "") + "/storage/v1/object/public/" + encodeURIComponent(bucket) + "/" + parts.map(encodeURIComponent).join("/");
}

function customAccessoryImageUrl(path) {
  return publicImageUrl("storage:" + SHOP_IMAGE_BUCKET + "/" + String(path || "").replace(/^\/+/, ""));
}

function getAccessoryPosition(slot, avatarId) {
  const position = ACCESSORY_POSITIONS[slot] || ACCESSORY_POSITIONS.head;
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
    offset_x: clamp(placement.offset_x, -50, 50, 0),
    offset_y: clamp(placement.offset_y, -60, 60, 0),
    scale: clamp(placement.scale, 0.35, 2.2, 1),
    crop_x: clamp(placement.crop_x, -90, 90, 0),
    crop_y: clamp(placement.crop_y, -90, 90, 0),
    crop_scale: clamp(placement.crop_scale, 1, 3, 1)
  };
}

function placementFrame(student, slot, placement) {
  const position = getAccessoryPosition(slot, student.avatar_id);
  const width = position.width * placement.scale;
  const height = position.height * placement.scale;
  return {
    x: position.x + (position.width - width) / 2 + placement.offset_x,
    y: position.y + (position.height - height) / 2 + placement.offset_y,
    width: width,
    height: height
  };
}

function placementPercent(value, total) {
  return (value / total * 100).toFixed(4) + "%";
}

function placementStudent(purchase) {
  return state.students.find(function (student) { return student.id === purchase.student_id; }) || {
    id: purchase.student_id || "preview",
    display_name: purchase.student_name,
    avatar_id: "fox",
    color: "amber",
    score: 0
  };
}

function renderCustomPlacementEditor() {
  const purchase = state.customPlacementPurchase;
  if (!purchase || !state.customPlacement) return;
  const student = placementStudent(purchase);
  const placement = state.customPlacement;
  const frame = placementFrame(student, purchase.custom_attachment_slot, placement);
  const imageUrl = customAccessoryImageUrl(purchase.custom_image_path);
  const imageLeft = -(placement.crop_scale - 1) * 50 + placement.crop_x / frame.width * 100;
  const imageTop = -(placement.crop_scale - 1) * 50 + placement.crop_y / frame.height * 100;
  elements.customPlacementTitle.textContent = "Аксессуар для «" + purchase.student_name + "»";
  elements.customPlacementStage.innerHTML =
    '<div class="custom-placement-stage__hero">' + animalSvg(student) + '</div>' +
    '<div class="custom-placement-frame" data-placement-frame style="left:' + placementPercent(frame.x, 90) + ';top:' + placementPercent(frame.y, 100) + ';width:' + placementPercent(frame.width, 90) + ';height:' + placementPercent(frame.height, 100) + ';">' +
      '<img data-placement-crop src="' + escapeHtml(imageUrl) + '" alt="Настраиваемый аксессуар" style="width:' + (placement.crop_scale * 100) + '%;height:' + (placement.crop_scale * 100) + '%;left:' + imageLeft + '%;top:' + imageTop + '%;" />' +
    '</div>';
  elements.placementScale.value = String(placement.scale);
  elements.placementCropScale.value = String(placement.crop_scale);
  elements.placementScaleValue.textContent = Math.round(placement.scale * 100) + "%";
  elements.placementCropScaleValue.textContent = Math.round(placement.crop_scale * 100) + "%";
}

function openCustomPlacementEditor(purchase) {
  state.customPlacementPurchase = purchase;
  state.customPlacement = normalizeAccessoryPlacement(purchase.custom_placement);
  state.placementDrag = null;
  setMessage(elements.customPlacementMessage, "");
  renderCustomPlacementEditor();
  elements.customPlacementDialog.showModal();
}

function closeCustomPlacementEditor() {
  state.customPlacementPurchase = null;
  state.customPlacement = null;
  state.placementDrag = null;
  setMessage(elements.customPlacementMessage, "");
  if (elements.customPlacementDialog.open) elements.customPlacementDialog.close();
}

function stagePoint(event) {
  const rect = elements.customPlacementStage.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * 90,
    y: (event.clientY - rect.top) / rect.height * 100
  };
}

function startPlacementDrag(event) {
  const frame = event.target.closest("[data-placement-frame]");
  if (!frame || !state.customPlacement) return;
  event.preventDefault();
  const point = stagePoint(event);
  state.placementDrag = {
    pointerId: event.pointerId,
    mode: event.target.closest("[data-placement-crop]") ? "crop" : "position",
    startX: point.x,
    startY: point.y,
    placement: { ...state.customPlacement }
  };
  elements.customPlacementStage.setPointerCapture(event.pointerId);
  frame.classList.add("is-dragging");
}

function movePlacementDrag(event) {
  const drag = state.placementDrag;
  if (!drag || drag.pointerId !== event.pointerId || !state.customPlacement) return;
  const point = stagePoint(event);
  const dx = point.x - drag.startX;
  const dy = point.y - drag.startY;
  if (drag.mode === "crop") {
    state.customPlacement = normalizeAccessoryPlacement({ ...drag.placement, crop_x: drag.placement.crop_x + dx, crop_y: drag.placement.crop_y + dy });
  } else {
    state.customPlacement = normalizeAccessoryPlacement({ ...drag.placement, offset_x: drag.placement.offset_x + dx, offset_y: drag.placement.offset_y + dy });
  }
  renderCustomPlacementEditor();
}

function endPlacementDrag(event) {
  if (!state.placementDrag || state.placementDrag.pointerId !== event.pointerId) return;
  state.placementDrag = null;
  if (elements.customPlacementStage.hasPointerCapture(event.pointerId)) elements.customPlacementStage.releasePointerCapture(event.pointerId);
  renderCustomPlacementEditor();
}

function releaseShopImagePreviews() {
  ["shopAccessoryPreviewUrl", "shopRoomPreviewUrl"].forEach(function (key) {
    if (state[key]) URL.revokeObjectURL(state[key]);
    state[key] = "";
  });
}

function getShopImageExtension(file) {
  return file && SHOP_IMAGE_EXTENSIONS[file.type] ? SHOP_IMAGE_EXTENSIONS[file.type] : "";
}

function handleShopImageFileChange(kind) {
  const accessory = kind === "accessory";
  const input = accessory ? elements.shopImageFile : elements.shopRoomImageFile;
  const previewKey = accessory ? "shopAccessoryPreviewUrl" : "shopRoomPreviewUrl";
  if (state[previewKey]) URL.revokeObjectURL(state[previewKey]);
  state[previewKey] = "";
  const file = input.files && input.files[0];
  if (file) {
    if (!getShopImageExtension(file) || file.size > SHOP_IMAGE_MAX_BYTES) {
      input.value = "";
      setMessage(elements.shopMessage, "Подойдёт PNG, JPEG или WebP размером до 2 МБ.");
      updateShopImagePreview();
      return;
    }
    state[previewKey] = URL.createObjectURL(file);
    setMessage(elements.shopMessage, "Изображение выбрано. Оно загрузится в Supabase при сохранении товара.", true);
  }
  updateShopImagePreview();
}

function resetShopEditor() {
  releaseShopImagePreviews();
  state.shopItemOriginal = null;
  elements.shopItemForm.reset();
  elements.shopItemId.value = "";
  elements.shopFormTitle.textContent = "Новый товар";
  elements.resetShopItem.hidden = true;
  elements.shopCategory.value = "pet_accessory";
  elements.shopPrice.value = "20";
  elements.shopLimit.value = "1";
  elements.shopAttachmentSlot.value = "head";
  elements.shopIcon.value = "";
  elements.shopImageUrl.value = "";
  elements.shopRoomImageUrl.value = "";
  elements.shopImageFile.value = "";
  elements.shopRoomImageFile.value = "";
  elements.shopRequiresTeacher.checked = false;
  elements.shopIsActive.checked = true;
  elements.shopCategory.disabled = false;
  elements.shopAttachmentSlot.disabled = false;
  elements.shopRequiresTeacher.disabled = false;
  setMessage(elements.shopMessage, "");
  syncShopFormCategory();
  renderShopIconPicker();
  updateShopImagePreview();
}

function syncShopFormCategory() {
  const category = elements.shopCategory.value;
  const slot = elements.shopAttachmentSlot;
  const isAccessory = category === "pet_accessory";
  const isRoomItem = ["home_decoration", "kitchen", "entertainment"].includes(category);
  elements.shopAccessoryImageField.hidden = !isAccessory;
  elements.shopRoomImageField.hidden = !isRoomItem;
  elements.shopImageFile.required = isAccessory && !elements.shopImageUrl.value.trim();
  elements.shopRoomImageFile.required = false;
  elements.shopImageHelp.textContent = "PNG, JPEG или WebP до 2 МБ. Для аксессуара лучше изображение с прозрачным фоном.";
  elements.shopRoomImageHelp.textContent = "Необязательно. PNG, JPEG или WebP до 2 МБ; пустое поле оставит встроенный рисунок.";
  if (category === "teacher_bonus") {
    slot.value = "none";
    slot.disabled = true;
    elements.shopRequiresTeacher.checked = true;
  } else if (["home_decoration", "kitchen", "entertainment"].includes(category)) {
    slot.value = "home";
    slot.disabled = true;
    elements.shopRequiresTeacher.checked = false;
  } else {
    slot.disabled = false;
    if (!Object.prototype.hasOwnProperty.call(ATTACHMENT_SLOTS, slot.value) || ["home", "none"].includes(slot.value)) slot.value = "head";
  }
  updateShopImagePreview();
}

function lockCustomAccessoryEditor(isCustomAccessory) {
  if (!isCustomAccessory) return;
  elements.shopCategory.value = "pet_accessory";
  elements.shopAttachmentSlot.value = "head";
  elements.shopRequiresTeacher.checked = true;
  elements.shopCategory.disabled = true;
  elements.shopAttachmentSlot.disabled = true;
  elements.shopRequiresTeacher.disabled = true;
  elements.shopImageHelp.textContent = "это особый товар: ученик загружает свою картинку, а вы только проверяете заявку";
}

function renderShopIconPicker() {
  const selected = elements.shopIcon.value;
  elements.shopIconOptions.querySelectorAll("[data-shop-icon]").forEach(function (button) {
    const isSelected = button.dataset.shopIcon === selected;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-checked", String(isSelected));
  });
}

function updateShopImagePreview() {
  const accessorySource = elements.shopAccessoryImageField.hidden ? "" : state.shopAccessoryPreviewUrl || publicImageUrl(elements.shopImageUrl.value);
  const roomSource = elements.shopRoomImageField.hidden ? "" : state.shopRoomPreviewUrl || publicImageUrl(elements.shopRoomImageUrl.value);
  elements.shopImagePreview.hidden = !accessorySource;
  elements.shopRoomImagePreview.hidden = !roomSource;
  if (accessorySource) elements.shopImagePreviewImage.src = accessorySource;
  else elements.shopImagePreviewImage.removeAttribute("src");
  if (roomSource) elements.shopRoomImagePreviewImage.src = roomSource;
  else elements.shopRoomImagePreviewImage.removeAttribute("src");
}

function renderShopItems() {
  const rows = state.shopItems.map(function (item) {
    const fallbackIcon = item.category === "pet_accessory" ? "✿" : item.category === "kitchen" ? "🍳" : item.category === "entertainment" ? "★" : item.category === "home_decoration" ? "⌂" : "✦";
    const itemImageSource = item.category === "pet_accessory"
      ? item.image_url
      : ["home_decoration", "kitchen", "entertainment"].includes(item.category) ? item.room_image_url : "";
    const itemImageUrl = publicImageUrl(itemImageSource);
    const image = item.shop_icon
      ? '<span class="shop-admin-item__preset-icon" aria-hidden="true">' + escapeHtml(item.shop_icon) + '</span>'
      : itemImageUrl
        ? '<img src="' + escapeHtml(itemImageUrl) + '" alt="" />'
        : fallbackIcon;
    const stateText = item.is_active ? "Виден ученикам" : "Скрыт";
    return '<article class="shop-admin-item" data-shop-item-id="' + item.id + '">' +
      '<span class="shop-admin-item__visual">' + image + '</span>' +
      '<div><span class="shop-admin-item__meta">' + escapeHtml(categoryLabel(item.category)) + ' · ' + escapeHtml(ATTACHMENT_SLOTS[item.attachment_slot] || "—") + '</span>' +
      '<strong>' + escapeHtml(item.title) + '</strong><p>' + escapeHtml(item.description || "Без описания") + '</p>' +
      '<small>' + (item.is_custom_accessory ? "Ученик загружает свою картинку · " : "") + (item.requires_teacher_approval ? "Нужна заявка учителю" : "Покупка сразу") + ' · ' + stateText + ' · купили: ' + Number(item.purchases_count || 0) + '</small></div>' +
      '<div class="shop-admin-item__actions"><b>🍃 ' + Number(item.price) + '</b><button class="admin-action" data-edit-shop-item type="button">Изменить</button></div>' +
      '</article>';
  }).join("");
  elements.shopAdminList.innerHTML = rows || '<p class="admin-list__empty">Товаров пока нет. Добавьте первый выше.</p>';
}

function renderPurchases() {
  const openRequests = state.purchases.filter(function (purchase) { return purchase.purchase_status === "requested"; });
  elements.requestCount.hidden = openRequests.length === 0;
  elements.requestCount.textContent = String(openRequests.length);

  const rows = state.purchases.map(function (purchase) {
    const status = purchase.purchase_status;
    const customImageUrl = purchase.is_custom_accessory ? customAccessoryImageUrl(purchase.custom_image_path) : "";
    const customDetails = customImageUrl
      ? '<a class="purchase-item__custom-image" href="' + escapeHtml(customImageUrl) + '" target="_blank" rel="noopener noreferrer" title="Открыть картинку в новой вкладке"><img src="' + escapeHtml(customImageUrl) + '" alt="Картинка аксессуара от ' + escapeHtml(purchase.student_name) + '" /></a>'
      : "";
    const customSlot = purchase.is_custom_accessory
      ? ' · свой аксессуар' + (purchase.custom_attachment_slot ? ': ' + escapeHtml(ATTACHMENT_SLOTS[purchase.custom_attachment_slot] || purchase.custom_attachment_slot) : "")
      : "";
    let actions = "";
    if (status === "requested") {
      actions = '<button class="admin-action" data-review-purchase="approved" type="button">Подтвердить</button>' +
        '<button class="admin-action admin-action--small admin-action--delete" data-review-purchase="declined" type="button" aria-label="Отклонить заявку">×</button>';
    } else if (status === "approved") {
      actions = '<button class="admin-action" data-review-purchase="fulfilled" type="button">Отметить выполненной</button>' +
        '<button class="admin-action admin-action--small admin-action--delete" data-review-purchase="declined" type="button" aria-label="Отклонить заявку">×</button>';
    }
    return '<article class="purchase-item" data-purchase-id="' + Number(purchase.purchase_id) + '">' +
      customDetails + '<div><span class="purchase-item__status purchase-item__status--' + escapeHtml(status) + '">' + escapeHtml(statusLabel(status)) + '</span>' +
      '<strong>' + escapeHtml(purchase.item_title) + '</strong><p>' + escapeHtml(purchase.student_name) + ' · ' + escapeHtml(categoryLabel(purchase.item_category)) + customSlot + ' · 🍃 ' + Number(purchase.price_paid) + '</p>' +
      '<small>Запрошено: ' + formatDate(purchase.created_at) + (purchase.reviewed_at ? ' · Решение: ' + formatDate(purchase.reviewed_at) : '') + '</small></div>' +
      '<div class="purchase-item__actions">' + actions + '</div></article>';
  }).join("");
  elements.purchaseList.innerHTML = rows || '<p class="admin-list__empty">Заявок здесь пока нет.</p>';
}

function renderRoster() {
  if (!state.isAdmin) return;
  const students = state.students.slice().sort(function (a, b) {
    return a.display_name.localeCompare(b.display_name, "ru");
  });
  const query = state.search.trim().toLocaleLowerCase("ru");
  const filtered = students.filter(function (student) {
    return !query || student.display_name.toLocaleLowerCase("ru").includes(query);
  });
  elements.adminCount.textContent = query ? filtered.length + " из " + students.length : students.length + " " + scoreWord(students.length);
  const head = '<div class="admin-list__head"><span>Герой</span><span>Имя</span><span>Животное</span><span>Цвет</span><span>Опыт</span><span>Листья</span><span>Вход</span><span>Действия</span></div>';
  const rows = filtered.map(function (student) {
    const label = escapeHtml(student.display_name);
    const activity = state.accountActivityByStudent[student.id];
    const accountStatus = !activity || !activity.has_account
      ? "Нет аккаунта"
      : activity.last_sign_in_at
        ? "Вход: " + formatDate(activity.last_sign_in_at)
        : "Ещё не входил";
    return '<article class="admin-person" data-student-id="' + student.id + '" data-current-score="' + Number(student.score) + '">' +
      '<div class="admin-person__animal">' + animalSvg(student) + '</div>' +
      '<input class="admin-person__name" data-name maxlength="28" value="' + label + '" aria-label="Имя героя ' + label + '" />' +
      '<select data-avatar aria-label="Животное героя ' + label + '">' + selectOptions(AVATARS, student.avatar_id) + '</select>' +
      '<select data-color aria-label="Цвет героя ' + label + '">' + selectOptions(COLORS, student.color) + '</select>' +
      '<input class="admin-person__score" data-score-value type="number" min="0" max="10000" value="' + Number(student.score) + '" inputmode="numeric" aria-label="Баллы героя ' + label + '" />' +
      '<span class="admin-person__wallet" title="Листья, доступные для покупок">🍃 ' +
      (Object.prototype.hasOwnProperty.call(state.walletsByStudent, student.id) ? Number(state.walletsByStudent[student.id]) : "—") + '</span>' +
      '<small class="admin-person__account" title="Последний успешный вход в личный кабинет">' + escapeHtml(accountStatus) + '</small>' +
      '<div class="admin-person__actions">' +
      '<div class="admin-person__leaf-action"><input type="number" min="1" max="10000" value="1" data-award-amount inputmode="numeric" aria-label="Сколько баллов начислить герою ' + label + '" />' +
      '<button class="admin-action admin-action--small" data-award-points type="button" aria-label="Начислить баллы герою ' + label + '" title="Начислить опыт и листья">+</button></div>' +
      '<button class="admin-action admin-action--small admin-action--minus" data-change="-1" type="button" aria-label="Убрать 1 опыта, листья сохраняются">−</button>' +
      '<button class="admin-action admin-action--small" data-change="1" type="button" aria-label="Добавить 1 опыта и 1 лист">+</button>' +
      '<button class="admin-action" data-save type="button">Сохранить</button>' +
      '<button class="admin-action admin-action--small admin-action--delete" data-delete type="button" aria-label="Удалить героя">×</button>' +
      "</div></article>";
  }).join("");
  elements.adminRoster.innerHTML = head + (rows || '<p class="admin-list__empty">' + (query ? "Никого не найдено." : "Список пока пуст.") + "</p>");
}

async function loadStudents() {
  const result = await state.client
    .from("students")
    .select("id, display_name, avatar_id, color, score, crown_scale, crown_position")
    .order("display_name", { ascending: true });
  if (result.error) {
    window.alert("Не удалось обновить список: " + result.error.message);
    return;
  }
  state.students = result.data || [];
  renderRoster();
  await loadStudentWallets();
}

async function loadStudentWallets() {
  if (!state.isAdmin) return;
  const result = await state.client.rpc("admin_student_wallet_balances");
  if (result.error) {
    state.walletsByStudent = {};
    setMessage(elements.walletMessage, "Не удалось загрузить листья: " + result.error.message + ". Проверьте установку SQL для перехода.");
  } else {
    state.walletsByStudent = (result.data || []).reduce(function (balances, item) {
      balances[item.student_id] = Number(item.balance);
      return balances;
    }, {});
    setMessage(elements.walletMessage, "");
  }
  renderRoster();
}

async function loadAccountActivity() {
  if (!state.isAdmin) return;
  const result = await state.client.rpc("admin_student_account_activity");
  if (result.error) {
    console.error("Не удалось загрузить активность аккаунтов:", result.error);
    return;
  }
  state.accountActivityByStudent = (result.data || []).reduce(function (all, item) {
    all[item.student_id] = item;
    return all;
  }, {});
  renderRoster();
}

async function loadFeatureRollouts() {
  if (!state.isAdmin) return;
  const result = await state.client.rpc("admin_feature_rollouts");
  if (result.error) {
    console.error("Не удалось загрузить бета-доступ:", result.error);
    setMessage(elements.betaMessage, "Не удалось загрузить настройки: " + result.error.message);
    return;
  }
  state.featureRollouts = result.data || [];
  setMessage(elements.betaMessage, "");
  renderFeatureRollouts();
}

async function saveFeatureRollout(card) {
  const featureKey = card.dataset.featureKey;
  if (!featureKey) return;
  const button = card.querySelector("[data-save-beta]");
  const enabledForAll = Boolean(card.querySelector("[data-beta-global]").checked);
  const studentIds = Array.from(card.querySelectorAll("[data-beta-student]:checked")).map(function (input) { return input.value; });
  button.disabled = true;
  setMessage(elements.betaMessage, "Сохраняю доступ…", true);
  const result = await state.client.rpc("admin_save_feature_rollout", {
    p_feature_key: featureKey,
    p_enabled_for_all: enabledForAll,
    p_student_ids: studentIds
  });
  button.disabled = false;
  if (result.error) {
    console.error("Не удалось сохранить бета-доступ:", result.error);
    setMessage(elements.betaMessage, "Не удалось сохранить доступ: " + result.error.message);
    return;
  }
  setMessage(elements.betaMessage, enabledForAll ? "Функция открыта всему классу." : "Доступ тестеров сохранён.", true);
  await loadFeatureRollouts();
}

async function loadShopItems() {
  if (!state.isAdmin) return;
  const result = await state.client.rpc("admin_shop_catalog");
  if (result.error) {
    console.error("Не удалось загрузить товары:", result.error);
    setMessage(elements.shopMessage, "Не удалось загрузить товары: " + result.error.message);
    return;
  }
  state.shopItems = result.data || [];
  renderShopItems();
}

async function loadPurchases() {
  if (!state.isAdmin) return;
  setMessage(elements.purchaseMessage, "");
  const result = await state.client.rpc("admin_shop_purchases", {
    p_only_open: !elements.showClosedPurchases.checked
  });
  if (result.error) {
    console.error("Не удалось загрузить заявки:", result.error);
    setMessage(elements.purchaseMessage, "Не удалось загрузить заявки: " + result.error.message);
    return;
  }
  state.purchases = result.data || [];
  renderPurchases();
}

function editShopItem(item) {
  if (!item) return;
  releaseShopImagePreviews();
  state.shopItemOriginal = { image_url: item.image_url || "", room_image_url: item.room_image_url || "" };
  elements.shopImageFile.value = "";
  elements.shopRoomImageFile.value = "";
  elements.shopItemId.value = item.id;
  elements.shopFormTitle.textContent = "Редактирование товара";
  elements.resetShopItem.hidden = false;
  elements.shopTitle.value = item.title;
  elements.shopCategory.value = item.category;
  elements.shopPrice.value = String(item.price);
  elements.shopLimit.value = item.per_student_limit === null ? "" : String(item.per_student_limit);
  elements.shopIcon.value = item.shop_icon || "";
  const isAccessory = item.category === "pet_accessory";
  const isRoomItem = ["home_decoration", "kitchen", "entertainment"].includes(item.category);
  elements.shopImageUrl.value = isAccessory ? item.image_url || "" : "";
  const roomImage = Object.prototype.hasOwnProperty.call(item, "room_image_url") ? item.room_image_url : item.image_url;
  elements.shopRoomImageUrl.value = isRoomItem ? roomImage || "" : "";
  elements.shopDescription.value = item.description || "";
  elements.shopRequiresTeacher.checked = Boolean(item.requires_teacher_approval);
  elements.shopIsActive.checked = Boolean(item.is_active);
  syncShopFormCategory();
  elements.shopAttachmentSlot.value = item.attachment_slot;
  lockCustomAccessoryEditor(Boolean(item.is_custom_accessory));
  renderShopIconPicker();
  updateShopImagePreview();
  setMessage(elements.shopMessage, "");
  elements.shopItemForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function shopManagedImagePath(source) {
  const prefix = "storage:" + SHOP_IMAGE_BUCKET + "/shop-items/";
  return String(source || "").startsWith(prefix) ? String(source).slice(("storage:" + SHOP_IMAGE_BUCKET + "/").length) : "";
}

async function uploadShopImageFile(file) {
  const extension = getShopImageExtension(file);
  if (!extension || file.size > SHOP_IMAGE_MAX_BYTES) throw new Error("Подойдёт PNG, JPEG или WebP размером до 2 МБ.");
  const path = "shop-items/" + crypto.randomUUID() + "." + extension;
  const upload = await state.client.storage.from(SHOP_IMAGE_BUCKET).upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type
  });
  if (upload.error) throw new Error("Не удалось загрузить изображение: " + upload.error.message);
  return "storage:" + SHOP_IMAGE_BUCKET + "/" + path;
}

async function removeShopImageSources(sources) {
  const paths = Array.from(new Set((sources || []).map(shopManagedImagePath).filter(Boolean)));
  if (!paths.length) return;
  const result = await state.client.storage.from(SHOP_IMAGE_BUCKET).remove(paths);
  if (result.error) console.warn("Не удалось удалить лишние изображения товара:", result.error);
}

async function cleanupReplacedShopImages(original, savedItem) {
  if (!original || !savedItem) return;
  const retained = new Set([savedItem.image_url, savedItem.room_image_url].filter(Boolean));
  const removed = [original.image_url, original.room_image_url].filter(function (source) { return source && !retained.has(source); });
  await removeShopImageSources(removed);
}

async function saveShopItem(event) {
  event.preventDefault();
  setMessage(elements.shopMessage, "");
  const price = Number(elements.shopPrice.value);
  const limitText = elements.shopLimit.value.trim();
  const limit = limitText === "" ? null : Number(limitText);
  const category = elements.shopCategory.value;
  const isAccessory = category === "pet_accessory";
  const isRoomItem = ["home_decoration", "kitchen", "entertainment"].includes(category);
  const accessoryFile = isAccessory && elements.shopImageFile.files ? elements.shopImageFile.files[0] : null;
  const roomFile = isRoomItem && elements.shopRoomImageFile.files ? elements.shopRoomImageFile.files[0] : null;
  if (!Number.isInteger(price) || price < 1 || price > 10000) {
    setMessage(elements.shopMessage, "Цена: целое число от 1 до 10 000.");
    return;
  }
  if (limit !== null && (!Number.isInteger(limit) || limit < 1 || limit > 100)) {
    setMessage(elements.shopMessage, "Лимит: целое число от 1 до 100 или пустое поле.");
    return;
  }
  if (isAccessory && !elements.shopImageUrl.value.trim() && !accessoryFile) {
    setMessage(elements.shopMessage, "Для аксессуара выберите картинку с компьютера.");
    return;
  }
  for (const file of [accessoryFile, roomFile].filter(Boolean)) {
    if (!getShopImageExtension(file) || file.size > SHOP_IMAGE_MAX_BYTES) {
      setMessage(elements.shopMessage, "Подойдёт PNG, JPEG или WebP размером до 2 МБ.");
      return;
    }
  }

  const submitButton = elements.shopItemForm.querySelector("button[type=submit]");
  submitButton.disabled = true;
  const uploadedSources = [];
  let rpcStarted = false;
  try {
    let imageUrl = isAccessory ? elements.shopImageUrl.value.trim() : "";
    let roomImageUrl = isRoomItem ? elements.shopRoomImageUrl.value.trim() : "";
    if (accessoryFile) {
      setMessage(elements.shopMessage, "Загружаю картинку аксессуара…", true);
      imageUrl = await uploadShopImageFile(accessoryFile);
      uploadedSources.push(imageUrl);
    }
    if (roomFile) {
      setMessage(elements.shopMessage, "Загружаю изображение предмета…", true);
      roomImageUrl = await uploadShopImageFile(roomFile);
      uploadedSources.push(roomImageUrl);
    }

    setMessage(elements.shopMessage, "Сохраняю товар…", true);
    rpcStarted = true;
    const result = await state.client.rpc("admin_save_shop_item", {
      p_item_id: elements.shopItemId.value || null,
      p_title: elements.shopTitle.value.trim(),
      p_description: elements.shopDescription.value.trim(),
      p_price: price,
      p_category: category,
      p_image_url: isAccessory ? imageUrl : "",
      p_shop_icon: elements.shopIcon.value,
      p_room_image_url: isRoomItem ? roomImageUrl : "",
      p_attachment_slot: elements.shopAttachmentSlot.value,
      p_requires_teacher_approval: elements.shopRequiresTeacher.checked,
      p_per_student_limit: limit,
      p_is_active: elements.shopIsActive.checked
    });
    if (result.error) {
      await removeShopImageSources(uploadedSources);
      uploadedSources.length = 0;
      throw new Error(result.error.message);
    }
    const savedItem = Array.isArray(result.data) ? result.data[0] : result.data;
    await cleanupReplacedShopImages(state.shopItemOriginal, savedItem);
    resetShopEditor();
    setMessage(elements.shopMessage, "Товар сохранён.", true);
    await loadShopItems();
  } catch (error) {
    console.error("Не удалось сохранить товар:", error);
    if (!rpcStarted && uploadedSources.length) await removeShopImageSources(uploadedSources);
    setMessage(elements.shopMessage, "Не удалось сохранить товар: " + (error.message || "неизвестная ошибка") + " Отправьте это сообщение преподавателю.");
  } finally {
    submitButton.disabled = false;
  }
}

async function reviewPurchase(purchaseId, nextStatus) {
  const purchase = state.purchases.find(function (item) { return Number(item.purchase_id) === Number(purchaseId); });
  if (!purchase) return;
  if (purchase.is_custom_accessory && nextStatus === "approved") {
    openCustomPlacementEditor(purchase);
    return;
  }
  const action = nextStatus === "declined"
    ? "Отклонить заявку и вернуть ученику листья?"
    : nextStatus === "approved"
      ? "Подтвердить заявку?"
      : "Отметить награду выполненной?";
  if (!window.confirm(action)) return;
  await submitPurchaseReview(purchase, nextStatus, null);
}

async function submitPurchaseReview(purchase, nextStatus, placement) {
  const result = await state.client.rpc("admin_review_shop_purchase", {
    p_purchase_id: Number(purchase.purchase_id),
    p_status: nextStatus,
    p_accessory_placement: placement
  });
  if (result.error) {
    console.error("Не удалось обработать заявку:", result.error);
    setMessage(elements.purchaseMessage, "Не удалось обработать заявку: " + result.error.message);
    return;
  }
  setMessage(elements.purchaseMessage, nextStatus === "declined" ? "Заявка отклонена, листья возвращены." : "Статус заявки обновлён.", true);
  await loadPurchases();
  await loadShopItems();
}

async function confirmCustomPlacement(event) {
  event.preventDefault();
  const purchase = state.customPlacementPurchase;
  if (!purchase || !state.customPlacement) return;
  setMessage(elements.customPlacementMessage, "Подтверждаю аксессуар…", true);
  const result = await state.client.rpc("admin_review_shop_purchase", {
    p_purchase_id: Number(purchase.purchase_id),
    p_status: "approved",
    p_accessory_placement: state.customPlacement
  });
  if (result.error) {
    console.error("Не удалось подтвердить личный аксессуар:", result.error);
    setMessage(elements.customPlacementMessage, "Не удалось подтвердить аксессуар: " + result.error.message);
    return;
  }
  closeCustomPlacementEditor();
  setMessage(elements.purchaseMessage, "Свой аксессуар подтверждён и появился у ученика в инвентаре.", true);
  await loadPurchases();
  await loadShopItems();
}

function bytesToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length)));
  }
  return btoa(binary);
}

async function buildStudentBackup() {
  const result = await state.client.rpc("admin_export_student_backup");
  if (result.error) throw new Error(result.error.message);
  let backup = Array.isArray(result.data) ? result.data[0] : result.data;
  if (typeof backup === "string") backup = JSON.parse(backup);
  if (!backup || typeof backup !== "object") throw new Error("База вернула пустой снимок.");

  const fileList = Array.isArray(backup.storage_files) ? backup.storage_files : [];
  const assets = [];
  for (let index = 0; index < fileList.length; index += 1) {
    const file = fileList[index];
    setMessage(elements.backupMessage, "Добавляю изображения: " + (index + 1) + " из " + fileList.length + "…", true);
    const download = await state.client.storage.from(file.bucket).download(file.path);
    if (download.error || !download.data) {
      throw new Error("Не удалось включить файл " + file.path + ": " + (download.error?.message || "файл не найден"));
    }
    assets.push({
      bucket: file.bucket,
      path: file.path,
      content_type: download.data.type || "application/octet-stream",
      size_bytes: download.data.size,
      base64: bytesToBase64(await download.data.arrayBuffer())
    });
  }

  backup.assets = assets;
  backup.backup_completed_at = new Date().toISOString();
  return backup;
}

async function createStudentBackup() {
  if (!state.isAdmin) return;
  const button = elements.createStudentBackup;
  button.disabled = true;
  setMessage(elements.backupMessage, "Собираю копию данных и изображений…", true);
  try {
    const backup = await buildStudentBackup();
    const content = JSON.stringify(backup, null, 2);
    const blob = new Blob([content], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const link = document.createElement("a");
    link.href = url;
    link.download = "les-otkrytiy-student-backup-" + timestamp + ".json";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    const studentCount = Array.isArray(backup.students) ? backup.students.length : 0;
    setMessage(elements.backupMessage, "Резервная копия скачана: " + studentCount + " учеников, " + backup.assets.length + " изображений.", true);
  } catch (error) {
    console.error("Не удалось создать резервную копию учеников:", error);
    setMessage(elements.backupMessage, "Не удалось создать копию: " + (error.message || "неизвестная ошибка") + " Отправьте это сообщение преподавателю.");
  } finally {
    button.disabled = false;
  }
}

function renderModuleTransitionPreview(preview) {
  state.moduleTransition = preview && preview.available ? preview : null;
  elements.moduleTransitionPreview.hidden = !state.moduleTransition;
  elements.moduleTransitionConfirmation.value = "";
  elements.applyModuleTransition.disabled = true;
  if (!state.moduleTransition) return;
  const phrase = "МОДУЛЬ " + preview.target_module;
  elements.moduleTransitionSummary.textContent =
    "Переход к модулю " + preview.target_module + ". Участников: " + preview.student_count +
    ". С ненулевым опытом: " + preview.nonzero_count + ". Исключено тестовых героев: " + preview.excluded_count +
    ". Для подтверждения введите «" + phrase + "».";
  elements.moduleTransitionConfirmation.placeholder = phrase;
  elements.moduleTransitionStudents.replaceChildren();
  (preview.students || []).forEach(function (student) {
    const item = document.createElement("li");
    item.textContent = student.display_name + " · " + student.score + " опыта";
    elements.moduleTransitionStudents.append(item);
  });
}

async function previewModuleTransition() {
  if (!state.isAdmin) return;
  const target = Number(elements.targetModule.value);
  renderModuleTransitionPreview(null);
  elements.previewModuleTransition.disabled = true;
  elements.targetModule.disabled = true;
  setMessage(elements.moduleTransitionMessage, "Проверяю состояние базы…", true);
  try {
    const result = await state.client.rpc("admin_preview_module_transition", { p_target_module: target });
    if (result.error) throw new Error(result.error.message);
    const preview = result.data;
    if (!preview || !preview.available) {
      setMessage(elements.moduleTransitionMessage, preview?.reason || "Переход недоступен.");
      return;
    }
    renderModuleTransitionPreview(preview);
    setMessage(elements.moduleTransitionMessage, "Предварительный просмотр готов. Данные не изменены.", true);
  } catch (error) {
    setMessage(elements.moduleTransitionMessage, "Не удалось проверить переход: " + error.message);
  } finally {
    elements.previewModuleTransition.disabled = false;
    elements.targetModule.disabled = false;
  }
}

async function applyModuleTransition() {
  const preview = state.moduleTransition;
  if (!state.isAdmin || !preview) return;
  const phrase = "МОДУЛЬ " + preview.target_module;
  if (elements.moduleTransitionConfirmation.value.trim() !== phrase) return;
  elements.applyModuleTransition.disabled = true;
  elements.previewModuleTransition.disabled = true;
  elements.targetModule.disabled = true;
  elements.moduleTransitionConfirmation.disabled = true;
  setMessage(elements.moduleTransitionMessage, "Выполняю переход. Не закрывайте страницу…", true);
  try {
    const result = await state.client.rpc("admin_apply_module_transition", {
      p_target_module: preview.target_module,
      p_fingerprint: preview.fingerprint,
      p_confirmation: phrase
    });
    if (result.error) throw new Error(result.error.message);
    renderModuleTransitionPreview(null);
    setMessage(elements.moduleTransitionMessage, "Модуль " + preview.target_module + " начат. Сброшен только текущий опыт.", true);
    await loadStudents();
  } catch (error) {
    renderModuleTransitionPreview(null);
    setMessage(elements.moduleTransitionMessage, "Ответ о переходе не получен или переход отклонён. Проверьте этот же модуль повторным просмотром. " + error.message);
  } finally {
    elements.previewModuleTransition.disabled = false;
    elements.targetModule.disabled = false;
    elements.moduleTransitionConfirmation.disabled = false;
  }
}

async function checkAdmin() {
  const session = await state.client.auth.getSession();
  if (!session.data.session) {
    showLogin("Сначала войдите через личный кабинет.");
    return false;
  }
  const result = await state.client.rpc("admin_me");
  if (result.error || result.data !== true) {
    // Ученик мог случайно открыть прямую ссылку. Не завершаем его сессию:
    // это позволит спокойно вернуться в свой личный кабинет.
    showLogin("У этого аккаунта нет доступа к панели учителя.");
    return false;
  }
  state.isAdmin = true;
  elements.loginView.hidden = true;
  elements.adminView.hidden = false;
  elements.signOut.hidden = false;
  await loadStudents();
  await Promise.all([loadAccountActivity(), loadShopItems(), loadPurchases(), loadFeatureRollouts()]);
  return true;
}

async function createStudent(event) {
  event.preventDefault();
  setMessage(elements.studentMessage, "");
  const result = await state.client.rpc("admin_create_student", {
    p_display_name: elements.studentName.value.trim(),
    p_avatar_id: elements.studentAvatar.value,
    p_color: elements.studentColor.value
  });
  if (result.error) {
    setMessage(elements.studentMessage, "Не удалось добавить героя: " + result.error.message);
    return;
  }
  elements.studentForm.reset();
  setMessage(elements.studentMessage, "Герой поселился в лесу.", true);
  await loadStudents();
}

async function awardStudentPoints(row) {
  const input = row.querySelector("[data-award-amount]");
  const amount = Number(input.value);
  if (!Number.isInteger(amount) || amount < 1 || amount > 10000) {
    setMessage(elements.walletMessage, "Введите целое число баллов от 1 до 10 000.");
    return;
  }
  const button = row.querySelector("[data-award-points]");
  button.disabled = true;
  try {
    const result = await state.client.rpc("admin_award_student_points", {
      p_student_id: row.dataset.studentId,
      p_amount: amount
    });
    if (result.error) throw new Error(result.error.message);
    await loadStudents();
    setMessage(elements.walletMessage, "Баллы начислены. Опыт и листья обновлены.", true);
  } catch (error) {
    setMessage(elements.walletMessage, "Не удалось подтвердить начисление: " + error.message + ". Обновите список перед повтором.");
  } finally {
    button.disabled = false;
  }
}

async function changeScore(studentId, delta) {
  const result = await state.client.rpc("admin_change_score", {
    p_student_id: studentId,
    p_delta: delta,
    p_note: ""
  });
  if (result.error) window.alert("Не удалось изменить баллы: " + result.error.message);
  else await loadStudents();
}

async function saveStudent(row) {
  const studentId = row.dataset.studentId;
  const name = row.querySelector("[data-name]").value.trim();
  const avatarId = row.querySelector("[data-avatar]").value;
  const color = row.querySelector("[data-color]").value;
  const score = Number(row.querySelector("[data-score-value]").value);
  if (!Number.isInteger(score) || score < 0 || score > 10000) {
    window.alert("Баллы: целое число от 0 до 10 000.");
    return;
  }
  const update = await state.client.rpc("admin_update_student", {
    p_student_id: studentId,
    p_display_name: name,
    p_avatar_id: avatarId,
    p_color: color
  });
  if (update.error) {
    window.alert("Не удалось сохранить героя: " + update.error.message);
    return;
  }
  if (score !== Number(row.dataset.currentScore)) {
    const scoreResult = await state.client.rpc("admin_set_score", {
      p_student_id: studentId,
      p_score: score,
      p_note: ""
    });
    if (scoreResult.error) {
      window.alert("Внешний вид сохранён, но баллы не изменились: " + scoreResult.error.message);
      return;
    }
  }
  await loadStudents();
}

async function deleteStudent(row) {
  const name = row.querySelector("[data-name]").value.trim() || "этого героя";
  if (!window.confirm("Удалить «" + name + "»? История начислений этого героя тоже будет удалена.")) return;
  const result = await state.client.rpc("admin_remove_student", {
    p_student_id: row.dataset.studentId
  });
  if (result.error) window.alert("Не удалось удалить героя: " + result.error.message);
  else await loadStudents();
}

async function connect() {
  const url = String(config.supabaseUrl || "").trim();
  const key = String(config.supabasePublishableKey || config.supabaseAnonKey || "").trim();
  if (!url || !key) {
    showLogin("Сначала заполните app.config.js.");
    return;
  }
  try {
    const module = await import("https://esm.sh/@supabase/supabase-js@2");
    // У каждого браузера хранится собственная сессия в его localStorage.
    // Поэтому вход в Edge не влияет на вход в Chrome и наоборот.
    state.client = module.createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        storageKey: "les-otkrytiy-teacher-session"
      }
    });
    state.backendReady = true;
    await checkAdmin();
    state.client
      .channel("class-world-admin")
      .on("postgres_changes", { event: "*", schema: "public", table: "students" }, function () {
        if (state.isAdmin) loadStudents();
      })
      .subscribe();
  } catch (error) {
    console.error(error);
    showLogin("Не удалось подключиться к базе. Проверьте настройки.");
  }
}

function wireEvents() {
  elements.tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setActiveTab(tab.dataset.adminTab);
    });
  });
  elements.studentForm.addEventListener("submit", createStudent);
  elements.studentSearch.addEventListener("input", function () {
    state.search = elements.studentSearch.value;
    renderRoster();
  });
  elements.refreshAccountActivity.addEventListener("click", loadAccountActivity);
  elements.betaFeatureList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-save-beta]");
    const card = event.target.closest("[data-feature-key]");
    if (button && card && !button.disabled) saveFeatureRollout(card);
  });
  elements.signOut.addEventListener("click", async function () {
    // Кнопка «Выйти» действует только в текущем браузере.
    await state.client.auth.signOut({ scope: "local" });
    showLogin("Вы вышли из панели.");
  });
  elements.adminRoster.addEventListener("click", function (event) {
    const row = event.target.closest(".admin-person");
    if (!row) return;
    if (event.target.closest("[data-award-points]")) {
      awardStudentPoints(row);
      return;
    }
    const change = event.target.closest("[data-change]");
    if (change) {
      changeScore(row.dataset.studentId, Number(change.dataset.change));
      return;
    }
    if (event.target.closest("[data-save]")) {
      saveStudent(row);
      return;
    }
    if (event.target.closest("[data-delete]")) deleteStudent(row);
  });
  elements.adminRoster.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && event.target.matches("[data-award-amount]")) {
      event.preventDefault();
      awardStudentPoints(event.target.closest(".admin-person"));
      return;
    }
    if (event.key === "Enter" && event.target.matches("[data-score-value]")) {
      event.preventDefault();
      saveStudent(event.target.closest(".admin-person"));
    }
  });
  elements.showClosedPurchases.addEventListener("change", loadPurchases);
  elements.refreshPurchases.addEventListener("click", loadPurchases);
  elements.createStudentBackup.addEventListener("click", createStudentBackup);
  elements.previewModuleTransition.addEventListener("click", previewModuleTransition);
  elements.targetModule.addEventListener("change", function () {
    renderModuleTransitionPreview(null);
    setMessage(elements.moduleTransitionMessage, "");
  });
  elements.moduleTransitionConfirmation.addEventListener("input", function () {
    const preview = state.moduleTransition;
    elements.applyModuleTransition.disabled = !preview ||
      elements.moduleTransitionConfirmation.value.trim() !== "МОДУЛЬ " + preview.target_module;
  });
  elements.applyModuleTransition.addEventListener("click", applyModuleTransition);
  elements.purchaseList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-review-purchase]");
    const row = event.target.closest("[data-purchase-id]");
    if (button && row) reviewPurchase(row.dataset.purchaseId, button.dataset.reviewPurchase);
  });
  elements.shopCategory.addEventListener("change", syncShopFormCategory);
  elements.shopIconOptions.addEventListener("click", function (event) {
    const button = event.target.closest("[data-shop-icon]");
    if (!button) return;
    elements.shopIcon.value = button.dataset.shopIcon;
    renderShopIconPicker();
  });
  elements.shopImageFile.addEventListener("change", function () { handleShopImageFileChange("accessory"); });
  elements.shopRoomImageFile.addEventListener("change", function () { handleShopImageFileChange("room"); });
  elements.shopItemForm.addEventListener("submit", saveShopItem);
  elements.resetShopItem.addEventListener("click", resetShopEditor);
  elements.refreshShop.addEventListener("click", loadShopItems);
  elements.shopAdminList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-edit-shop-item]");
    const row = event.target.closest("[data-shop-item-id]");
    if (!button || !row) return;
    editShopItem(state.shopItems.find(function (item) { return item.id === row.dataset.shopItemId; }));
  });
  elements.placementScale.addEventListener("input", function () {
    if (!state.customPlacement) return;
    state.customPlacement = normalizeAccessoryPlacement({ ...state.customPlacement, scale: elements.placementScale.value });
    renderCustomPlacementEditor();
  });
  elements.placementCropScale.addEventListener("input", function () {
    if (!state.customPlacement) return;
    state.customPlacement = normalizeAccessoryPlacement({ ...state.customPlacement, crop_scale: elements.placementCropScale.value });
    renderCustomPlacementEditor();
  });
  elements.customPlacementStage.addEventListener("pointerdown", startPlacementDrag);
  elements.customPlacementStage.addEventListener("pointermove", movePlacementDrag);
  elements.customPlacementStage.addEventListener("pointerup", endPlacementDrag);
  elements.customPlacementStage.addEventListener("pointercancel", endPlacementDrag);
  elements.customPlacementForm.addEventListener("submit", confirmCustomPlacement);
  elements.closeCustomPlacement.addEventListener("click", closeCustomPlacementEditor);
  elements.cancelCustomPlacement.addEventListener("click", closeCustomPlacementEditor);
  elements.resetCustomPlacement.addEventListener("click", function () {
    state.customPlacement = normalizeAccessoryPlacement({});
    renderCustomPlacementEditor();
  });
  elements.customPlacementDialog.addEventListener("close", function () {
    if (state.customPlacementPurchase) closeCustomPlacementEditor();
  });
}

function start() {
  document.title = "Панель учителя · " + (config.classTitle || "Лес открытий");
  elements.classTitle.textContent = config.classTitle || "Лес открытий";
  elements.studentAvatar.innerHTML = selectOptions(AVATARS, AVATARS[0].id);
  elements.studentColor.innerHTML = selectOptions(COLORS, COLORS[0].id);
  resetShopEditor();
  wireEvents();
  connect();
}

start();

