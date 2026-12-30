import { ROOM_UPGRADE_ITEMS, ROOM_UPGRADE_PRICES, roomUpgradeArt } from "./room-upgrades.js?v=1";
import "./hero-levels.js?v=1";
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

const LEVELS = HeroLevels.levels;

const SHOP_CATEGORIES = [
  { id: "pet_accessory", itemCategories: ["pet_accessory"], title: "Аксессуары героя", tabTitle: "Персонаж", subtitle: "Украшения и будущие предметы для питомца", icon: "✿", fallback: "🎀" },
  { id: "teacher_bonus", itemCategories: ["teacher_bonus"], title: "Бонусы от преподавателя", tabTitle: "Помощь", subtitle: "Дополнительные возможности сверх обычной помощи", icon: "✦", fallback: "💡" },
  {
    id: "home",
    itemCategories: ["home_decoration", "kitchen"],
    title: "Оформление комнаты",
    tabTitle: "Оформление",
    subtitle: "Уютные вещи и кухонные предметы для комнаты героя",
    icon: "⌂",
    fallback: "🏡",
    groups: [
      { id: "home_decoration", title: "Украшения", subtitle: "Детали, которые делают комнату уютнее", icon: "✿" },
      { id: "kitchen", title: "Кухня", subtitle: "Столы, стулья и холодильники разного уровня", icon: "🍳" }
    ]
  },
  { id: "room_upgrades", title: "Улучшения комнаты", tabTitle: "Апгрейды", subtitle: "Прокачивай основные предметы по очереди", icon: "⬆", fallback: "⬆" },
  { id: "entertainment", itemCategories: ["entertainment"], title: "Развлечения", tabTitle: "Развлечения", subtitle: "Вещи, с которыми герой сможет отдыхать и играть", icon: "★", fallback: "🧸" }
];

const SHOP_ITEM_CATEGORY_LABELS = {
  pet_accessory: "Аксессуары героя",
  teacher_bonus: "Бонусы от преподавателя",
  home_decoration: "Украшения дома",
  kitchen: "Кухня",
  entertainment: "Развлечения"
};

const SHOP_ITEM_FALLBACKS = {
  "коврик из мха": "🌿",
  "лампа-светлячок": "💡",
  "полка достижений": "🏆",
  "кухонная тумба": "🗄️",
  "табуретка": "🪑",
  "мини-холодильник": "🧊",
  "деревянный обеденный стол": "🍽️",
  "кресло": "🪑",
  "ретро-холодильник": "🧃",
  "поп-ит": "🫧",
  "сквиш": "🧸",
  "спиннер": "🌀",
  "книги приключений": "📚",
  "игровая консоль ps5": "🎮",
  "телевизор": "📺",
  "стеллаж напольный": "📚",
  "полка настенная": "🪵"
};

const ATTACHMENT_SLOT_LABELS = {
  head: "на голове",
  face: "на лице",
  neck: "на шее",
  body: "на теле",
  back: "за спиной",
  paw: "в лапах",
  home: "в доме"
};

const ACCESSORY_SLOTS = ["head", "face", "neck", "body", "back", "paw"];
// Short logins are only a convenient interface for pupils who do not have an
// e-mail address. Supabase still receives a valid internal e-mail identifier;
// the service key used to create such users never appears in this website.
const INTERNAL_LOGIN_DOMAIN = "students.les-otkrytiy.invalid";
const SHORT_LOGIN_PATTERN = /^[a-z0-9_]{3,32}$/;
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
    offset_x: clamp(placement.offset_x, -50, 50, 0),
    offset_y: clamp(placement.offset_y, -60, 60, 0),
    scale: clamp(placement.scale, 0.35, 2.2, 1),
    crop_x: clamp(placement.crop_x, -90, 90, 0),
    crop_y: clamp(placement.crop_y, -90, 90, 0),
    crop_scale: clamp(placement.crop_scale, 1, 3, 1)
  };
}

const config = window.CLASS_WORLD_CONFIG || {};
const elements = {
  classTitle: document.querySelector("#classTitle"),
  authView: document.querySelector("#authView"),
  cabinetView: document.querySelector("#cabinetView"),
  loginForm: document.querySelector("#loginForm"),
  loginEmail: document.querySelector("#loginEmail"),
  loginPassword: document.querySelector("#loginPassword"),
  loginMessage: document.querySelector("#loginMessage"),
  passwordView: document.querySelector("#passwordView"),
  passwordForm: document.querySelector("#passwordForm"),
  newPassword: document.querySelector("#newPassword"),
  repeatPassword: document.querySelector("#repeatPassword"),
  passwordLead: document.querySelector("#passwordLead"),
  passwordMessage: document.querySelector("#passwordMessage"),
  teacherPanelLink: document.querySelector("#teacherPanelLink"),
  changePassword: document.querySelector("#changePassword"),
  signOut: document.querySelector("#signOut"),
  studentName: document.querySelector("#studentName"),
  characterPreview: document.querySelector("#characterPreview"),
  roomStage: document.querySelector("#roomStage"),
  roomCharacterPreview: document.querySelector("#roomCharacterPreview"),
  roomOwnedCount: document.querySelector("#roomOwnedCount"),
  roomDecorations: document.querySelector("#roomDecorations"),
  roomPrevious: document.querySelector("#roomPrevious"),
  roomNext: document.querySelector("#roomNext"),
  roomName: document.querySelector("#roomName"),
  roomIndex: document.querySelector("#roomIndex"),
  roomStarterItems: document.querySelector("#roomStarterItems"),
  roomEditButton: document.querySelector("#roomEditButton"),
  roomEditHint: document.querySelector("#roomEditHint"),
  roomInventory: document.querySelector("#roomInventory"),
  roomItemEditor: document.querySelector("#roomItemEditor"),
  roomItemEditorTitle: document.querySelector("#roomItemEditorTitle"),
  roomItemRemove: document.querySelector("#roomItemRemove"),
  roomItemColor: document.querySelector("#roomItemColor"),
  roomItemColorLabel: document.querySelector("#roomItemColorLabel"),
  roomItemSurface: document.querySelector("#roomItemSurface"),
  roomItemSurfaceLabel: document.querySelector("#roomItemSurfaceLabel"),
  roomItemScale: document.querySelector("#roomItemScale"),
  roomItemScaleValue: document.querySelector("#roomItemScaleValue"),
  roomItemRotation: document.querySelector("#roomItemRotation"),
  roomItemRotationValue: document.querySelector("#roomItemRotationValue"),
  roomItemRotationNumber: document.querySelector("#roomItemRotationNumber"),
  roomLayoutMessage: document.querySelector("#roomLayoutMessage"),
  characterLevel: document.querySelector("#characterLevel"),
  avatarChoices: document.querySelector("#avatarChoices"),
  colorChoices: document.querySelector("#colorChoices"),
  crownPosition: document.querySelector("#crownPosition"),
  crownScale: document.querySelector("#crownScale"),
  crownScaleValue: document.querySelector("#crownScaleValue"),
  characterForm: document.querySelector("#characterForm"),
  characterMessage: document.querySelector("#characterMessage"),
  accessoryEditor: document.querySelector("#accessoryEditor"),
  accessoryMessage: document.querySelector("#accessoryMessage"),
  studentScore: document.querySelector("#studentScore"),
  progressText: document.querySelector("#progressText"),
  progressPercent: document.querySelector("#progressPercent"),
  progressBar: document.querySelector("#progressBar"),
  nextLevelText: document.querySelector("#nextLevelText"),
  walletBalance: document.querySelector("#walletBalance"),
  shopList: document.querySelector("#shopList"),
  shopTabs: document.querySelector("#shopTabs"),
  shopMessage: document.querySelector("#shopMessage"),
  customAccessoryDialog: document.querySelector("#customAccessoryDialog"),
  customAccessoryForm: document.querySelector("#customAccessoryForm"),
  customAccessoryTitle: document.querySelector("#customAccessoryTitle"),
  customAccessorySlot: document.querySelector("#customAccessorySlot"),
  customAccessoryFile: document.querySelector("#customAccessoryFile"),
  customAccessoryPreview: document.querySelector("#customAccessoryPreview"),
  customAccessoryPreviewImage: document.querySelector("#customAccessoryPreviewImage"),
  customAccessoryMessage: document.querySelector("#customAccessoryMessage"),
  closeCustomAccessory: document.querySelector("#closeCustomAccessory"),
  cancelCustomAccessory: document.querySelector("#cancelCustomAccessory"),
  submitCustomAccessory: document.querySelector("#submitCustomAccessory")
};

const state = {
  client: null,
  student: null,
  session: null,
  selectedAvatar: "fox",
  selectedColor: "amber",
  selectedCrownPosition: "head",
  selectedCrownScale: 0.65,
  appearanceDirty: false,
  needsPasswordSetup: false,
  shopItems: [],
  activeShopCategory: "pet_accessory",
  accessoryItems: [],
  equippedAccessories: {},
  equippingSlot: "",
  customAccessoryItem: null,
  customAccessoryPreviewUrl: "",
  featureFlags: [],
  isAdmin: false,
  roomLayout: {},
  roomUpgrades: { bed: 1, computer: 1, chair: 1 },
  roomUpgradeBusy: false,
  roomUpgradesReady: false,
  roomInventoryItems: [],
  activeRoomId: "main",
  roomTransitioning: false,
  roomEditing: false,
  roomSelectedId: "",
  roomDrag: null,
  roomSaving: false,
  roomHero: {
    behavior: "idle",
    target: { x: 49, y: 11 },
    timer: null,
    moodTimer: null,
    moodClearTimer: null,
    mood: "",
    running: false
  }
};

// This flag only lets the teacher's testing account open the pupil cabinet.
// Released interface features must never depend on it.
const INTERNAL_FEATURE_FLAGS = new Set(["cabinet_beta"]);
const ROOM_DEFAULT_LAYOUT = Object.freeze({
  window: { x: 14, y: 62 },
  wall_art: { x: 82, y: 73 },
  achievement_shelf: { x: 64, y: 61 },
  bed: { x: 16, y: 19 },
  computer: { x: 82, y: 22 },
  chair: { x: 67, y: 10 },
  firefly_lamp: { x: 25, y: 23 }
});
const ROOMS = Object.freeze([
  { id: "quiet", title: "Тихая комната", subtitle: "Место для отдыха и вдохновения" },
  { id: "main", title: "Основная комната", subtitle: "Первый дом героя" },
  { id: "ideas", title: "Комната идей", subtitle: "Пока свободна для будущих находок" }
]);
const ROOM_CORE_ITEM_IDS = new Set(Object.keys(ROOM_DEFAULT_LAYOUT));
const ROOM_ITEM_LABELS = Object.freeze({
  window: "Окно",
  wall_art: "Картина с тегами",
  achievement_shelf: "Полка достижений",
  bed: "Матрас",
  computer: "Старый компьютер",
  chair: "Табуретка",
  firefly_lamp: "Лампа-светлячок"
});
const ROOM_SURFACES = Object.freeze({
  window: "wall",
  wall_art: "wall",
  achievement_shelf: "wall",
  bed: "floor",
  computer: "floor",
  chair: "floor",
  firefly_lamp: "floor"
});
const ROOM_LAYOUT_BOUNDS = Object.freeze({
  wall: { xMin: 8, xMax: 92, yMin: 37, yMax: 88 },
  floor: { xMin: 8, xMax: 92, yMin: 6, yMax: 48 }
});
const ROOM_DECORATION_CONFIG = Object.freeze({
  "firefly-lamp": { itemId: "firefly_lamp", surface: "floor" },
  "achievement-shelf": { itemId: "achievement_shelf", surface: "wall" }
});
const ROOM_HERO_BEHAVIORS = Object.freeze([
  { id: "working", label: "работает за компьютером", duration: [7600, 10400], weight: 3, itemId: "computer" },
  { id: "walking", label: "гуляет по комнате", duration: [4800, 6800], weight: 3 },
  { id: "jumping", label: "радостно прыгает", duration: [3600, 5200], weight: 2 },
  { id: "stretching", label: "делает разминку", duration: [4800, 6500], weight: 2 },
  { id: "looking", label: "задумчиво смотрит вокруг", duration: [5000, 7000], weight: 2 },
  { id: "window", label: "смотрит в окно", duration: [6200, 8600], weight: 2, itemId: "window" },
  { id: "rug", label: "отдыхает на коврике", duration: [5600, 7900], weight: 1, itemId: "moss-rug" },
  { id: "sleeping", label: "отдыхает на матрасе", duration: [7000, 9800], weight: 1, itemId: "bed" }
]);
const ROOM_HERO_MOODS = Object.freeze(["🙂", "🤩", "🤔", "😌", "💪", "💡"]);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getAccessoryImageUrl(accessory) {
  const source = accessory && typeof accessory === "object" ? String(accessory.image_url || "").trim() : "";
  if (!source || /^javascript:/i.test(source) || /^data:/i.test(source)) return "";
  if (source.startsWith("storage:")) {
    const storagePath = source.slice("storage:".length).replace(/^\/+/, "");
    const parts = storagePath.split("/").filter(Boolean);
    const bucket = parts.shift();
    if (!bucket || !parts.length || !config.supabaseUrl) return "";
    return String(config.supabaseUrl).replace(/\/$/, "") + "/storage/v1/object/public/" + encodeURIComponent(bucket) + "/" + parts.map(encodeURIComponent).join("/");
  }
  return source;
}

