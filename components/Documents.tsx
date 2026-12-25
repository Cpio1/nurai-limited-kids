"use client";

import { ExternalLink, FileText, FolderOpen } from "lucide-react";
import { documentsUrl } from "@/lib/documents";
import { Sparkle } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Documents() {
  const { t } = useLanguage();

  return (
    <section id="documents" aria-labelledby="documents-title" className="section-pad relative isolate overflow-hidden bg-sun-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Sparkle className="absolute top-14 left-[8%] size-6 animate-twinkle" color="#ffb07a" />
        <Sparkle className="absolute right-[10%] bottom-14 size-5 animate-twinkle [animation-delay:1s]" color="#5ab8f5" />
      </div>

      <div className="container-page">
        <SectionHeading id="documents" eyebrow={t.documents.eyebrow} title={t.documents.title} lead={t.documents.lead} icon={FileText} tone="leaf" />

        <Reveal className="mx-auto max-w-4xl">
          <div className="card flex flex-col items-center gap-6 p-6 text-center sm:p-9 md:flex-row md:gap-9 md:text-left">
            <div aria-hidden="true" className="flex shrink-0 items-end gap-2 rounded-[1.4rem] bg-leaf-soft px-7 py-6">
              <span className="h-16 w-12 -rotate-6 rounded-xl bg-sky-light ring-2 ring-white" />
              <span className="grid h-20 w-16 place-items-center rounded-2xl bg-sun text-ink shadow-soft ring-2 ring-white">
                <FolderOpen className="size-8" strokeWidth={2.1} />
              </span>
              <span className="h-16 w-12 rotate-6 rounded-xl bg-peach-light ring-2 ring-white" />
            </div>
            <div className="w-full min-w-0 flex-1">
              <h3 className="text-xl leading-snug font-black text-ink sm:text-2xl">{t.documents.cardTitle}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft sm:text-base">{t.documents.cardText}</p>
              <a href={documentsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sky mt-6 w-full sm:w-auto">
                {t.documents.open}
                <ExternalLink className="size-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span className="sr-only">{t.documents.newTab}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
