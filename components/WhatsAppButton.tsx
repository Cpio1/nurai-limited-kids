"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/contacts";
import { WhatsAppIcon } from "./BrandIcons";
import { useLanguage } from "./LanguageProvider";

const SEEN_KEY = "nurai-wa-hint";

/**
 * Плавающая кнопка WhatsApp: «дышащие» кольца, покачивание и облачко-подсказка,
 * которое появляется один раз за визит и само прячется.
 */
export function WhatsAppButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [hint, setHint] = useState(false);

  // Кнопка появляется после небольшой прокрутки, чтобы не спорить с кнопками главного экрана.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!visible) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen) return;
    const show = window.setTimeout(() => setHint(true), 1200);
    const hide = window.setTimeout(() => dismiss(), 9000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [visible]);

  function dismiss() {
    setHint(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wa"
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="fixed right-4 bottom-4 z-40 flex items-end gap-2 sm:right-6 sm:bottom-6"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <AnimatePresence>
            {hint && (
              <motion.div
                initial={{ opacity: 0, x: 12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.9 }}
                className="relative mb-2 flex max-w-[calc(100vw-7rem)] items-center gap-2 rounded-[1.25rem] rounded-br-md bg-white py-2.5 pr-2 pl-4 text-sm font-extrabold text-ink shadow-lift ring-1 ring-sky-light sm:max-w-xs sm:text-[15px]"
              >
                <span>{t.whatsapp.bubble}</span>
                <button type="button" onClick={dismiss} aria-label={t.whatsapp.hide} className="grid size-8 shrink-0 place-items-center rounded-full text-ink-soft hover:bg-sky-soft">
                  <X className="size-4" strokeWidth={2.8} aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <a
            href={whatsappLink(t.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsapp.label}
            onClick={dismiss}
            className="group relative grid size-16 shrink-0 place-items-center"
          >
            <span aria-hidden="true" className="absolute inset-0 animate-ping-soft rounded-full bg-wa" />
            <span aria-hidden="true" className="absolute inset-0 animate-ping-soft rounded-full bg-wa [animation-delay:1.3s]" />
            <span className="relative grid size-16 place-items-center rounded-full bg-gradient-to-br from-[#3ee27f] to-wa-deep text-white shadow-[0_4px_0_#0b6b37,0_16px_30px_-10px_rgb(18_140_74/0.7)] ring-4 ring-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
              <WhatsAppIcon className="size-8" />
            </span>
            {/* Солнышко-бейдж */}
            <span aria-hidden="true" className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-sun text-[13px] shadow-soft ring-2 ring-white">
              ☀
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