function getRoomDecorationImageUrl(item) {
  if (!item || typeof item !== "object") return "";
  const source = Object.prototype.hasOwnProperty.call(item, "room_image_url") ? item.room_image_url : item.image_url;
  return getAccessoryImageUrl({ image_url: source || "" });
}

function equippedAccessorySvg(student) {
  const accessories = student && student.equipped_accessories && typeof student.equipped_accessories === "object"
    ? student.equipped_accessories
    : {};
  return ACCESSORY_SLOTS.map(function (slot) {
    const accessory = accessories[slot];
    const imageUrl = getAccessoryImageUrl(accessory);
    if (!imageUrl) return "";
    const position = getAccessoryPosition(slot, student.avatar_id);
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
    const clipId = "accessory-" + String(student.id || "preview").replace(/[^a-z0-9_-]/gi, "") + "-" + slot + "-" + String(accessory.item_id || "item").replace(/[^a-z0-9_-]/gi, "");
    return '<defs><clipPath id="' + clipId + '"><rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '" rx="2" /></clipPath></defs>' +
      '<image href="' + escapeHtml(imageUrl) + '" x="' + imageX + '" y="' + imageY + '" width="' + imageWidth + '" height="' + imageHeight + '" preserveAspectRatio="none" clip-path="url(#' + clipId + ')" aria-hidden="true" />';
  }).join("");
}

function scoreWord(score) {
  const mod10 = score % 10;
  const mod100 = score % 100;
  if (mod10 === 1 && mod100 !== 11) return "балл";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "балла";
  return "баллов";
}

function getLevel(score) {
  return LEVELS.find(function (level) { return score >= level.min && score <= level.max; }) || LEVELS[0];
}

function normalizeCrownScale(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? Math.max(0.45, Math.min(0.85, numeric)) : 0.65;
}

function normalizeCrownPosition(value) {
  return ["head", "side", "hidden"].includes(value) ? value : "head";
}

function crownSvg(levelTitle, crownScale, crownPosition) {
  if (levelTitle === "Легенда") {
    const position = normalizeCrownPosition(crownPosition);
    if (position === "hidden") return "";
    const scale = normalizeCrownScale(crownScale);
    const anchor = position === "side" ? "translate(72 44) scale(" + (scale * 0.82) + ") translate(-45 -31)" : "translate(45 23) scale(" + scale + ") translate(-45 -31)";
    return '<g transform="' + anchor + '"><path d="M28 24 l7 7 10-13 10 13 7-7 3 17H25z" fill="#ffd15b" stroke="#a66a23" stroke-width="2"/></g>';
  }
  if (levelTitle === "Знаток") return '<path d="M31 25 Q45 14 59 25" fill="none" stroke="#fff2a7" stroke-width="4" stroke-linecap="round"/>';
  if (levelTitle === "Мастер") return '<path d="M31 25 Q45 14 59 25" fill="none" stroke="#ffe16c" stroke-width="4" stroke-linecap="round"/>';
  return "";
}

function animalSvg(student) {
  return HeroLevels.decorate(rawAnimalSvg(student), Number(student.score));
}

function rawAnimalSvg(student) {
  const color = COLORS.find(function (item) { return item.id === student.color; }) || COLORS[0];
  const level = getLevel(Number(student.score));
  const body = color.primary;
  const accent = color.accent;
  const dark = color.dark;
  const face = HeroLevels.face(level.mood);
  const crown = crownSvg(level.title, student.crown_scale, student.crown_position);
  const accessories = equippedAccessorySvg(student);
  const open = '<svg viewBox="0 0 90 100" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';

  if (student.avatar_id === "owl") {
    return open + '<ellipse cx="45" cy="61" rx="29" ry="33" fill="' + body + '"/><path d="M21 37 l8-22 13 14 3-14 14-1 9 23" fill="' + dark + '"/><circle cx="34" cy="43" r="13" fill="' + accent + '"/><circle cx="56" cy="43" r="13" fill="' + accent + '"/>' + HeroLevels.eyes(level.mood, 34, 56, 43, "#17332b", 4.5) + '<path d="M40 50 l5 8 5-8z" fill="#f4b554"/><path d="M22 62 Q10 76 24 80 M68 62 Q80 76 66 80" stroke="' + dark + '" stroke-width="7" fill="none" stroke-linecap="round"/>' + crown + accessories + '</svg>';
  }
  if (student.avatar_id === "capybara") {
    return open + '<ellipse cx="45" cy="65" rx="33" ry="25" fill="' + body + '"/><circle cx="31" cy="43" r="7" fill="' + dark + '"/><circle cx="59" cy="43" r="7" fill="' + dark + '"/><ellipse cx="45" cy="48" rx="25" ry="23" fill="' + body + '"/><ellipse cx="45" cy="54" rx="13" ry="9" fill="' + accent + '"/>' + face + '<path d="M24 80 v7 M65 80 v7" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/>' + crown + accessories + '</svg>';
  }
  if (student.avatar_id === "cat") {
    return open + '<path d="M19 46 l2-31 19 14 11-14 18 28v36H20z" fill="' + body + '"/><path d="M24 23 l3 15 9-8 M62 23 l-3 15-9-8" fill="' + accent + '"/><ellipse cx="45" cy="55" rx="24" ry="20" fill="' + body + '"/>' + face + '<path d="M22 54 h14 M54 54 h14 M21 60 h14 M55 60 h14" stroke="' + dark + '" stroke-width="2.3" stroke-linecap="round"/><path d="M28 75 Q17 86 8 80" stroke="' + body + '" stroke-width="10" fill="none" stroke-linecap="round"/>' + crown + accessories + '</svg>';
  }
  if (student.avatar_id === "panda") {
    return open + '<circle cx="26" cy="31" r="12" fill="#273d39"/><circle cx="64" cy="31" r="12" fill="#273d39"/><ellipse cx="45" cy="61" rx="31" ry="32" fill="' + body + '"/><ellipse cx="45" cy="48" rx="25" ry="24" fill="#fffdf2"/><ellipse cx="32" cy="42" rx="9" ry="11" fill="#273d39"/><ellipse cx="58" cy="42" rx="9" ry="11" fill="#273d39"/>' + HeroLevels.eyes(level.mood, 34, 56, 43, "#fff", 2.5) + '<ellipse cx="45" cy="52" rx="5" ry="3" fill="#273d39"/><path d="M38 58 Q45 64 52 58" stroke="#273d39" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 65 Q8 72 17 82 M72 65 Q82 72 73 82" stroke="#273d39" stroke-width="10" fill="none" stroke-linecap="round"/>' + crown + accessories + '</svg>';
  }
  return open + '<path d="M24 46 l5-31 16 16 16-16 5 31v33H24z" fill="' + body + '"/><path d="M31 25 l3 15 9-8 M59 25 l-3 15-9-8" fill="' + accent + '"/><ellipse cx="45" cy="57" rx="24" ry="22" fill="' + body + '"/>' + face + '<ellipse cx="45" cy="51" rx="4" ry="3" fill="' + dark + '"/><path d="M25 64 Q8 70 10 88 Q22 91 28 78" fill="' + accent + '" stroke="' + dark + '" stroke-width="3"/><path d="M29 79 v8 M61 79 v8" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/>' + crown + accessories + '</svg>';
}

function setMessage(element, message, success) {
  element.textContent = message || "";
  element.classList.toggle("is-success", Boolean(message && success));
}

function showAuth(message) {
  stopRoomHeroBehavior();
  state.student = null;
  state.roomInventoryItems = [];
  state.activeRoomId = "main";
  state.featureFlags = [];
  state.isAdmin = false;
  elements.authView.hidden = false;
  elements.passwordView.hidden = true;
  elements.cabinetView.hidden = true;
  elements.changePassword.hidden = true;
  elements.signOut.hidden = true;
  elements.teacherPanelLink.hidden = true;
  setMessage(elements.loginMessage, message || "", false);
}

function showPasswordSetup(isInvitation) {
  elements.authView.hidden = true;
  elements.cabinetView.hidden = true;
  elements.passwordView.hidden = false;
  elements.signOut.hidden = false;
  elements.changePassword.hidden = true;
  elements.passwordLead.textContent = isInvitation
    ? "Приглашение подтверждено. Придумай пароль, чтобы потом входить в свой кабинет."
    : "Установи новый пароль для своего личного кабинета.";
  setMessage(elements.passwordMessage, "");
  elements.newPassword.focus();
}

function resolveLoginIdentifier(value) {
  const login = String(value || "").trim().toLowerCase();
  if (!login) return { error: "Укажите e-mail или логин." };
  if (login.includes("@")) return { email: login };
  if (!SHORT_LOGIN_PATTERN.test(login)) {
    return { error: "Логин должен состоять из латинских букв, цифр и знака _." };
  }
  return { email: login + "@" + INTERNAL_LOGIN_DOMAIN };
}

function accountIdentityLabel(user) {
  const shortLogin = user && user.user_metadata && String(user.user_metadata.login || "").trim();
  return shortLogin || (user && user.email) || "";
}

function authLinkType() {
  const search = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return search.get("type") || hash.get("type") || "";
}

function isAuthCallback() {
  const search = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return Boolean(search.get("code") || hash.get("access_token") || hash.get("refresh_token"));
}

function renderChoices() {
  elements.avatarChoices.innerHTML = AVATARS.map(function (avatar) {
    const selected = avatar.id === state.selectedAvatar ? " is-selected" : "";
    return '<button class="choice' + selected + '" type="button" data-avatar="' + avatar.id + '" aria-pressed="' + (avatar.id === state.selectedAvatar) + '">' + avatar.label + '</button>';
  }).join("");
  elements.colorChoices.innerHTML = COLORS.map(function (color) {
    const selected = color.id === state.selectedColor ? " is-selected" : "";
    return '<button class="choice choice--color' + selected + '" type="button" data-color="' + color.id + '" style="--choice-color:' + color.primary + '" aria-label="' + color.label + '" title="' + color.label + '" aria-pressed="' + (color.id === state.selectedColor) + '"></button>';
  }).join("");
}

