"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_LANG, LANG_STORAGE_KEY, LANGS, dictionaries, type Dictionary, type Lang } from "@/lib/translations";

type LanguageContextValue = { lang: Lang; t: Dictionary; setLang: (lang: Lang) => void };

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return stored && (LANGS as string[]).includes(stored) ? (stored as Lang) : null;
  } catch {
    return null;
  }
}

/**
 * Язык меняется только по нажатию пользователя. Никакой геолокации и настроек браузера:
 * по умолчанию — русский, выбранный язык хранится в localStorage.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== DEFAULT_LANG) setLangState(stored);
    // Сохранённый язык применён — показываем страницу (см. скрипт в layout.tsx).
    requestAnimationFrame(() => document.documentElement.classList.remove("lang-pending"));
  }, []);

  useEffect(() => {
    const t = dictionaries[lang];
    document.documentElement.lang = t.meta.htmlLang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* приватный режим — язык просто не запомнится */
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return (
    <LanguageContext.Provider value={value}>
      {/* React 19 поднимает <title> в <head>; заголовок вкладки меняется вместе с языком. */}
      <title>{value.t.meta.title}</title>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
