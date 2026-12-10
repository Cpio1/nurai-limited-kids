import type { Lang } from "./translations";

/**
 * Документы детского сада. Пока список пуст — на сайте показывается аккуратная заглушка.
 *
 * Чтобы добавить документ, допишите объект в массив:
 *   {
 *     title: { ru: "Лицензия", kz: "Лицензия" },
 *     note: { ru: "PDF, Google Drive", kz: "PDF, Google Drive" },   // необязательно
 *     url: "https://drive.google.com/…",                             // Google Drive, Облако Mail.ru и т.п.
 *   }
 * Файл можно положить и в проект: public/docs/license.pdf → url: "/docs/license.pdf".
 */
export type DocumentLink = {
  title: Record<Lang, string>;
  note?: Record<Lang, string>;
  url: string;
};

export const documents: DocumentLink[] = [];