function renderStudent() {
  const student = state.student;
  if (!student) return;
  const score = Number(student.score || 0);
  const level = getLevel(score);
  const nextLevel = LEVELS[LEVELS.indexOf(level) + 1];
  const nextScore = nextLevel ? nextLevel.min : level.min + 1;
  const progress = nextLevel ? Math.min(100, Math.round(((score - level.min) / (nextScore - level.min)) * 100)) : 100;
  const remaining = nextLevel ? Math.max(0, nextScore - score) : 0;
  const preview = {
    // При обновлении инвентаря используем сохранённый образ из базы. Это не даёт
    // герою «вернуться» к стартовой лисе из старого состояния формы.
    avatar_id: state.appearanceDirty ? state.selectedAvatar : student.avatar_id,
    color: state.appearanceDirty ? state.selectedColor : student.color,
    score: score,
    crown_position: state.appearanceDirty ? state.selectedCrownPosition : student.crown_position,
    crown_scale: state.appearanceDirty ? state.selectedCrownScale : student.crown_scale,
    equipped_accessories: state.equippedAccessories
  };

  elements.studentName.textContent = student.display_name;
  elements.characterLevel.textContent = level.title;
  elements.characterPreview.innerHTML = animalSvg(preview);
  elements.roomCharacterPreview.innerHTML = animalSvg(preview);
  elements.studentScore.textContent = String(score);
  elements.progressPercent.textContent = progress + "%";
  elements.progressBar.style.width = progress + "%";
  elements.progressText.textContent = nextLevel ? level.title + " · " + (score - level.min) + " / " + (nextScore - level.min) : "Легенда · максимальный уровень";
  elements.nextLevelText.textContent = nextLevel
    ? "До уровня «" + nextLevel.title + "» — " + remaining + " " + scoreWord(remaining) + " опыта."
    : "Максимальный уровень уже открыт — легенда леса!";
  elements.walletBalance.textContent = String(Number(student.wallet_balance || 0));
  elements.crownPosition.value = normalizeCrownPosition(state.selectedCrownPosition);
  elements.crownScale.value = String(normalizeCrownScale(state.selectedCrownScale));
  elements.crownScaleValue.textContent = Math.round(normalizeCrownScale(state.selectedCrownScale) * 100) + "%";
  renderChoices();
  applyRoomLayout();
}

function renderAccessoryEditor() {
  const items = state.accessoryItems;
  if (!items.length) {
    elements.accessoryEditor.innerHTML = '<p class="accessory-editor__empty">Пока нет купленных аксессуаров. Они появятся здесь после покупки в лавке.</p>';
    return;
  }

  const sections = ACCESSORY_SLOTS.map(function (slot) {
    const slotItems = items.filter(function (item) { return item.attachment_slot === slot; });
    if (!slotItems.length) return "";
    const isBusy = state.equippingSlot === slot;
    const cards = [
      '<button class="accessory-choice' + (!slotItems.some(function (item) { return item.equipped; }) ? ' is-selected' : '') + '" type="button" data-equip-slot="' + slot + '" data-equip-item=""' + (isBusy ? ' disabled' : '') + '>' +
        '<span class="accessory-choice__empty" aria-hidden="true">×</span><span><strong>Без аксессуара</strong><small>Освободить это место</small></span></button>'
    ].concat(slotItems.map(function (item) {
      const imageUrl = getAccessoryImageUrl(item);
      const visual = imageUrl
        ? '<img src="' + escapeHtml(imageUrl) + '" alt="" />'
        : '<span aria-hidden="true">✦</span>';
      return '<button class="accessory-choice' + (item.equipped ? ' is-selected' : '') + '" type="button" data-equip-slot="' + slot + '" data-equip-item="' + item.item_id + '" aria-pressed="' + String(Boolean(item.equipped)) + '"' + (isBusy ? ' disabled' : '') + '>' +
        '<span class="accessory-choice__visual">' + visual + '</span><span><strong>' + escapeHtml(item.title) + '</strong><small>' + (item.equipped ? 'Надет сейчас' : 'Надеть на героя') + '</small></span></button>';
    })).join("");
    return '<section class="accessory-slot"><div class="accessory-slot__heading"><h3>' + escapeHtml(ATTACHMENT_SLOT_LABELS[slot] || slot) + '</h3><span>' + slotItems.length + ' предмет' + (slotItems.length === 1 ? '' : slotItems.length < 5 ? 'а' : 'ов') + '</span></div><div class="accessory-slot__choices">' + cards + '</div></section>';
  }).join("");
  elements.accessoryEditor.innerHTML = sections;
}

function syncEquippedAccessories(items) {
  const equipped = {};
  items.forEach(function (item) {
    if (!item.equipped) return;
    equipped[item.attachment_slot] = {
      item_id: item.item_id,
      title: item.title,
      image_url: item.image_url || "",
      placement: item.placement || null
    };
  });
  state.equippedAccessories = equipped;
}

async function loadAccessoryInventory() {
  const result = await state.client.rpc("student_accessory_inventory");
  if (result.error) {
    console.error("Не удалось загрузить аксессуары:", result.error);
    setMessage(elements.accessoryMessage, "Не удалось загрузить аксессуары: " + result.error.message + " Отправь это сообщение преподавателю.");
    return;
  }
  state.accessoryItems = result.data || [];
  syncEquippedAccessories(state.accessoryItems);
  renderAccessoryEditor();
  renderStudent();
}

async function equipAccessory(slot, itemId) {
  if (state.equippingSlot || !ACCESSORY_SLOTS.includes(slot)) return;
  state.equippingSlot = slot;
  setMessage(elements.accessoryMessage, "Сохраняю выбор…", true);
  renderAccessoryEditor();
  const result = await state.client.rpc("student_equip_accessory", {
    p_attachment_slot: slot,
    p_item_id: itemId || null
  });
  state.equippingSlot = "";
  if (result.error) {
    console.error("Не удалось надеть аксессуар:", result.error);
    setMessage(elements.accessoryMessage, "Не удалось изменить аксессуар: " + result.error.message + " Отправь это сообщение преподавателю.");
    renderAccessoryEditor();
    return;
  }
  await loadAccessoryInventory();
  setMessage(elements.accessoryMessage, itemId ? "Аксессуар надет на героя." : "Место на герое освобождено.", true);
}

function shopItemMarkup(item, category, walletBalance) {
  const price = Number(item.price);
  const limit = item.per_student_limit === null ? null : Number(item.per_student_limit);
  const purchased = Number(item.already_purchased || 0);
  const limitReached = limit !== null && purchased >= limit;
  const notEnoughLeaves = walletBalance < price;
  const disabled = limitReached || notEnoughLeaves;
  const buttonText = limitReached
    ? (item.requires_teacher_approval ? "Уже запрошено" : "Куплено")
    : notEnoughLeaves
      ? "Нужно " + price + " 🍃"
      : (item.requires_teacher_approval ? "Запросить" : "Купить");
  const limitText = limit === 1
    ? (item.requires_teacher_approval ? "Можно запросить один раз" : "Можно купить один раз")
    : limit
      ? "Доступно: " + Math.max(0, limit - purchased) + " из " + limit
      : (item.requires_teacher_approval ? "Можно запросить несколько раз" : "Можно купить несколько раз");
  const shopIcon = String(item.shop_icon || "").trim();
  const imageUrl = shopIcon ? "" : getAccessoryImageUrl(item);
  const visual = shopIcon
    ? '<span class="shop-item__preset-icon" aria-hidden="true">' + escapeHtml(shopIcon) + '</span>'
    : imageUrl
      ? '<img src="' + escapeHtml(imageUrl) + '" alt="" />'
      : shopItemFallback(item, category.fallback);
  const attachmentText = ATTACHMENT_SLOT_LABELS[item.attachment_slot]
    ? (item.is_custom_accessory ? " · место выбираешь сам" : " · " + ATTACHMENT_SLOT_LABELS[item.attachment_slot])
    : "";
  const isCustomAccessory = Boolean(item.is_custom_accessory);
  return '<article class="shop-item">' +
    '<div class="shop-item__main"><span class="shop-item__visual">' + visual + '</span><div><span class="shop-item__category">' + escapeHtml(SHOP_ITEM_CATEGORY_LABELS[item.category] || category.title) + attachmentText + '</span><strong>' + escapeHtml(item.title) + '</strong><p>' + escapeHtml(item.description) + '</p><p>' + limitText + '</p></div></div>' +
    '<div class="shop-item__action"><span class="shop-item__price">🍃 ' + price + '</span>' +
    '<button class="shop-buy" type="button" data-' + (isCustomAccessory ? "request-custom-accessory" : "buy-shop-item") + '="' + item.id + '"' + (disabled ? " disabled" : "") + '>' + (isCustomAccessory && !limitReached && !notEnoughLeaves ? "Загрузить и отправить" : buttonText) + '</button></div>' +
    '</article>';
}

function shopItemFallback(item, fallback) {
  const title = String(item && item.title || "").trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
  return SHOP_ITEM_FALLBACKS[title] || fallback;
}

function roomDecorationKind(item) {
  const title = String(item && item.title || "").trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
  if (title === "коврик из мха") return "moss-rug";
  if (title === "лампа-светлячок" || title === "лампа светлячок") return "firefly-lamp";
  if (title === "полка достижений") return "achievement-shelf";
  if (title === "кухонная тумба" || title === "походный столик") return "kitchen-cabinet";
  if (title === "табуретка" || title === "набор табуретов") return "stool";
  if (title === "мини-холодильник") return "mini-fridge";
  if (title === "деревянный обеденный стол") return "dining-table";
  if (title === "кресло" || title === "мягкие стулья") return "armchair";
  if (title === "телевизор") return "television";
  if (title === "стеллаж напольный") return "floor-shelf";
  if (title === "полка настенная") return "wall-shelf";
  if (title === "ретро-холодильник") return "retro-fridge";
  if (title === "поп-ит") return "pop-it";
  if (title === "сквиш") return "squish";
  if (title === "спиннер") return "spinner";
  if (title === "книги приключений") return "books";
  if (title === "игровая консоль ps5") return "game-console";
  return "generic";
}

function isPinnedRoomDecoration(item) {
  return ["firefly-lamp", "achievement-shelf"].includes(roomDecorationKind(item));
}

function roomItemFallback(item, fallback) {
  return shopItemFallback(item, fallback || "⌂");
}

function clampRoomValue(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
}

function roomLayerForY(y) {
  return Math.max(1, Math.min(100, Math.round(100 - Number(y))));
}

function roomColorHue(hexColor) {
  const hex = String(hexColor || "#bd8b5e").replace("#", "");
  const channels = [0, 2, 4].map(function (offset) { return parseInt(hex.slice(offset, offset + 2), 16) / 255; });
  const max = Math.max.apply(null, channels);
  const min = Math.min.apply(null, channels);
  const delta = max - min;
  let hue = 0;
  if (delta) {
    if (max === channels[0]) hue = 60 * (((channels[1] - channels[2]) / delta) % 6);
    else if (max === channels[1]) hue = 60 * ((channels[2] - channels[0]) / delta + 2);
    else hue = 60 * ((channels[0] - channels[1]) / delta + 4);
  }
  return (hue + 360) % 360;
}

function roomInventoryItemId(item) {
  return "purchase-" + String(item.purchase_id);
}

function normalizeRoomLayout(value) {
  const normalized = { version: 2, rooms: {} };
  ROOMS.forEach(function (room) {
    normalized.rooms[room.id] = { items: {} };
  });
  if (!value || typeof value !== "object") return normalized;

  if (value.rooms && typeof value.rooms === "object") {
    ROOMS.forEach(function (room) {
      const source = value.rooms[room.id];
      const items = source && typeof source === "object" && source.items && typeof source.items === "object" ? source.items : {};
      Object.entries(items).forEach(function (entry) {
        if (entry[1] && typeof entry[1] === "object") normalized.rooms[room.id].items[entry[0]] = { ...entry[1] };
      });
    });
    return normalized;
  }

  // Сохраняем уже настроенную первую комнату при переходе со старого формата.
  Object.entries(value).forEach(function (entry) {
    if ((ROOM_CORE_ITEM_IDS.has(entry[0]) || entry[0] === "moss_rug") && entry[1] && typeof entry[1] === "object") {
      normalized.rooms.main.items[entry[0]] = { ...entry[1] };
    }
  });
  return normalized;
}

function roomItems(roomId) {
  const layout = normalizeRoomLayout(state.roomLayout);
  return layout.rooms[roomId] ? layout.rooms[roomId].items : {};
}

function updateRoomItems(roomId, nextItems) {
  const layout = normalizeRoomLayout(state.roomLayout);
  layout.rooms[roomId] = { items: nextItems };
  state.roomLayout = layout;
}

