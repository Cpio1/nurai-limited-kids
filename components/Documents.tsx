"use client";

import { ExternalLink, FileText, FolderOpen, Phone } from "lucide-react";
import { contacts, whatsappLink } from "@/lib/contacts";
import { documents } from "@/lib/documents";
import { asset } from "@/lib/asset";
import { WhatsAppIcon } from "./BrandIcons";
import { Sparkle } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Documents() {
  const { t, lang } = useLanguage();

  return (
    <section id="documents" aria-labelledby="documents-title" className="section-pad relative isolate overflow-hidden bg-sun-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Sparkle className="absolute top-14 left-[8%] size-6 animate-twinkle" color="#ffb07a" />
        <Sparkle className="absolute right-[10%] bottom-14 size-5 animate-twinkle [animation-delay:1s]" color="#5ab8f5" />
      </div>

      <div className="container-page">
        <SectionHeading id="documents" eyebrow={t.documents.eyebrow} title={t.documents.title} lead={t.documents.lead} icon={FileText} tone="leaf" />

        {documents.length > 0 ? (
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {documents.map((doc, i) => (
              <Reveal as="li" key={doc.url} delay={(i % 3) * 0.07}>
                <a
                  href={asset(doc.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex h-full items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-leaf-soft text-leaf-deep">
                    <FileText className="size-6" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base leading-snug font-black text-ink">{doc.title[lang]}</span>
                    {doc.note && <span className="mt-0.5 block text-sm text-ink-soft">{doc.note[lang]}</span>}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-extrabold text-sky-deep">
                    <span className="sr-only sm:not-sr-only">{t.documents.open}</span>
                    <ExternalLink className="size-4" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-dashed border-sun bg-white/80 p-6 text-center shadow-soft sm:p-10">
              <div aria-hidden="true" className="mx-auto flex w-fit items-end gap-2">
                <span className="h-16 w-12 -rotate-6 rounded-xl bg-sky-soft ring-2 ring-white" />
                <span className="grid h-20 w-16 place-items-center rounded-2xl bg-leaf-soft text-leaf-deep shadow-soft ring-2 ring-white">
                  <FolderOpen className="size-8" strokeWidth={2.1} />
                </span>
                <span className="h-16 w-12 rotate-6 rounded-xl bg-peach-soft ring-2 ring-white" />
              </div>
              <p className="mt-5 text-xl font-black text-ink sm:text-2xl">{t.documents.emptyTitle}</p>
              <p className="mx-auto mt-2 max-w-lg text-[15px] leading-relaxed text-ink-soft sm:text-base">{t.documents.emptyText}</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={`tel:${contacts.phones[0].tel}`} className="btn btn-ghost">
                  <Phone className="size-5" strokeWidth={2.5} aria-hidden="true" />
                  {t.contacts.call}
                </a>
                <a href={whatsappLink(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="size-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
