"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { whatsappLink, type PhoneContact } from "@/lib/contacts";
import { SECTION_META } from "@/lib/nav";
import { scrollToSection } from "@/lib/scroll";
import { SECTION_IDS, type SectionId } from "@/lib/translations";
import { WhatsAppIcon } from "./BrandIcons";
import { Cloud, Sun } from "./decor/Shapes";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";
import { LogoMark } from "./Logo";

type Props = {
  open: boolean;
  active: SectionId | null;
  onClose: () => void;
  phones: readonly PhoneContact[];
};

/** Полноэкранное мобильное меню: цветные плитки разделов, язык и быстрые контакты. */
export function MobileMenu({ open, active, onClose, phones }: Props) {
  const { t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Блокировка прокрутки страницы, Escape, фокус внутри меню.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Меню нужно только на узких экранах: при повороте/расширении закрываем.
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && onClose();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      html.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, onClose]);

  const go = (e: React.MouseEvent, id: SectionId) => {
    e.preventDefault();
    onClose();
    // Ждём кадр, чтобы снялась блокировка прокрутки.
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.header.menu}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-gradient-to-b from-sky-soft via-white to-sun-soft xl:hidden"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Декор */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <Sun className="absolute -top-10 -right-10 size-40 opacity-80" />
            <Cloud className="absolute top-24 -left-10 w-36 animate-drift opacity-90" />
            <Cloud className="absolute bottom-24 -right-8 w-32 animate-drift-slow opacity-80" />
          </div>

          <div className="relative flex h-16 shrink-0 items-center gap-3 px-4 sm:h-[72px] sm:px-7">
            <LogoMark className="size-10 sm:size-11" />
            <span className="min-w-0 truncate text-[15px] font-black text-ink sm:text-lg">{t.common.name}</span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.header.closeMenu}
              className="ml-auto grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-ink shadow-soft ring-1 ring-sky-light"
            >
              <X className="size-6" strokeWidth={2.6} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t.header.menu} className="relative mx-auto w-full max-w-xl flex-1 px-4 pt-2 pb-6 sm:px-7">
            <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {SECTION_IDS.map((id, i) => {
                const { icon: Icon, tile } = SECTION_META[id];
                const isActive = active === id || (id === "home" && active === null);
                return (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.04 + i * 0.03, duration: 0.3 }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={(e) => go(e, id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-14 items-center gap-3 rounded-2xl bg-white/90 p-2.5 pr-3 text-[15px] leading-tight font-extrabold text-ink shadow-soft ring-2 transition-transform active:scale-[0.98] ${
                        isActive ? "ring-sun" : "ring-transparent"
                      }`}
                    >
                      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tile}`}>
                        <Icon className="size-5" strokeWidth={2.4} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 hyphens-auto break-words">{t.nav[id]}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-white/80 p-3 shadow-soft">
              <span className="text-sm font-bold text-ink-soft">{t.header.langLabel}</span>
              <LanguageSwitcher id="menu" />
            </div>

            <div className="mt-4 grid gap-2.5">
              <a href={whatsappLink(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
                <WhatsAppIcon className="size-5" />
                {t.contacts.whatsapp}
              </a>
              <div className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2">
                {phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-ghost w-full !px-3 text-[15px]">
                    <Phone className="size-4" strokeWidth={2.6} aria-hidden="true" />
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