function roomItemDefinition(itemId, roomId) {
  if (ROOM_CORE_ITEM_IDS.has(itemId)) {
    return {
      id: itemId,
      label: ROOM_ITEM_LABELS[itemId] || "Предмет",
      fallback: ROOM_DEFAULT_LAYOUT[itemId],
      surface: ROOM_SURFACES[itemId],
      core: true
    };
  }
  const inventoryItem = state.roomInventoryItems.find(function (item) { return roomInventoryItemId(item) === itemId; });
  if (!inventoryItem) return null;
  const index = Math.max(0, state.roomInventoryItems.indexOf(inventoryItem));
  const kind = roomDecorationKind(inventoryItem);
  const surface = kind === "wall-shelf" ? "wall" : "floor";
  return {
    id: itemId,
    label: inventoryItem.title,
    fallback: { x: 30 + (index * 17) % 45, y: surface === "wall" ? 62 : 18 },
    surface: surface,
    inventoryItem: inventoryItem,
    roomId: roomId
  };
}

function roomPosition(itemId, roomId) {
  const targetRoomId = roomId || state.activeRoomId;
  const definition = roomItemDefinition(itemId, targetRoomId);
  if (!definition) return { x: 50, y: 15, scale: 1, rotation: 0, surface: "floor" };
  const stored = roomItems(targetRoomId)[itemId] || {};
  const kind = definition.inventoryItem ? roomDecorationKind(definition.inventoryItem) : "";
  const surface = stored.surface === "wall" || stored.surface === "floor" ? stored.surface : definition.surface;
  const bounds = ROOM_LAYOUT_BOUNDS[surface];
  const defaultColor = kind === "moss-rug" ? "#70aa78" : "#bd8b5e";
  const color = /^#[0-9a-f]{6}$/i.test(stored.color || "") ? stored.color : defaultColor;
  return {
    x: Math.round(clampRoomValue(stored.x, bounds.xMin, bounds.xMax, definition.fallback.x) * 10) / 10,
    y: Math.round(clampRoomValue(stored.y, bounds.yMin, bounds.yMax, definition.fallback.y) * 10) / 10,
    scale: Math.round(clampRoomValue(stored.scale, 0.55, 1.55, 1) * 100) / 100,
    rotation: Math.round(clampRoomValue(stored.rotation, -180, 180, 0)),
    color: color,
    surface: surface
  };
}

function roomHeroItemExists(itemId) {
  if (!itemId) return true;
  if (itemId === "moss-rug") return Boolean(roomRugItemId(state.activeRoomId));
  if (state.activeRoomId !== "main" && ROOM_CORE_ITEM_IDS.has(itemId)) return false;
  return Boolean(elements.roomStage && elements.roomStage.querySelector('[data-room-item="' + itemId + '"]'));
}

function roomRugItemId(roomId) {
  return Object.keys(roomItems(roomId)).find(function (itemId) {
    const definition = roomItemDefinition(itemId, roomId);
    return definition && definition.inventoryItem && roomDecorationKind(definition.inventoryItem) === "moss-rug";
  }) || "";
}

function roomHeroTarget(behaviorId) {
  const target = state.roomHero.target || { x: 49, y: 11 };
  const chair = roomPosition("chair");
  const windowPosition = roomPosition("window");
  const rugId = roomRugItemId(state.activeRoomId);
  const rug = rugId ? roomPosition(rugId) : { x: 47, y: 18 };
  const bed = roomPosition("bed");
  const clamp = function (value, min, max) { return Math.max(min, Math.min(max, value)); };

  // Во время работы герой занимает середину сиденья. Стол перекрывает его
  // снизу отдельным слоем, поэтому он выглядит сидящим за ним, а не на нём.
  if (behaviorId === "working") return { x: clamp(chair.x + 1, 14, 86), y: clamp(chair.y + 9, 12, 32) };
  if (behaviorId === "window") return { x: clamp(windowPosition.x + 11, 14, 86), y: 13 };
  if (behaviorId === "rug") return { x: rug.x, y: clamp(rug.y + 5, 10, 30) };
  // Подушка расположена с левой стороны матраса: голова героя ложится к ней.
  if (behaviorId === "sleeping") return { x: clamp(bed.x - 8, 14, 86), y: clamp(bed.y + 6, 10, 30) };
  if (behaviorId === "walking" || behaviorId === "jumping" || behaviorId === "stretching") return target;
  return { x: 49, y: 11 };
}

function applyRoomHeroBehavior(behaviorId) {
  const hero = elements.roomCharacterPreview;
  if (!hero || !state.student) return;
  const behavior = ROOM_HERO_BEHAVIORS.find(function (item) { return item.id === behaviorId; });
  const current = behavior || { id: "idle", label: "отдыхает в комнате" };
  const target = roomHeroTarget(current.id);
  state.roomHero.behavior = current.id;
  hero.className = "room-character-preview room-hero--" + current.id;
  hero.dataset.activity = current.id;
  hero.style.setProperty("--hero-x", target.x + "%");
  hero.style.setProperty("--hero-y", target.y + "%");
  hero.style.zIndex = String(roomLayerForY(target.y));
  hero.setAttribute("aria-label", "Герой " + current.label);
  elements.roomStage.classList.toggle("is-hero-at-computer", current.id === "working");
  if (current.id === "working" || current.id === "sleeping") applyRoomHeroMood("");
}

function applyRoomHeroMood(mood) {
  const hero = elements.roomCharacterPreview;
  if (!hero) return;
  state.roomHero.mood = mood || "";
  if (state.roomHero.mood) {
    hero.dataset.mood = state.roomHero.mood;
  } else {
    delete hero.dataset.mood;
  }
}

function stopRoomHeroMood() {
  if (state.roomHero.moodTimer) window.clearTimeout(state.roomHero.moodTimer);
  if (state.roomHero.moodClearTimer) window.clearTimeout(state.roomHero.moodClearTimer);
  state.roomHero.moodTimer = null;
  state.roomHero.moodClearTimer = null;
  applyRoomHeroMood("");
}

function scheduleRoomHeroMood() {
  if (!state.roomHero.running || !state.student || document.hidden) return;
  const wait = 20000 + Math.round(Math.random() * 22000);
  state.roomHero.moodTimer = window.setTimeout(function () {
    if (!state.roomHero.running || document.hidden) return;
    if (["working", "sleeping"].includes(state.roomHero.behavior) || state.roomEditing || state.roomTransitioning) {
      scheduleRoomHeroMood();
      return;
    }
    const mood = ROOM_HERO_MOODS[Math.floor(Math.random() * ROOM_HERO_MOODS.length)];
    applyRoomHeroMood(mood);
    state.roomHero.moodClearTimer = window.setTimeout(function () {
      applyRoomHeroMood("");
    }, 3200 + Math.round(Math.random() * 1800));
    scheduleRoomHeroMood();
  }, wait);
}

function stopRoomHeroBehavior() {
  if (state.roomHero.timer) window.clearTimeout(state.roomHero.timer);
  state.roomHero.timer = null;
  stopRoomHeroMood();
  state.roomHero.running = false;
}

function nextRoomHeroBehavior() {
  if (!state.roomHero.running || !state.student || document.hidden) return;
  const available = ROOM_HERO_BEHAVIORS.filter(function (behavior) {
    return behavior.id !== state.roomHero.behavior && roomHeroItemExists(behavior.itemId);
  });
  if (!available.length) return;
  const totalWeight = available.reduce(function (sum, behavior) { return sum + behavior.weight; }, 0);
  let ticket = Math.random() * totalWeight;
  const selected = available.find(function (behavior) {
    ticket -= behavior.weight;
    return ticket <= 0;
  }) || available[0];

  if (["walking", "jumping", "stretching"].includes(selected.id)) {
    state.roomHero.target = {
      x: Math.round(24 + Math.random() * 52),
      y: Math.round(9 + Math.random() * 13)
    };
  }
  applyRoomHeroBehavior(selected.id);
  const duration = selected.duration[0] + Math.round(Math.random() * (selected.duration[1] - selected.duration[0]));
  state.roomHero.timer = window.setTimeout(nextRoomHeroBehavior, duration);
}

function startRoomHeroBehavior() {
  stopRoomHeroBehavior();
  if (!state.student || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyRoomHeroBehavior("idle");
    return;
  }
  state.roomHero.running = true;
  applyRoomHeroBehavior("idle");
  state.roomHero.timer = window.setTimeout(nextRoomHeroBehavior, 1800 + Math.round(Math.random() * 1700));
  scheduleRoomHeroMood();
}

function renderRoomItemEditor() {
  const itemId = state.roomSelectedId;
  const definition = roomItemDefinition(itemId, state.activeRoomId);
  const visible = state.roomEditing && Boolean(definition);
  elements.roomItemEditor.hidden = !visible;
  elements.roomItemRemove.hidden = !visible || definition.core;
  const isFurniture = visible && !definition.core;
  const isColorable = isFurniture;
  elements.roomItemColorLabel.hidden = !isColorable;
  elements.roomItemSurfaceLabel.hidden = !visible;
  if (!visible) return;
  const position = roomPosition(itemId);
  elements.roomItemEditorTitle.textContent = definition.label;
  elements.roomItemScale.value = String(Math.round(position.scale * 100));
  elements.roomItemScaleValue.textContent = Math.round(position.scale * 100) + "%";
  elements.roomItemRotation.value = String(position.rotation);
  elements.roomItemRotationValue.textContent = position.rotation + "°";
  elements.roomItemRotationNumber.value = String(position.rotation);
  if (isColorable) elements.roomItemColor.value = position.color;
  elements.roomItemSurface.value = position.surface;
  elements.roomItemEditor.querySelectorAll("[data-room-color]").forEach(function (swatch) {
    swatch.classList.toggle("is-selected", isColorable && swatch.dataset.roomColor.toLowerCase() === position.color.toLowerCase());
    swatch.setAttribute("aria-pressed", String(isColorable && swatch.dataset.roomColor.toLowerCase() === position.color.toLowerCase()));
  });
}

function applyRoomLayout() {
  if (!elements.roomStage) return;
  elements.roomStage.querySelectorAll("[data-room-item]").forEach(function (item) {
    const itemId = item.dataset.roomItem;
    const position = roomPosition(itemId);
    item.style.setProperty("--room-x", position.x + "%");
    item.style.setProperty("--room-y", position.y + "%");
    item.style.setProperty("--room-scale", String(position.scale));
    item.style.setProperty("--room-rotation", position.rotation + "deg");
    item.style.setProperty("--room-item-color", position.color);
    item.dataset.roomSurface = position.surface;
    item.style.zIndex = String(roomLayerForY(position.y));
    const shouldTint = !ROOM_CORE_ITEM_IDS.has(itemId);
    item.style.setProperty("--room-item-filter", shouldTint
      ? "grayscale(.45) sepia(.75) saturate(1.7) hue-rotate(" + (roomColorHue(position.color) - 30) + "deg)"
      : "none");
    item.tabIndex = state.roomEditing ? 0 : -1;
    item.setAttribute("aria-grabbed", "false");
    item.classList.toggle("is-selected", state.roomEditing && itemId === state.roomSelectedId);
  });
  elements.roomStage.classList.toggle("is-editing", state.roomEditing);
  elements.roomEditButton.textContent = state.roomEditing ? "Готово" : "Настроить интерьер";
  elements.roomEditButton.setAttribute("aria-pressed", String(state.roomEditing));
  elements.roomEditHint.hidden = !state.roomEditing;
  renderRoomItemEditor();
  renderRoomInventory();
  applyRoomHeroBehavior(state.roomEditing ? "idle" : state.roomHero.behavior);
}

