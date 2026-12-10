"use client";

import { ArrowUp, MapPin, Phone } from "lucide-react";
import { contacts, whatsappLink } from "@/lib/contacts";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import { SECTION_IDS } from "@/lib/translations";
import { WhatsAppIcon } from "./BrandIcons";
import { Cloud, Star } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { LogoMark } from "./Logo";

const YEAR = process.env.NEXT_PUBLIC_BUILD_YEAR || String(new Date().getFullYear());

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative isolate overflow-hidden bg-sky-deep text-white">
      {/* Холмы-переход от контактов */}
      <div aria-hidden="true" className="bg-[#d3ecff] leading-[0]">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-10 w-full sm:h-16">
          <path d="M0 60c160-40 320-50 480-24s300 40 460 16 340-50 500-20v58H0Z" fill="#5ab8f5" opacity=".55" />
          <path d="M0 78c200-34 420-38 640-12s420 26 560 6 180-14 240-10v28H0Z" fill="#1d679f" />
        </svg>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="absolute top-24 -right-10 w-40 opacity-10" />
        <Star className="absolute top-28 right-[30%] hidden size-5 animate-twinkle opacity-70 lg:block" />
      </div>

      <div className="container-page grid gap-10 pt-8 pb-10 sm:pt-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.1fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-12" lazy />
            <p className="leading-tight">
              <span className="block text-xs font-extrabold tracking-[0.08em] text-sky-light uppercase">
                {t.common.label}
              </span>
              <span className="block text-xl font-black">{t.common.name}</span>
            </p>
          </div>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/90">{t.footer.about}</p>
        </div>

        <nav aria-label={t.footer.sections}>
          <p className="text-sm font-black tracking-wider text-sun uppercase">{t.footer.sections}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className="inline-block py-0.5 text-[15px] font-semibold text-white/90 transition-colors hover:text-sun"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-1">
          <p className="text-sm font-black tracking-wider text-sun uppercase">{t.footer.contacts}</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-sun" strokeWidth={2.3} aria-hidden="true" />
              <span className="text-white/90">{t.contacts.address}</span>
            </li>
            {contacts.phones.map((p) => (
              <li key={p.tel} className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-sun" strokeWidth={2.3} aria-hidden="true" />
                <a href={`tel:${p.tel}`} className="font-extrabold whitespace-nowrap hover:text-sun">
                  {p.display}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <WhatsAppIcon className="size-5 shrink-0 text-sun" />
              <a href={whatsappLink(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" className="font-extrabold hover:text-sun">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 pb-24 text-center text-sm text-white/80 sm:flex-row sm:pb-5 sm:text-left">
          <p>
            © {YEAR} {[t.common.orgPrefix, t.common.name, t.common.orgSuffix].filter(Boolean).join(" ")}. {t.footer.rights}
          </p>
          <button type="button" onClick={scrollToTop} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-extrabold text-white transition-colors hover:bg-white/20 sm:mr-20">
            <ArrowUp className="size-4" strokeWidth={2.8} aria-hidden="true" />
            {t.footer.toTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
