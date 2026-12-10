/** Контактные данные детского сада — только подтверждённые сведения. */

export type PhoneContact = {
  /** Как показывать на сайте. */
  display: string;
  /** Для ссылки tel: (международный формат). */
  tel: string;
};

export const contacts = {
  phones: [
    { display: "8 701 143 82 84", tel: "+77011438284" },
    { display: "8 778 111 52 70", tel: "+77781115270" },
  ] satisfies PhoneContact[],
  /**
   * Номер для WhatsApp (только цифры, с кодом страны).
   * Если WhatsApp подключён к другому номеру — замените здесь.
   */
  whatsapp: "77011438284",
  /**
   * Instagram не указан — блок скрыт. Чтобы показать, впишите адрес профиля,
   * например "https://instagram.com/nurai_limited".
   */
  instagram: "",
  map: {
    /** Поиск адреса в 2GIS: открывается в приложении или на сайте 2GIS. */
    link: "https://2gis.kz/almaty/search/" + encodeURIComponent("проспект Ермека Серкебаева, 9"),
    /**
     * Встроенная карта (iframe). Пусто — показывается иллюстрированный блок с кнопкой «Открыть в 2GIS».
     * Чтобы встроить карту: 2GIS → карточка организации → «Поделиться» → «Виджет на сайт» → скопируйте src из кода.
     */
    embedUrl: "",
  },
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${contacts.whatsapp}?text=${encodeURIComponent(message)}`;
}
