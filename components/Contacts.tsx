"use client";

import { MapPin, MapPinned, Navigation, Phone, PhoneCall } from "lucide-react";
import { contacts, whatsappLink } from "@/lib/contacts";
import { WhatsAppIcon } from "./BrandIcons";
import { Bird, Cloud, Sun } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contacts() {
  const { t } = useLanguage();

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section-pad relative isolate overflow-hidden bg-gradient-to-b from-sky-soft to-[#d3ecff]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Sun className="absolute -top-14 -left-14 size-44 opacity-90 lg:size-56" />
        <Cloud className="absolute top-16 -right-10 w-44 animate-drift-slow" />
        <Bird className="absolute top-[20%] right-[22%] hidden w-8 animate-float opacity-60 md:block" />
      </div>

      <div className="container-page">
        <SectionHeading id="contacts" eyebrow={t.contacts.eyebrow} title={t.contacts.title} lead={t.contacts.lead} icon={PhoneCall} tone="sun" />

        <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:gap-6">
          {/* Карточка контактов */}
          <Reveal className="card flex flex-col p-5 sm:p-7">
            <div className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-peach-soft text-peach-deep">
                <MapPin className="size-6" strokeWidth={2.3} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-black tracking-wider text-ink-soft uppercase">{t.contacts.addressLabel}</p>
                <p className="mt-1 text-base leading-snug font-extrabold text-ink sm:text-lg">{t.contacts.address}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky-soft text-sky-deep">
                <Phone className="size-6" strokeWidth={2.3} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-black tracking-wider text-ink-soft uppercase">{t.contacts.phonesLabel}</p>
                <ul className="mt-1 space-y-1">
                  {contacts.phones.map((p) => (
                    <li key={p.tel}>
                      <a href={`tel:${p.tel}`} className="text-xl font-black whitespace-nowrap text-ink transition-colors hover:text-sky-deep sm:text-2xl">
                        {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:mt-auto lg:pt-7">
              <a href={`tel:${contacts.phones[0].tel}`} className="btn btn-sun w-full">
                <PhoneCall className="size-5" strokeWidth={2.5} aria-hidden="true" />
                {t.contacts.call}
              </a>
              <a href={whatsappLink(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
                <WhatsAppIcon className="size-5" />
                WhatsApp
              </a>
              <a href={`tel:${contacts.phones[1].tel}`} className="btn btn-ghost w-full sm:col-span-2">
                <Phone className="size-5" strokeWidth={2.5} aria-hidden="true" />
                {t.contacts.call}: {contacts.phones[1].display}
              </a>
            </div>
          </Reveal>

          {/* Карта 2GIS */}
          <Reveal delay={0.1} className="card relative min-h-[300px] overflow-hidden p-2 sm:min-h-[380px]">
            {contacts.map.embedUrl ? (
              <iframe
                src={contacts.map.embedUrl}
                title={t.contacts.mapTitle}
                loading="lazy"
                className="h-full min-h-[284px] w-full rounded-[1.4rem] border-0 sm:min-h-[364px]"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <MapPlaceholder title={t.contacts.mapTitle} text={t.contacts.mapText} cta={t.contacts.openMap} address={t.contacts.address} />
            )}
            {contacts.map.embedUrl && (
              <a href={contacts.map.link} target="_blank" rel="noopener noreferrer" className="btn btn-sky absolute right-4 bottom-4 !min-h-11 !px-4 text-sm">
                <Navigation className="size-4" strokeWidth={2.6} aria-hidden="true" />
                {t.contacts.openMap}
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Иллюстрированная «карта» с кнопкой «Открыть в 2GIS» — пока не задан contacts.map.embedUrl. */
function MapPlaceholder({ title, text, cta, address }: { title: string; text: string; cta: string; address: string }) {
  return (
    <a
      href={contacts.map.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full min-h-[284px] w-full flex-col items-center justify-center overflow-hidden rounded-[1.4rem] bg-[#eaf6e9] p-5 text-center sm:min-h-[364px]"
    >
      {/* стилизованные кварталы и улицы */}
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 600 400">
        <rect width="600" height="400" fill="#eef7ec" />
        <g fill="#dbeed6">
          <rect x="20" y="20" width="150" height="90" rx="14" />
          <rect x="200" y="20" width="120" height="90" rx="14" />
          <rect x="430" y="20" width="150" height="120" rx="14" />
          <rect x="20" y="150" width="110" height="110" rx="14" />
          <rect x="20" y="300" width="200" height="80" rx="14" />
          <rect x="430" y="180" width="150" height="80" rx="14" />
          <rect x="360" y="300" width="220" height="80" rx="14" />
        </g>
        <circle cx="260" cy="210" r="46" fill="#c9e8c2" />
        <path d="M0 130h600M0 280h600M180 0v400M350 0v400" stroke="#fff" strokeWidth="22" />
        <path d="M0 130h600M0 280h600M180 0v400M350 0v400" stroke="#ffe9a8" strokeWidth="4" strokeDasharray="14 12" />
        <path d="M390 0c-20 120 40 220 0 400" stroke="#b6ddf7" strokeWidth="16" fill="none" opacity=".8" />
      </svg>
      <span className="relative grid size-16 place-items-center rounded-full bg-peach-deep text-white shadow-lift transition-transform duration-300 group-hover:-translate-y-1">
        <MapPinned className="size-8" strokeWidth={2.2} aria-hidden="true" />
        <span className="absolute inset-0 -z-10 animate-ping-soft rounded-full bg-peach" />
      </span>
      <span className="relative mt-4 max-w-sm rounded-2xl bg-white/95 px-5 py-4 shadow-soft">
        <span className="block text-base font-black text-ink">{title}</span>
        <span className="mt-1 block text-sm leading-snug font-semibold text-ink-soft">{address}</span>
        <span className="mt-1 block text-[13px] text-ink-soft">{text}</span>
      </span>
      <span className="btn btn-sky relative mt-4 !min-h-12">
        <Navigation className="size-5" strokeWidth={2.5} aria-hidden="true" />
        {cta}
      </span>
    </a>
  );
}
