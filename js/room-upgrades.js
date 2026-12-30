// Original illustrations for the three fixed items in the main room.
export const ROOM_UPGRADE_ITEMS = [
  { id: "bed", title: "Кровать", names: ["Матрас", "Уютная кровать", "Кровать-люкс"] },
  { id: "computer", title: "Рабочее место", names: ["Старый ПК", "Современное рабочее место", "Премиум-станция"] },
  { id: "chair", title: "Кресло", names: ["Табуретка", "Офисное кресло", "Эргономичное кресло"] }
];

export function roomUpgradeArt(id, level) {
  const premium = Number(level) === 3;
  const wood = premium ? "#574367" : "#936340";
  const edge = premium ? "#30283e" : "#62442f";
  const fabric = premium ? "#765ab5" : "#4e9a98";
  const light = premium ? "#d9b6ff" : "#a8ded1";
  const trim = premium ? "#f5c96d" : "#e2b875";
  const wrap = (box, content) => '<svg viewBox="' + box + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="room-upgrade-art">' + content + '</svg>';
  if (id === "bed") {
    const head = premium
      ? '<path d="M13 57 V17 Q13 9 23 9 H58 Q67 9 67 18 V62" fill="' + fabric + '" stroke="' + edge + '" stroke-width="4"/><path d="M22 18 L57 18 M25 23 V42 M39 23 V42 M53 23 V42" stroke="' + light + '" stroke-width="2"/><circle cx="25" cy="33" r="2" fill="' + trim + '"/><circle cx="39" cy="33" r="2" fill="' + trim + '"/><circle cx="53" cy="33" r="2" fill="' + trim + '"/>'
      : '<path d="M13 61 V25 Q13 20 19 20 H62 V61" fill="' + wood + '" stroke="' + edge + '" stroke-width="4"/><path d="M23 27 H55 M23 34 H55" stroke="' + trim + '" stroke-width="3"/>';
    return wrap("0 0 200 100", head +
      '<path d="M18 72 V94 M174 72 V94" stroke="' + edge + '" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M13 63 L42 44 H178 L190 63 V80 H13Z" fill="' + wood + '" stroke="' + edge + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M18 58 L44 39 H173 L187 59 L160 70 H18Z" fill="#f3e7d4" stroke="' + edge + '" stroke-width="2"/>' +
      '<path d="M68 40 H173 L186 59 L159 70 H65Z" fill="' + fabric + '" stroke="' + edge + '" stroke-width="2"/>' +
      '<path d="M77 46 H166 M73 53 H171 M70 60 H174" stroke="' + light + '" stroke-width="2" opacity=".8"/>' +
      '<path d="M25 51 L43 42 Q55 39 66 44 L57 54 Q39 60 25 55Z" fill="#fff5df" stroke="#c6a988" stroke-width="2"/>' +
      '<path d="M15 74 H188" stroke="' + trim + '" stroke-width="3"/>' +
      (premium ? '<path d="M21 82 H181" stroke="' + trim + '" stroke-width="2" stroke-dasharray="4 4"/>' : ""));
  }
  if (id === "chair") {
    return wrap("0 0 80 110",
      '<path d="M40 72 V94 M40 94 L14 101 M40 94 L64 101 M40 94 L40 105" fill="none" stroke="' + edge + '" stroke-width="5" stroke-linecap="round"/>' +
      '<g fill="' + edge + '"><circle cx="13" cy="102" r="4"/><circle cx="65" cy="102" r="4"/><circle cx="40" cy="105" r="4"/></g>' +
      '<path d="M18 62 L15 24 Q16 10 29 8 H50 Q63 10 64 24 L60 62Z" fill="' + fabric + '" stroke="' + edge + '" stroke-width="4"/>' +
      '<path d="M24 24 Q40 17 56 24 L53 52 H27Z" fill="' + light + '" opacity=".65"/>' +
      (premium ? '<path d="M28 10 Q40 2 52 10 L50 20 H30Z M26 37 L32 48 H48 L54 37" fill="' + fabric + '" stroke="' + trim + '" stroke-width="2"/>' : '<path d="M24 32 H56 M25 42 H55" stroke="' + fabric + '" stroke-width="2"/>') +
      '<path d="M14 54 L10 70 M66 54 L70 70" stroke="' + edge + '" stroke-width="4"/><path d="M8 54 H22 M58 54 H72" stroke="' + edge + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M13 65 Q40 57 67 65 L64 76 Q40 83 16 76Z" fill="' + fabric + '" stroke="' + edge + '" stroke-width="3"/><path d="M19 68 Q40 63 61 68" stroke="' + light + '" stroke-width="3" fill="none"/>');
  }
  if (id === "computer") {
    return wrap("0 0 200 150",
      '<path d="M19 100 V145 M32 105 V141 M169 104 V143 M181 99 V144" stroke="' + edge + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M8 94 L28 82 H181 L193 96 L178 108 H8Z" fill="' + wood + '" stroke="' + edge + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M12 96 H190" stroke="' + trim + '" stroke-width="3"/>' +
      '<path d="M74 75 V88 M60 89 H90" stroke="' + edge + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="22" y="12" width="103" height="66" rx="' + (premium ? 5 : 8) + '" fill="' + edge + '" stroke="' + trim + '" stroke-width="2"/>' +
      '<rect x="27" y="17" width="93" height="55" rx="3" fill="#203d55"/><path d="M29 61 L50 40 L64 50 L82 26 L117 55 V70 H29Z" fill="' + fabric + '"/><path d="M31 62 L50 43 L64 52 L82 30 L115 56" fill="none" stroke="' + light + '" stroke-width="2"/><circle cx="103" cy="29" r="5" fill="' + trim + '"/>' +
      '<rect x="139" y="29" width="32" height="56" rx="4" fill="' + edge + '" stroke="' + trim + '" stroke-width="2"/>' +
      '<circle cx="155" cy="45" r="8" fill="' + fabric + '" stroke="' + light + '" stroke-width="2"/><circle cx="155" cy="65" r="8" fill="' + fabric + '" stroke="' + light + '" stroke-width="2"/>' +
      '<path d="M27 89 L35 83 H104 L111 90 L105 94 H27Z" fill="#eee5d9" stroke="' + edge + '" stroke-width="2"/><path d="M35 86 H101 M38 89 H102" stroke="' + fabric + '" stroke-width="1.5"/><ellipse cx="121" cy="89" rx="6" ry="3" fill="' + light + '" stroke="' + edge + '"/>' +
      (premium ? '<path d="M130 18 H136 V72 H130Z" fill="#203d55" stroke="' + trim + '"/><path d="M132 24 V65" stroke="' + light + '" stroke-width="2"/><path d="M143 79 H166" stroke="' + light + '" stroke-width="2"/>' : ""));
  }
  return "";
}

export const ROOM_UPGRADE_PRICES = { bed: [0, 25, 60], computer: [0, 30, 75], chair: [0, 20, 50] };
