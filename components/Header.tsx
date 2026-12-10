"use client";

import { Menu } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { contacts, whatsappLink } from "@/lib/contacts";
import { scrollToSection } from "@/lib/scroll";
import { HEADER_NAV, SECTION_IDS } from "@/lib/translations";
import { WhatsAppIcon } from "./BrandIcons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";
import { LogoMark } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { useActiveSection } from "./useActiveSection";

const ALL_SECTIONS = [...SECTION_IDS];

export function Header() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(ALL_SECTIONS);

  // Реальная высота шапки → --header-h: якоря открываются чуть ниже неё на любом экране.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => document.documentElement.style.setProperty("--header-h", `${Math.round(el.getBoundingClientRect().height)}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Переход по ссылке с якорем (#groups): после загрузки шрифтов уточняем позицию под шапкой.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || !document.getElementById(id)) return;
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (cancelled) return;
      const el = document.getElementById(id);
      const css = getComputedStyle(document.documentElement);
      const offset = (parseFloat(css.getPropertyValue("--header-h")) || 0) + (parseFloat(css.getPropertyValue("--anchor-gap")) || 0);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "auto" });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    burgerRef.current?.focus({ preventScroll: true });
  }, []);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-sun px-5 py-3 font-extrabold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.common.skip}
      </a>
      <header
        ref={ref}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled || menuOpen ? "bg-white/90 shadow-[0_8px_30px_-18px_rgb(29_103_159/0.45)] backdrop-blur-md" : "bg-white/55 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center gap-3 px-4 sm:h-[72px] sm:px-7">
          <a href="#home" onClick={(e) => go(e, "home")} className="group flex min-w-0 items-center gap-2 rounded-2xl sm:gap-2.5">
            <LogoMark className="size-9 shrink-0 transition-transform duration-500 group-hover:rotate-[20deg] min-[380px]:size-10 sm:size-11" />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="hidden truncate text-[10.5px] font-extrabold tracking-[0.08em] text-sky-deep uppercase min-[380px]:block sm:text-[11px]">
                {t.common.label}
              </span>
              <span className="text-[14px] leading-[1.1] font-black text-ink min-[380px]:mt-1 min-[380px]:truncate min-[380px]:text-[15px] min-[380px]:leading-none sm:text-lg">{t.common.name}</span>
            </span>
          </a>

          <nav aria-label={t.header.menu} className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {HEADER_NAV.map((id) => {
                const isActive = active === id || (id === "home" && active === null);
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => go(e, id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative block rounded-full px-2.5 py-2 text-[15px] font-bold transition-colors ${
                        isActive ? "bg-sun-soft text-ink" : "text-ink-soft hover:bg-sky-soft hover:text-ink"
                      }`}
                    >
                      {t.nav[id]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 min-[380px]:gap-2 xl:ml-3">
            <LanguageSwitcher />
            <a
              href={whatsappLink(t.whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa hidden !min-h-11 !px-4 sm:inline-flex xl:!px-3 2xl:!px-4"
              aria-label={`${t.header.contact} — WhatsApp`}
            >
              <WhatsAppIcon className="size-5" />
              <span className="xl:hidden 2xl:inline">{t.header.contact}</span>
            </a>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.header.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-2xl bg-sun text-ink shadow-[0_3px_0_#e0a40f] transition-transform active:translate-y-0.5 xl:hidden"
            >
              <Menu className="size-6" strokeWidth={2.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        active={active}
        onClose={closeMenu}
        phones={contacts.phones}
      />
    </>
  );
}
