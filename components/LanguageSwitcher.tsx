"use client";

import { motion } from "framer-motion";
import { LANGS, type Lang } from "@/lib/translations";
import { useLanguage } from "./LanguageProvider";

const LABELS: Record<Lang, string> = { ru: "RU", kz: "KZ" };
const NAMES: Record<Lang, string> = { ru: "Русский", kz: "Қазақша" };

/** Переключатель RU / KZ с «солнечным» бегунком. Язык меняется только по нажатию. */
export function LanguageSwitcher({ id = "header", className = "" }: { id?: string; className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t.header.langLabel} className={`relative flex rounded-full bg-sky-soft p-1 ring-1 ring-sky-light ${className}`}>
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            lang={l === "kz" ? "kk" : "ru"}
            aria-pressed={active}
            title={NAMES[l]}
            onClick={() => setLang(l)}
            className={`relative z-10 min-w-10 rounded-full px-2.5 py-2 min-[380px]:min-w-11 min-[380px]:px-3 text-sm font-black tracking-wide transition-colors ${
              active ? "text-ink" : "text-sky-deep hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-thumb-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-sun shadow-[0_2px_0_#e0a40f]"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            {/* Невидимая подпись для экранных дикторов. Системный шрифт — чтобы на русской версии
                из-за букв «Қ» в слове «Қазақша» браузер не скачивал казахский набор Nunito. */}
            <span className="sr-only font-[system-ui]">{NAMES[l]} </span>
            <span aria-hidden="true">{LABELS[l]}</span>
          </button>
        );
      })}
    </div>
  );
}