function updateRoomItem(itemId, patch) {
  const definition = roomItemDefinition(itemId, state.activeRoomId);
  if (!definition) return;
  const current = roomPosition(itemId);
  const surface = patch.surface === "wall" || patch.surface === "floor" ? patch.surface : current.surface;
  const bounds = ROOM_LAYOUT_BOUNDS[surface];
  const items = { ...roomItems(state.activeRoomId) };
  items[itemId] = {
    x: Math.round(clampRoomValue(patch.x, bounds.xMin, bounds.xMax, current.x) * 10) / 10,
    y: Math.round(clampRoomValue(patch.y, bounds.yMin, bounds.yMax, current.y) * 10) / 10,
    scale: Math.round(clampRoomValue(patch.scale, 0.55, 1.55, current.scale) * 100) / 100,
    rotation: Math.round(clampRoomValue(patch.rotation, -180, 180, current.rotation)),
    surface: surface,
    color: /^#[0-9a-f]{6}$/i.test(patch.color || current.color || "") ? (patch.color || current.color) : "#bd8b5e"
  };
  updateRoomItems(state.activeRoomId, items);
}

function updateRoomPosition(itemId, x, y) {
  const current = roomPosition(itemId);
  updateRoomItem(itemId, {
    x: x,
    y: y,
    scale: current.scale,
    rotation: current.rotation,
    surface: current.surface
  });
  applyRoomLayout();
}

function updateRoomScale(itemId, scale) {
  const current = roomPosition(itemId);
  updateRoomItem(itemId, {
    x: current.x,
    y: current.y,
    scale: scale,
    rotation: current.rotation,
    surface: current.surface
  });
  applyRoomLayout();
}

function updateRoomRotation(itemId, rotation) {
  const current = roomPosition(itemId);
  updateRoomItem(itemId, {
    x: current.x,
    y: current.y,
    scale: current.scale,
    rotation: rotation,
    surface: current.surface
  });
  applyRoomLayout();
}

function roomPointFromEvent(event) {
  const rect = elements.roomStage.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * 100,
    y: (rect.bottom - event.clientY) / rect.height * 100
  };
}

function startRoomDrag(event) {
  if (!state.roomEditing || event.button !== undefined && event.button !== 0) return;
  const target = event.target.closest("[data-room-item]");
  if (!target || !elements.roomStage.contains(target)) return;
  const itemId = target.dataset.roomItem;
  if (!roomItemDefinition(itemId, state.activeRoomId)) return;
  event.preventDefault();
  state.roomSelectedId = itemId;
  const point = roomPointFromEvent(event);
  const position = roomPosition(itemId);
  state.roomDrag = {
    itemId: itemId,
    pointerId: event.pointerId,
    target: target,
    offsetX: point.x - position.x,
    offsetY: point.y - position.y
  };
  target.classList.add("is-dragging");
  target.setAttribute("aria-grabbed", "true");
  if (target.setPointerCapture) target.setPointerCapture(event.pointerId);
  updateRoomPosition(itemId, position.x, position.y);
}

function moveRoomDrag(event) {
  if (!state.roomDrag || event.pointerId !== state.roomDrag.pointerId) return;
  event.preventDefault();
  const point = roomPointFromEvent(event);
  updateRoomPosition(state.roomDrag.itemId, point.x - state.roomDrag.offsetX, point.y - state.roomDrag.offsetY);
}

function endRoomDrag(event) {
  if (!state.roomDrag || event.pointerId !== state.roomDrag.pointerId) return;
  const drag = state.roomDrag;
  drag.target.classList.remove("is-dragging");
  drag.target.setAttribute("aria-grabbed", "false");
  if (drag.target.hasPointerCapture && drag.target.hasPointerCapture(event.pointerId)) drag.target.releasePointerCapture(event.pointerId);
  state.roomDrag = null;
}

async function saveRoomLayout() {
  if (state.roomSaving) return;
  state.roomSaving = true;
  elements.roomEditButton.disabled = true;
  setMessage(elements.roomLayoutMessage, "Сохраняю расстановку…", true);
  const payload = { version: 2, rooms: {} };
  ROOMS.forEach(function (room) {
    const itemIds = new Set(Object.keys(roomItems(room.id)));
    if (room.id === "main") Object.keys(ROOM_DEFAULT_LAYOUT).forEach(function (itemId) { itemIds.add(itemId); });
    const items = {};
    itemIds.forEach(function (itemId) {
      const definition = roomItemDefinition(itemId, room.id);
      if (!definition || (room.id !== "main" && definition.core)) return;
      const position = roomPosition(itemId, room.id);
      items[itemId] = { x: position.x, y: position.y, scale: position.scale, rotation: position.rotation, surface: position.surface, color: position.color };
    });
    payload.rooms[room.id] = { items: items };
  });
  const result = await state.client.rpc("student_update_room_layout", { p_room_layout: payload });
  state.roomSaving = false;
  elements.roomEditButton.disabled = false;
  if (result.error) {
    console.error("Не удалось сохранить интерьер:", result.error);
    setMessage(elements.roomLayoutMessage, "Не удалось сохранить интерьер: " + result.error.message + " Отправь это сообщение преподавателю.");
    return;
  }
  state.roomLayout = normalizeRoomLayout(result.data && typeof result.data === "object" ? result.data : payload);
  if (state.student) state.student.room_layout = state.roomLayout;
  state.roomEditing = false;
  state.roomSelectedId = "";
  applyRoomLayout();
  startRoomHeroBehavior();
  setMessage(elements.roomLayoutMessage, "Интерьер сохранён.", true);
}

function toggleRoomEditing() {
  if (state.roomEditing) {
    saveRoomLayout();
    return;
  }
  state.roomEditing = true;
  state.roomSelectedId = "";
  stopRoomHeroBehavior();
  state.roomHero.behavior = "idle";
  setMessage(elements.roomLayoutMessage, "");
  applyRoomLayout();
}

function roomDecorationVisual(item, kind, fallback) {
  const imageUrl = getRoomDecorationImageUrl(item);
  if (imageUrl) return '<img src="' + escapeHtml(imageUrl) + '" alt="" />';
  if (kind === "moss-rug") {
    return '<span class="room-moss-rug__moss" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
  }
  if (kind === "firefly-lamp") {
    return '<span class="room-firefly-lamp__glow" aria-hidden="true"></span><span class="room-firefly-lamp__post" aria-hidden="true"></span><span class="room-firefly-lamp__shade" aria-hidden="true"><i></i><i></i><i></i></span><span class="room-firefly-lamp__base" aria-hidden="true"></span>';
  }
  if (kind === "achievement-shelf") {
    return '<span class="room-achievement-shelf__back" aria-hidden="true"></span><span class="room-achievement-shelf__badge room-achievement-shelf__badge--one" aria-hidden="true">✦</span><span class="room-achievement-shelf__badge room-achievement-shelf__badge--two" aria-hidden="true">⌘</span><span class="room-achievement-shelf__badge room-achievement-shelf__badge--three" aria-hidden="true">+</span><span class="room-achievement-shelf__board" aria-hidden="true"></span>';
  }
  if (kind === "kitchen-cabinet") {
    return '<span class="room-art room-art--kitchen-cabinet" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "stool") {
    return '<span class="room-art room-art--stool" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "mini-fridge" || kind === "retro-fridge") {
    return '<span class="room-art room-art--' + kind + '" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "dining-table") {
    return '<span class="room-art room-art--dining-table" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "armchair") {
    return '<span class="room-art room-art--armchair" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "pop-it") {
    return '<span class="room-art room-art--pop-it" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
  }
  if (kind === "squish") {
    return '<span class="room-art room-art--squish" aria-hidden="true"><i></i></span>';
  }
  if (kind === "spinner") {
    return '<span class="room-art room-art--spinner" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "books") {
    return '<span class="room-art room-art--books" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "game-console") {
    return '<span class="room-art room-art--game-console" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "television") {
    return '<span class="room-art room-art--television" aria-hidden="true"><i></i><b></b></span>';
  }
  if (kind === "floor-shelf" || kind === "wall-shelf") {
    return '<span class="room-art room-art--' + kind + '" aria-hidden="true"><i></i><i></i><i></i><b></b></span>';
  }
  return '<span aria-hidden="true">' + fallback + '</span>';
}

function findRoomForInventoryItem(itemId) {
  return ROOMS.find(function (room) { return Boolean(roomItems(room.id)[itemId]); }) || null;
}

function renderRoomInventory() {
  const inventory = state.roomInventoryItems.filter(function (item) {
    return !isPinnedRoomDecoration(item) && !findRoomForInventoryItem(roomInventoryItemId(item));
  });
  const grouped = new Map();
  inventory.forEach(function (item) {
    const key = String(item.item_id || item.title).toLocaleLowerCase("ru");
    const group = grouped.get(key);
    if (group) group.count += 1;
    else grouped.set(key, { item: item, count: 1 });
  });
  const slots = Array.from(grouped.values());
  elements.roomInventory.hidden = !state.roomEditing;
  if (!slots.length) {
    elements.roomInventory.innerHTML = '<div class="room-inventory__heading"><span>Инвентарь комнаты</span><small>Пока пусто — предметы из лавки появятся здесь.</small></div>';
    return;
  }
  const slotSize = slots.length <= 8 ? 54 : slots.length <= 16 ? 47 : slots.length <= 30 ? 41 : 36;
  elements.roomInventory.style.setProperty("--inventory-slot-size", slotSize + "px");
  elements.roomInventory.innerHTML = '<div class="room-inventory__heading"><span>Инвентарь · ' + slots.length + ' видов</span><small>Нажмите значок, чтобы поставить одну копию. Число на значке показывает, сколько свободных копий осталось.</small></div><div class="room-inventory__grid">' + slots.map(function (group) {
    const item = group.item;
    const itemId = roomInventoryItemId(item);
    const imageUrl = getRoomDecorationImageUrl(item);
    const kind = roomDecorationKind(item);
    const visual = imageUrl
      ? '<img src="' + escapeHtml(imageUrl) + '" alt="" />'
      : roomDecorationVisual(item, kind, roomItemFallback(item, "⌂"));
    const action = "Нажмите, чтобы поставить одну копию в эту комнату";
    const tip = item.title + " · свободно копий: " + group.count + ". " + (item.description || "Предмет для комнаты героя.") + " " + action + ".";
    return '<button class="room-inventory__slot room-inventory__slot--' + kind + '" type="button" data-room-inventory-item="' + itemId + '" data-tooltip="' + escapeHtml(tip) + '" aria-label="' + escapeHtml(tip) + '" aria-disabled="' + String(!state.roomEditing) + '"><span class="room-inventory__visual">' + visual + '</span>' + (group.count > 1 ? '<span class="room-inventory__count">×' + group.count + '</span>' : '') + '</button>';
  }).join("") + '</div>';
}

function placeInventoryItem(itemId) {
  const item = state.roomInventoryItems.find(function (candidate) { return roomInventoryItemId(candidate) === itemId; });
  if (!item) return;
  const currentRoom = findRoomForInventoryItem(itemId);
  if (currentRoom && currentRoom.id === state.activeRoomId) {
    const items = { ...roomItems(state.activeRoomId) };
    delete items[itemId];
    updateRoomItems(state.activeRoomId, items);
    state.roomSelectedId = "";
  } else {
    if (currentRoom) {
      const oldItems = { ...roomItems(currentRoom.id) };
      delete oldItems[itemId];
      updateRoomItems(currentRoom.id, oldItems);
    }
    const items = { ...roomItems(state.activeRoomId) };
    const index = Object.keys(items).filter(function (key) { return !ROOM_CORE_ITEM_IDS.has(key); }).length;
    const definition = roomItemDefinition(itemId, state.activeRoomId);
    const surface = definition.surface || "floor";
    items[itemId] = {
      x: 30 + (index * 17) % 45,
      y: surface === "wall" ? 62 : 18,
      scale: 1,
      rotation: 0,
      surface: surface,
      color: roomDecorationKind(item) === "moss-rug" ? "#70aa78" : "#bd8b5e"
    };
    updateRoomItems(state.activeRoomId, items);
    state.roomSelectedId = itemId;
  }
  renderRoom();
}

function removeSelectedRoomItem() {
  const itemId = state.roomSelectedId;
  if (!state.roomEditing || !itemId || ROOM_CORE_ITEM_IDS.has(itemId)) return;
  const items = { ...roomItems(state.activeRoomId) };
  delete items[itemId];
  updateRoomItems(state.activeRoomId, items);
  state.roomSelectedId = "";
  renderRoom();
  setMessage(elements.roomLayoutMessage, "Предмет возвращён в инвентарь. Нажмите «Готово», чтобы сохранить.", true);
}

