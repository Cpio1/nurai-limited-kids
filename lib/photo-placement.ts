/**
 * Где какое фото показывается. id — имя файла в public/images/gallery без расширения.
 * Подписи (alt) на двух языках — в lib/translations.ts → photos.
 *
 * focus — CSS object-position: какая часть кадра остаётся видимой, если фото обрезается
 * под форму карточки (лица детей, главный предмет). Во весь экран фото открывается целиком.
 */
export const PHOTO_FOCUS: Record<string, string> = {
  "main-page": "45% 62%",
  "group-room": "50% 55%",
  "group-room-corner": "45% 55%",
  "parents-corner": "50% 45%",
  "fine-motor-materials": "50% 55%",
  "sports-equipment": "50% 65%",
  "logic-blocks": "50% 62%",
  "locker-room": "50% 48%",
  "teaching-kits": "50% 50%",
  "head-office": "50% 60%",
  "autumn-crafts": "50% 50%",
  "role-play": "50% 35%",
  "matching-game": "50% 40%",
  "medical-room": "50% 60%",
  "dance-performance": "50% 68%",
  "learning-materials": "50% 60%",
};

export const PLACEMENT = {
  hero: "main-page",
  about: "group-room",
  /** Пищеблок: положите public/images/gallery/food.jpg и выполните npm run photos:convert. */
  nutrition: "food",
  groups: ["group-room-corner", "locker-room"],
  education: ["role-play", "matching-game", "learning-materials", "fine-motor-materials", "teaching-kits"],
  /** Кружки: первый список — к блоку «Кружки», второй — к «Дополнительным занятиям». */
  clubs: [["dance-performance", "autumn-crafts"], ["logic-blocks"]],
  infrastructure: ["medical-room", "head-office", "sports-equipment"],
  /** Порядок в галерее. Фото, которых здесь нет, добавляются в конец автоматически. */
  gallery: [
    "main-page",
    "group-room",
    "dance-performance",
    "role-play",
    "logic-blocks",
    "autumn-crafts",
    "matching-game",
    "group-room-corner",
    "medical-room",
    "teaching-kits",
    "learning-materials",
    "locker-room",
    "sports-equipment",
    "fine-motor-materials",
    "head-office",
    "parents-corner",
  ],
} as const;