function renderRoomNavigation() {
  const index = ROOMS.findIndex(function (room) { return room.id === state.activeRoomId; });
  const room = ROOMS[index] || ROOMS[0];
  const previous = ROOMS[(index + ROOMS.length - 1) % ROOMS.length];
  const next = ROOMS[(index + 1) % ROOMS.length];
  elements.roomStage.dataset.roomId = room.id;
  elements.roomStage.setAttribute("aria-label", room.title);
  elements.roomName.textContent = room.title;
  elements.roomIndex.textContent = (index + 1) + " / " + ROOMS.length;
  elements.roomStarterItems.hidden = room.id !== "main";
  elements.roomPrevious.setAttribute("aria-label", "Перейти в комнату «" + previous.title + "»");
  elements.roomNext.setAttribute("aria-label", "Перейти в комнату «" + next.title + "»");
  elements.roomPrevious.disabled = state.roomTransitioning;
  elements.roomNext.disabled = state.roomTransitioning;
}

function renderCoreUpgrades() {
  ["bed", "computer", "chair"].forEach(function (id) {
    const element = elements.roomStage.querySelector('[data-room-item="' + id + '"]');
    if (!element) return;
    const level = Number(state.roomUpgrades[id]) || 1;
    element.dataset.upgradeLevel = String(level);
    let art = element.querySelector(".room-core-upgrade-art");
    if (level === 1) { if (art) art.remove(); return; }
    if (!art) {
      art = document.createElement("span");
      art.className = "room-core-upgrade-art";
      element.appendChild(art);
    }
    const item = ROOM_UPGRADE_ITEMS.find(function (entry) { return entry.id === id; });
    element.setAttribute("aria-label", item.names[level - 1]);
    art.innerHTML = roomUpgradeArt(id, level);
  });
}

async function loadRoomUpgrades() {
  const result = await state.client.rpc("student_room_upgrade_status");
  if (result.error) {
    setMessage(elements.shopMessage, "Апгрейды недоступны: " + result.error.message + ". Проверьте обновление базы.");
    return;
  }
  state.roomUpgradesReady = true;
  state.roomUpgrades = result.data || { bed: 1, computer: 1, chair: 1 };
  renderCoreUpgrades();
  if (state.activeShopCategory === "room_upgrades") renderShop(state.shopItems);
}

function renderRoomUpgradeShop(balance) {
  elements.shopList.innerHTML = '<section class="shop-section shop-section--tabbed"><div class="shop-section__heading"><span class="shop-section__icon">⬆</span><div><h3>Улучшения комнаты</h3><p>Каждый предмет улучшается отдельно. Сначала купи уровень 2, затем уровень 3.</p></div></div><div class="shop-section__items">' +
    ROOM_UPGRADE_ITEMS.map(function (item) {
      const current = Number(state.roomUpgrades[item.id]) || 1;
      const next = current + 1;
      const price = next <= 3 ? ROOM_UPGRADE_PRICES[item.id][next - 1] : 0;
      const preview = next <= 3 ? next : 3;
      return '<article class="shop-item room-upgrade-card"><div class="room-upgrade-card__art">' + roomUpgradeArt(item.id, preview) + '</div>' +
        '<div class="shop-item__main"><div><span class="shop-item__category">Уровень ' + current + ' из 3</span><strong>' + item.title + '</strong><p>Сейчас: ' + item.names[current - 1] + '</p>' +
        '<p>' + (next <= 3 ? 'Следующий: ' + item.names[next - 1] : 'Все улучшения открыты') + '</p></div></div>' +
        '<div class="shop-item__action"><span class="shop-item__price">' + (next <= 3 ? '🍃 ' + price : '✓ Максимум') + '</span>' +
        '<button class="shop-buy" type="button" data-buy-room-upgrade="' + item.id + '" data-level="' + next + '"' +
        (next > 3 || balance < price || state.roomUpgradeBusy || !state.roomUpgradesReady ? " disabled" : "") + '>' +
        (next > 3 ? "Улучшено" : !state.roomUpgradesReady ? "Недоступно" : balance < price ? "Не хватает листьев" : "Улучшить до " + next) + '</button></div></article>';
    }).join("") + '</div></section>';
}

async function buyRoomUpgrade(id, level) {
  if (state.roomUpgradeBusy || !state.roomUpgradesReady || !state.student || !ROOM_UPGRADE_PRICES[id] || level !== Number(state.roomUpgrades[id]) + 1 || level > 3) return;
  const price = ROOM_UPGRADE_PRICES[id][level - 1];
  if (!window.confirm("Потратить " + price + " листьев на улучшение?")) return;
  state.roomUpgradeBusy = true;
  renderShop(state.shopItems);
  try {
    const result = await state.client.rpc("student_buy_room_upgrade", { p_item: id, p_level: level });
    if (result.error) throw result.error;
    state.roomUpgrades = result.data.upgrades;
    state.student.wallet_balance = Number(result.data.wallet_balance);
    renderCoreUpgrades();
    renderStudent();
    setMessage(elements.shopMessage, "Улучшение куплено и установлено в основной комнате!", true);
    await loadShop();
  } catch (error) {
    setMessage(elements.shopMessage, "Не удалось подтвердить покупку: " + error.message + ". Обнови кабинет перед повтором.");
    await loadRoomUpgrades();
  } finally {
    state.roomUpgradeBusy = false;
    renderShop(state.shopItems);
  }
}

function renderRoom() {
  renderCoreUpgrades();
  const pinned = state.activeRoomId === "main"
    ? state.roomInventoryItems.filter(isPinnedRoomDecoration)
    : [];
  const placed = Object.keys(roomItems(state.activeRoomId))
    .filter(function (itemId) { return !ROOM_CORE_ITEM_IDS.has(itemId); })
    .map(function (itemId) {
      const item = state.roomInventoryItems.find(function (candidate) { return roomInventoryItemId(candidate) === itemId; });
      return item ? { item: item, itemId: itemId, kind: roomDecorationKind(item) } : null;
    })
    .filter(Boolean);
  const activeCount = pinned.length + placed.length;
  elements.roomOwnedCount.textContent = activeCount + " " + (activeCount === 1 ? "предмет" : activeCount < 5 ? "предмета" : "предметов");
  const pinnedMarkup = pinned.map(function (item, index) {
    const kind = roomDecorationKind(item);
    const configuration = ROOM_DECORATION_CONFIG[kind];
    const visual = roomDecorationVisual(item, kind, "✦");
    return '<div class="room-decoration room-decoration--' + kind + '" data-room-item="' + configuration.itemId + '" data-room-surface="' + configuration.surface + '" aria-label="' + escapeHtml(item.title) + '" title="' + escapeHtml(item.title) + '">' + visual + '</div>';
  }).join("");
  const placedMarkup = placed.map(function (entry, index) {
    const position = roomPosition(entry.itemId);
    const visual = roomDecorationVisual(entry.item, entry.kind, roomItemFallback(entry.item, ["⌂", "✿", "☀", "☕", "✦"][index % 5]));
    return '<div class="room-decoration room-decoration--generic room-decoration--' + entry.kind + '" data-room-item="' + entry.itemId + '" data-room-surface="' + position.surface + '" aria-label="' + escapeHtml(entry.item.title) + '" title="' + escapeHtml(entry.item.title) + '">' + visual + '</div>';
  }).join("");
  elements.roomDecorations.innerHTML = pinnedMarkup + placedMarkup;
  renderRoomNavigation();
  applyRoomLayout();
}

function changeRoom(direction) {
  if (state.roomTransitioning) return;
  const currentIndex = ROOMS.findIndex(function (room) { return room.id === state.activeRoomId; });
  const nextIndex = (currentIndex + direction + ROOMS.length) % ROOMS.length;
  const editing = state.roomEditing;
  state.roomTransitioning = true;
  if (!editing) {
    stopRoomHeroBehavior();
    state.roomHero.behavior = "walking";
    state.roomHero.target = { x: direction > 0 ? 116 : -16, y: 11 };
    applyRoomHeroBehavior("walking");
  }
  renderRoomNavigation();
  window.setTimeout(function () {
    state.activeRoomId = ROOMS[nextIndex].id;
    state.roomSelectedId = "";
    if (editing) {
      state.roomTransitioning = false;
      renderRoom();
      return;
    }
    state.roomHero.behavior = "walking";
    state.roomHero.target = { x: direction > 0 ? -16 : 116, y: 11 };
    renderRoom();
    void elements.roomCharacterPreview.offsetWidth;
    window.requestAnimationFrame(function () {
      state.roomHero.target = { x: 49, y: 11 };
      applyRoomHeroBehavior("idle");
    });
    window.setTimeout(function () {
      state.roomTransitioning = false;
      renderRoomNavigation();
      startRoomHeroBehavior();
    }, 1100);
  }, editing ? 220 : 760);
}

function renderShopClassic(items, walletBalance) {
  elements.shopList.innerHTML = SHOP_CATEGORIES.map(function (category) {
    const categoryItems = shopItemsForCategory(items, category);
    if (!categoryItems.length) return "";
    const cards = categoryItems.map(function (item) { return shopItemMarkup(item, category, walletBalance); }).join("");
    return '<section class="shop-section"><div class="shop-section__heading"><span class="shop-section__icon" aria-hidden="true">' + category.icon + '</span><div><h3>' + category.title + '</h3><p>' + category.subtitle + '</p></div></div><div class="shop-section__items">' + cards + '</div></section>';
  }).join("");
}

function shopItemsForCategory(items, category) {
  const categories = category.itemCategories || [category.id];
  return items.filter(function (item) { return categories.includes(item.category); });
}

function shopGroupMarkup(items, category, group, walletBalance) {
  const groupItems = items.filter(function (item) { return item.category === group.id; });
  if (!groupItems.length) return "";
  return '<section class="shop-section shop-section--group"><div class="shop-section__heading"><span class="shop-section__icon" aria-hidden="true">' + group.icon + '</span><div><h3>' + group.title + '</h3><p>' + group.subtitle + '</p></div></div><div class="shop-section__items">' + groupItems.map(function (item) { return shopItemMarkup(item, category, walletBalance); }).join("") + '</div></section>';
}

function renderShopBeta(items, walletBalance) {
  const category = SHOP_CATEGORIES.find(function (item) { return item.id === state.activeShopCategory; }) || SHOP_CATEGORIES[0];
  state.activeShopCategory = category.id;
  elements.shopTabs.innerHTML = SHOP_CATEGORIES.map(function (item) {
    const selected = item.id === category.id;
    const count = item.id === "room_upgrades" ? ROOM_UPGRADE_ITEMS.length : shopItemsForCategory(items, item).length;
    return '<button class="shop-tab' + (selected ? " is-selected" : "") + '" type="button" role="tab" aria-selected="' + selected + '" data-shop-category="' + item.id + '"><span aria-hidden="true">' + item.icon + '</span>' + (item.tabTitle || item.title) + '<small>' + count + '</small></button>';
  }).join("");
  elements.shopTabs.hidden = false;
  const categoryItems = shopItemsForCategory(items, category);
  if (category.id === "room_upgrades") { renderRoomUpgradeShop(walletBalance); return; }
  if (!categoryItems.length) {
    elements.shopList.innerHTML = '<article class="shop-placeholder"><span>' + category.fallback + '</span><div><strong>В этом разделе пока пусто</strong><p>Новые предметы и возможности скоро появятся в лавке.</p></div></article>';
    return;
  }
  const content = category.groups
    ? category.groups.map(function (group) { return shopGroupMarkup(categoryItems, category, group, walletBalance); }).join("")
    : '<section class="shop-section shop-section--tabbed"><div class="shop-section__heading"><span class="shop-section__icon" aria-hidden="true">' + category.icon + '</span><div><h3>' + category.title + '</h3><p>' + category.subtitle + '</p></div></div><div class="shop-section__items">' + categoryItems.map(function (item) { return shopItemMarkup(item, category, walletBalance); }).join("") + '</div></section>';
  elements.shopList.innerHTML = content;
}

function renderShop(items) {
  state.shopItems = items;
  renderRoom();
  if (!items.length && state.activeShopCategory !== "room_upgrades") {
    elements.shopTabs.hidden = false;
    renderShopBeta(items, Number(state.student?.wallet_balance || 0));
    return;
  }
  const walletBalance = Number(state.student?.wallet_balance || 0);
  renderShopBeta(items, walletBalance);
}

async function loadShop() {
  const result = await state.client.rpc("student_shop_catalog");
  if (result.error) {
    console.error("Не удалось загрузить лавку:", result.error);
    setMessage(elements.shopMessage, "Не удалось загрузить лавку: " + result.error.message + " Отправь это сообщение преподавателю.");
    return;
  }
  renderShop(result.data || []);
}

async function loadRoomInventory() {
  const result = await state.client.rpc("student_room_inventory");
  if (result.error) {
    console.error("Не удалось загрузить инвентарь комнаты:", result.error);
    setMessage(elements.roomLayoutMessage, "Не удалось загрузить предметы комнаты: " + result.error.message + " Отправь это сообщение преподавателю.");
    return;
  }
  state.roomInventoryItems = result.data || [];
  migrateLegacyRoomRug();
  renderRoom();
}

function migrateLegacyRoomRug() {
  const legacyRooms = ROOMS.filter(function (room) { return Boolean(roomItems(room.id).moss_rug); });
  if (!legacyRooms.length) return;

  const ownedRug = state.roomInventoryItems.find(function (item) { return roomDecorationKind(item) === "moss-rug"; });
  const purchaseItemId = ownedRug ? roomInventoryItemId(ownedRug) : "";
  const alreadyPlaced = purchaseItemId && Boolean(findRoomForInventoryItem(purchaseItemId));
  let converted = false;

  legacyRooms.forEach(function (room) {
    const items = { ...roomItems(room.id) };
    const oldPosition = items.moss_rug;
    delete items.moss_rug;
    if (purchaseItemId && !alreadyPlaced && !converted) {
      items[purchaseItemId] = {
        ...oldPosition,
        surface: "floor",
        color: /^#[0-9a-f]{6}$/i.test(oldPosition.color || "") ? oldPosition.color : "#70aa78"
      };
      converted = true;
    }
    updateRoomItems(room.id, items);
  });
}

async function buyShopItem(itemId) {
  const item = state.shopItems.find(function (candidate) { return candidate.id === itemId; });
  if (!item || !state.student) return;
  const price = Number(item.price);
  const isRoomItem = ["home_decoration", "kitchen", "entertainment"].includes(item.category);
  const action = item.requires_teacher_approval
    ? "Заявка будет отправлена преподавателю."
    : isRoomItem
      ? "Предмет появится в инвентаре комнаты, его можно будет разместить самостоятельно."
      : "Предмет будет закреплён за твоим героем.";
  if (!window.confirm("Потратить " + price + " листьев на награду «" + item.title + "»? " + action)) return;

  setMessage(elements.shopMessage, "Отправляю заявку…", true);
  const result = await state.client.rpc("student_buy_shop_item", { p_item_id: itemId });
  if (result.error) {
    console.error("Не удалось купить награду:", result.error);
    setMessage(elements.shopMessage, "Не удалось отправить заявку: " + result.error.message + " Отправь это сообщение преподавателю.");
    return;
  }

  const purchase = result.data && result.data[0];
  if (purchase) state.student.wallet_balance = Number(purchase.wallet_balance);
  await Promise.all([loadShop(), loadAccessoryInventory(), loadRoomInventory(), loadRoomUpgrades()]);
  setMessage(
    elements.shopMessage,
    purchase?.status === "requested"
      ? "Заявка на «" + item.title + "» отправлена преподавателю. Списано: " + price + " 🍃."
      : "Покупка «" + item.title + "» оформлена. Списано: " + price + " 🍃. " + (isRoomItem ? "Предмет появился в инвентаре комнаты." : "Предмет сохранён за героем."),
    true
  );
}

function closeCustomAccessoryDialog() {
  if (state.customAccessoryPreviewUrl) URL.revokeObjectURL(state.customAccessoryPreviewUrl);
  state.customAccessoryPreviewUrl = "";
  state.customAccessoryItem = null;
  elements.customAccessoryForm.reset();
  elements.customAccessoryPreview.hidden = true;
  setMessage(elements.customAccessoryMessage, "");
  if (elements.customAccessoryDialog.open) elements.customAccessoryDialog.close();
}

function previewCustomAccessoryFile() {
  if (state.customAccessoryPreviewUrl) URL.revokeObjectURL(state.customAccessoryPreviewUrl);
  state.customAccessoryPreviewUrl = "";
  const file = elements.customAccessoryFile.files && elements.customAccessoryFile.files[0];
  if (!file) {
    elements.customAccessoryPreview.hidden = true;
    return;
  }
  state.customAccessoryPreviewUrl = URL.createObjectURL(file);
  elements.customAccessoryPreviewImage.src = state.customAccessoryPreviewUrl;
  elements.customAccessoryPreview.hidden = false;
}

function openCustomAccessoryDialog(itemId) {
  const item = state.shopItems.find(function (candidate) { return candidate.id === itemId; });
  if (!item || !item.is_custom_accessory || !state.student) return;
  const price = Number(item.price);
  if (Number(state.student.wallet_balance || 0) < price) {
    setMessage(elements.shopMessage, "Для этой заявки нужно " + price + " 🍃.");
    return;
  }
  state.customAccessoryItem = item;
  elements.customAccessoryForm.reset();
  elements.customAccessoryTitle.textContent = item.title;
  elements.customAccessoryPreview.hidden = true;
  setMessage(elements.customAccessoryMessage, "Цена заявки: " + price + " 🍃. Листья спишутся после отправки.");
  elements.customAccessoryDialog.showModal();
}

function getUploadExtension(file) {
  const typeMap = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
  return typeMap[file.type] || "";
}

async function submitCustomAccessory(event) {
  event.preventDefault();
  const item = state.customAccessoryItem;
  const file = elements.customAccessoryFile.files && elements.customAccessoryFile.files[0];
  if (!item || !file || !state.session?.user) return;
  const extension = getUploadExtension(file);
  if (!extension || file.size > 2 * 1024 * 1024) {
    setMessage(elements.customAccessoryMessage, "Подойдёт только PNG, JPEG или WebP размером до 2 МБ.");
    return;
  }
  if (!window.confirm("Отправить аксессуар на проверку и списать " + Number(item.price) + " 🍃? После одобрения он появится в инвентаре.")) return;

  const path = state.session.user.id + "/" + crypto.randomUUID() + "." + extension;
  elements.submitCustomAccessory.disabled = true;
  setMessage(elements.customAccessoryMessage, "Загружаю картинку…", true);
  const upload = await state.client.storage.from("custom-accessories").upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type
  });
  if (upload.error) {
    console.error("Не удалось загрузить картинку аксессуара:", upload.error);
    elements.submitCustomAccessory.disabled = false;
    setMessage(elements.customAccessoryMessage, "Не удалось загрузить картинку: " + upload.error.message + " Отправь это сообщение преподавателю.");
    return;
  }

  setMessage(elements.customAccessoryMessage, "Отправляю заявку преподавателю…", true);
  const result = await state.client.rpc("student_submit_custom_accessory", {
    p_item_id: item.id,
    p_attachment_slot: elements.customAccessorySlot.value,
    p_image_path: path
  });
  elements.submitCustomAccessory.disabled = false;
  if (result.error) {
    console.error("Не удалось отправить заявку на свой аксессуар:", result.error);
    await state.client.storage.from("custom-accessories").remove([path]).catch(function () {});
    setMessage(elements.customAccessoryMessage, "Не удалось отправить заявку: " + result.error.message + " Отправь это сообщение преподавателю.");
    return;
  }

  const purchase = result.data && result.data[0];
  if (purchase) state.student.wallet_balance = Number(purchase.wallet_balance);
  await Promise.all([loadShop(), loadAccessoryInventory(), loadRoomInventory()]);
  closeCustomAccessoryDialog();
  setMessage(elements.shopMessage, "Заявка на свой аксессуар отправлена. Она появится в инвентаре после одобрения преподавателем.", true);
}

async function loadStudent() {
  const result = await state.client.rpc("student_me");
  if (result.error) throw result.error;
  const student = result.data && result.data[0];
  if (!student) throw new Error("К этому аккаунту пока не привязан герой. Обратитесь к преподавателю.");
  state.student = student;
  state.selectedAvatar = student.avatar_id;
  state.selectedColor = student.color;
  state.selectedCrownPosition = normalizeCrownPosition(student.crown_position);
  state.selectedCrownScale = normalizeCrownScale(student.crown_scale);
  state.roomLayout = normalizeRoomLayout(student.room_layout);
  state.activeRoomId = "main";
  state.appearanceDirty = false;
  renderStudent();
}

async function loadFeatureFlags() {
  const result = await state.client.rpc("student_feature_flags");
  if (result.error) {
    // Until the one-time beta migration is applied, the ordinary cabinet keeps
    // working; it simply has no early-access functions.
    console.warn("Не удалось загрузить бета-доступ:", result.error.message);
    state.featureFlags = [];
    return;
  }
  state.featureFlags = (result.data || []).map(function (item) { return item.feature_key; });
}

function hasFeature(featureKey) {
  return state.featureFlags.includes(featureKey);
}

function applyFeatureGates() {
  document.body.dataset.featureFlags = state.featureFlags.join(" ");
  document.querySelectorAll("[data-requires-feature]").forEach(function (element) {
    element.hidden = !hasFeature(element.dataset.requiresFeature);
  });
}

async function routeSession() {
  const sessionResult = await state.client.auth.getSession();
  state.session = sessionResult.data.session;
  if (!state.session) {
    showAuth();
    return;
  }

  if (state.needsPasswordSetup) {
    showPasswordSetup(true);
    return;
  }

  try {
    const adminCheck = await state.client.rpc("admin_me");
    state.isAdmin = !adminCheck.error && adminCheck.data === true;
    if (state.isAdmin) {
      // The teacher normally has no hero, so check admin rights before asking
      // for a pupil profile. «Главный» has this internal flag and may still
      // open the pupil cabinet to test upcoming functions.
      await loadFeatureFlags();
      if (!hasFeature("cabinet_beta")) {
        window.location.replace("admin.html");
        return;
      }
    }
    await loadStudent();
    if (!state.isAdmin) await loadFeatureFlags();
    applyFeatureGates();
    elements.authView.hidden = true;
    elements.passwordView.hidden = true;
    elements.cabinetView.hidden = false;
    elements.changePassword.hidden = false;
    elements.signOut.hidden = false;
    elements.teacherPanelLink.hidden = !state.isAdmin;
    await Promise.all([loadShop(), loadAccessoryInventory(), loadRoomInventory(), loadRoomUpgrades()]);
    startRoomHeroBehavior();
  } catch (error) {
    await state.client.auth.signOut({ scope: "local" });
    showAuth(error.message || "Не удалось открыть личный кабинет.");
  }
}

async function signIn(event) {
  event.preventDefault();
  setMessage(elements.loginMessage, "");
  const identifier = resolveLoginIdentifier(elements.loginEmail.value);
  if (identifier.error) {
    setMessage(elements.loginMessage, identifier.error);
    return;
  }
  const result = await state.client.auth.signInWithPassword({
    email: identifier.email,
    password: elements.loginPassword.value
  });
  if (result.error) {
    setMessage(elements.loginMessage, "Не удалось войти. Проверьте e-mail или логин и пароль.");
    return;
  }
  elements.loginPassword.value = "";
  await routeSession();
}

async function saveCharacter(event) {
  event.preventDefault();
  setMessage(elements.characterMessage, "");
  const result = await state.client.rpc("student_update_character", {
    p_avatar_id: state.selectedAvatar,
    p_color: state.selectedColor,
    p_crown_position: state.selectedCrownPosition,
    p_crown_scale: state.selectedCrownScale
  });
  if (result.error) {
    console.error("Не удалось сохранить образ героя:", result.error);
    setMessage(
      elements.characterMessage,
      "Не удалось сохранить образ: " + (result.error.message || "неизвестная ошибка.") + " Отправь это сообщение преподавателю."
    );
    return;
  }
  state.student = result.data && result.data[0];
  if (!state.student) {
    setMessage(elements.characterMessage, "Образ сохранён, обновите страницу.", true);
    return;
  }
  state.selectedAvatar = state.student.avatar_id;
  state.selectedColor = state.student.color;
  state.selectedCrownPosition = normalizeCrownPosition(state.student.crown_position);
  state.selectedCrownScale = normalizeCrownScale(state.student.crown_scale);
  state.appearanceDirty = false;
  renderStudent();
  setMessage(elements.characterMessage, "Образ героя сохранён.", true);
}

async function savePassword(event) {
  event.preventDefault();
  const password = elements.newPassword.value;
  const repeat = elements.repeatPassword.value;
  setMessage(elements.passwordMessage, "");
  if (password.length < 8) {
    setMessage(elements.passwordMessage, "Пароль должен содержать не менее 8 символов.");
    return;
  }
  if (password !== repeat) {
    setMessage(elements.passwordMessage, "Пароли не совпадают.");
    return;
  }
  const result = await state.client.auth.updateUser({ password: password });
  if (result.error) {
    setMessage(elements.passwordMessage, "Не удалось сохранить пароль. Попробуйте другой.");
    return;
  }
  elements.newPassword.value = "";
  elements.repeatPassword.value = "";
  state.needsPasswordSetup = false;
  window.history.replaceState({}, document.title, window.location.pathname);
  await routeSession();
}

async function connect() {
  const url = String(config.supabaseUrl || "").trim();
  const key = String(config.supabasePublishableKey || config.supabaseAnonKey || "").trim();
  if (!url || !key) {
    showAuth("Сайт ещё не подключён к базе.");
    return;
  }
  try {
    const module = await import("https://esm.sh/@supabase/supabase-js@2");
    state.client = module.createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        storageKey: "les-otkrytiy-teacher-session"
      }
    });
    const linkType = authLinkType();
    state.needsPasswordSetup = linkType === "invite" || linkType === "recovery" || isAuthCallback();
    state.client.auth.onAuthStateChange(function (event) {
      if (event === "PASSWORD_RECOVERY") {
        state.needsPasswordSetup = true;
        showPasswordSetup(false);
      }
    });
    await routeSession();
    state.client
      .channel("student-cabinet")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "students" }, function (payload) {
        if (state.student && payload.new.id === state.student.id) {
          // An accessory action also updates students. Merge that fresh record
          // first instead of racing a second student_me request against inventory
          // loading; otherwise an old form snapshot could briefly return to fox.
          const previousScore = Number(state.student.score);
          state.student = { ...state.student, ...payload.new };
          HeroLevels.announce(previousScore, Number(state.student.score));
          if (!state.roomEditing && payload.new.room_layout && typeof payload.new.room_layout === "object") {
            state.roomLayout = normalizeRoomLayout(payload.new.room_layout);
          }
          if (!state.appearanceDirty) {
            state.selectedAvatar = payload.new.avatar_id;
            state.selectedColor = payload.new.color;
            state.selectedCrownPosition = normalizeCrownPosition(payload.new.crown_position);
            state.selectedCrownScale = normalizeCrownScale(payload.new.crown_scale);
          }
          renderStudent();
          Promise.all([loadAccessoryInventory(), loadShop(), loadRoomInventory(), loadRoomUpgrades()]);
        }
      })
      .subscribe();
  } catch (error) {
    console.error(error);
    showAuth("Не удалось подключиться к личному кабинету.");
  }
}

function wireEvents() {
  elements.loginForm.addEventListener("submit", signIn);
  elements.characterForm.addEventListener("submit", saveCharacter);
  elements.passwordForm.addEventListener("submit", savePassword);
  elements.avatarChoices.addEventListener("click", function (event) {
    const button = event.target.closest("[data-avatar]");
    if (!button) return;
    state.selectedAvatar = button.dataset.avatar;
    state.appearanceDirty = true;
    renderStudent();
  });
  elements.colorChoices.addEventListener("click", function (event) {
    const button = event.target.closest("[data-color]");
    if (!button) return;
    state.selectedColor = button.dataset.color;
    state.appearanceDirty = true;
    renderStudent();
  });
  elements.crownPosition.addEventListener("change", function () {
    state.selectedCrownPosition = normalizeCrownPosition(elements.crownPosition.value);
    state.appearanceDirty = true;
    renderStudent();
  });
  elements.crownScale.addEventListener("input", function () {
    state.selectedCrownScale = normalizeCrownScale(elements.crownScale.value);
    state.appearanceDirty = true;
    renderStudent();
  });
  elements.roomEditButton.addEventListener("click", toggleRoomEditing);
  elements.roomPrevious.addEventListener("click", function () { changeRoom(-1); });
  elements.roomNext.addEventListener("click", function () { changeRoom(1); });
  elements.roomInventory.addEventListener("click", function (event) {
    const button = event.target.closest("[data-room-inventory-item]");
    if (button && state.roomEditing) placeInventoryItem(button.dataset.roomInventoryItem);
  });
  elements.roomStage.addEventListener("pointerdown", startRoomDrag);
  elements.roomStage.addEventListener("pointermove", moveRoomDrag);
  elements.roomStage.addEventListener("pointerup", endRoomDrag);
  elements.roomStage.addEventListener("pointercancel", endRoomDrag);
  elements.roomStage.addEventListener("keydown", function (event) {
    if (!state.roomEditing || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    const item = event.target.closest("[data-room-item]");
    if (!item) return;
    const itemId = item.dataset.roomItem;
    state.roomSelectedId = itemId;
    const position = roomPosition(itemId);
    const step = event.shiftKey ? 4 : 1;
    if (event.key === "ArrowLeft") position.x -= step;
    if (event.key === "ArrowRight") position.x += step;
    if (event.key === "ArrowUp") position.y += step;
    if (event.key === "ArrowDown") position.y -= step;
    event.preventDefault();
    updateRoomPosition(itemId, position.x, position.y);
  });
  elements.roomItemScale.addEventListener("input", function () {
    if (state.roomEditing && state.roomSelectedId) {
      updateRoomScale(state.roomSelectedId, Number(elements.roomItemScale.value) / 100);
    }
  });
  elements.roomItemRotation.addEventListener("input", function () {
    if (state.roomEditing && state.roomSelectedId) {
      const degrees = Number(elements.roomItemRotation.value);
      elements.roomItemRotationNumber.value = String(degrees);
      updateRoomRotation(state.roomSelectedId, degrees);
    }
  });
  elements.roomItemRotationNumber.addEventListener("change", function () {
    if (!state.roomEditing || !state.roomSelectedId) return;
    const degrees = Math.round(clampRoomValue(elements.roomItemRotationNumber.value, -180, 180, 0));
    elements.roomItemRotation.value = String(degrees);
    elements.roomItemRotationNumber.value = String(degrees);
    updateRoomRotation(state.roomSelectedId, degrees);
  });
  elements.roomItemColor.addEventListener("input", function () {
    if (!state.roomEditing || !state.roomSelectedId) return;
    const current = roomPosition(state.roomSelectedId);
    updateRoomItem(state.roomSelectedId, {
      x: current.x, y: current.y, scale: current.scale, rotation: current.rotation,
      surface: current.surface, color: elements.roomItemColor.value
    });
    applyRoomLayout();
  });
  elements.roomItemEditor.addEventListener("click", function (event) {
    const swatch = event.target.closest("[data-room-color]");
    if (!swatch || !state.roomEditing || !state.roomSelectedId) return;
    elements.roomItemColor.value = swatch.dataset.roomColor;
    elements.roomItemColor.dispatchEvent(new Event("input", { bubbles: true }));
  });
  elements.roomItemSurface.addEventListener("change", function () {
    if (!state.roomEditing || !state.roomSelectedId) return;
    const current = roomPosition(state.roomSelectedId);
    const surface = elements.roomItemSurface.value === "wall" ? "wall" : "floor";
    const currentBounds = ROOM_LAYOUT_BOUNDS[current.surface];
    const nextBounds = ROOM_LAYOUT_BOUNDS[surface];
    const relativeY = Math.max(0, Math.min(1,
      (current.y - currentBounds.yMin) / (currentBounds.yMax - currentBounds.yMin)
    ));
    const y = nextBounds.yMin + relativeY * (nextBounds.yMax - nextBounds.yMin);
    const roomItem = elements.roomStage.querySelector('[data-room-item="' + state.roomSelectedId + '"]');
    if (roomItem) roomItem.classList.add("is-changing-surface");
    updateRoomItem(state.roomSelectedId, {
      x: current.x, y: y, scale: current.scale,
      rotation: current.rotation, surface: surface, color: current.color
    });
    applyRoomLayout();
    if (roomItem) window.setTimeout(function () { roomItem.classList.remove("is-changing-surface"); }, 420);
  });
  elements.roomItemEditor.addEventListener("click", function (event) {
    if (event.target.closest("#roomItemRemove")) {
      removeSelectedRoomItem();
      return;
    }
    const button = event.target.closest("[data-room-scale], [data-room-rotate]");
    if (!button || !state.roomSelectedId) return;
    const current = roomPosition(state.roomSelectedId);
    if (button.dataset.roomScale) {
      const delta = button.dataset.roomScale === "increase" ? 0.05 : -0.05;
      updateRoomScale(state.roomSelectedId, current.scale + delta);
      return;
    }
    const delta = button.dataset.roomRotate === "increase" ? 1 : -1;
    updateRoomRotation(state.roomSelectedId, current.rotation + delta);
  });
  elements.shopList.addEventListener("click", function (event) {
    const upgrade = event.target.closest("[data-buy-room-upgrade]");
    if (upgrade && !upgrade.disabled) buyRoomUpgrade(upgrade.dataset.buyRoomUpgrade, Number(upgrade.dataset.level));
    const button = event.target.closest("[data-buy-shop-item]");
    if (button && !button.disabled) buyShopItem(button.dataset.buyShopItem);
    const customButton = event.target.closest("[data-request-custom-accessory]");
    if (customButton && !customButton.disabled) openCustomAccessoryDialog(customButton.dataset.requestCustomAccessory);
  });
  elements.shopTabs.addEventListener("click", function (event) {
    const tab = event.target.closest("[data-shop-category]");
    if (!tab) return;
    state.activeShopCategory = tab.dataset.shopCategory;
    renderShop(state.shopItems);
  });
  elements.accessoryEditor.addEventListener("click", function (event) {
    const button = event.target.closest("[data-equip-slot]");
    if (button && !button.disabled) equipAccessory(button.dataset.equipSlot, button.dataset.equipItem || null);
  });
  elements.signOut.addEventListener("click", async function () {
    await state.client.auth.signOut({ scope: "local" });
    showAuth("Вы вышли из личного кабинета.");
  });
  elements.changePassword.addEventListener("click", function () {
    showPasswordSetup(false);
  });
  elements.customAccessoryFile.addEventListener("change", previewCustomAccessoryFile);
  elements.customAccessoryForm.addEventListener("submit", submitCustomAccessory);
  elements.closeCustomAccessory.addEventListener("click", closeCustomAccessoryDialog);
  elements.cancelCustomAccessory.addEventListener("click", closeCustomAccessoryDialog);
  elements.customAccessoryDialog.addEventListener("close", function () {
    if (state.customAccessoryItem) closeCustomAccessoryDialog();
  });
  document.addEventListener("visibilitychange", function () {
    if (!state.student || state.roomEditing) return;
    if (document.hidden) {
      stopRoomHeroBehavior();
      return;
    }
    startRoomHeroBehavior();
  });
}

function start() {
  const title = config.classTitle || "Лес открытий";
  document.title = "Личный кабинет · " + title;
  elements.classTitle.textContent = title;
  wireEvents();
  connect();
}

start();
