"use client";

import { Camera, Expand, Images, Plus } from "lucide-react";
import { useState } from "react";
import { galleryPhotos } from "@/lib/photos";
import { Cloud, Flower, Heart, Star, Sun } from "./decor/Shapes";
import { GalleryLightbox } from "./GalleryLightbox";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Сколько фото показывать сразу; остальные — по кнопке «Показать ещё». */
const INITIAL = 8;

/** «Бенто»-сетка: первое фото крупное, остальные — ровные квадраты. Ничего не выходит за ширину экрана. */
const tileClass = (i: number) => (i === 0 ? "col-span-2 row-span-2" : i === 5 ? "lg:col-span-2" : "");

export function Gallery() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const [limit, setLimit] = useState(INITIAL);
  const visible = galleryPhotos.slice(0, limit);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-pad relative isolate overflow-hidden bg-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Heart className="absolute top-14 right-[7%] size-7 animate-float" />
        <Star className="absolute bottom-16 left-[5%] size-6 animate-twinkle" color="#7cc8f8" />
      </div>

      <div className="container-page">
        <SectionHeading id="gallery" eyebrow={t.gallery.eyebrow} title={t.gallery.title} lead={t.gallery.lead} icon={Camera} tone="berry" />

        {galleryPhotos.length > 0 ? (
          <>
            <ul className="grid grid-flow-dense auto-rows-[38vw] grid-cols-2 gap-2.5 sm:auto-rows-[200px] sm:gap-3 md:grid-cols-3 lg:auto-rows-[190px] lg:grid-cols-4 lg:gap-4">
              {visible.map((p, i) => (
                <Reveal as="li" key={p.src} delay={(i % 4) * 0.05} y={16} className={`relative ${tileClass(i)}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`${t.gallery.open}: ${t.gallery.photoAlt(i + 1)}`}
                    className="group relative block h-full w-full overflow-hidden rounded-[1.4rem] bg-sky-soft shadow-soft sm:rounded-[1.75rem]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.thumb}
                      srcSet={p.srcSet || undefined}
                      sizes={i === 0 ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, 50vw"}
                      alt={t.gallery.photoAlt(i + 1)}
                      width={p.width}
                      height={p.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute right-3 bottom-3 grid size-10 scale-75 place-items-center rounded-full bg-white/95 text-ink opacity-0 shadow-lift transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Expand className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>
            {galleryPhotos.length > limit && (
              <div className="mt-6 text-center">
                <button type="button" onClick={() => setLimit((l) => l + INITIAL)} className="btn btn-ghost">
                  <Plus className="size-5" strokeWidth={2.6} aria-hidden="true" />
                  {t.gallery.showMore} ({galleryPhotos.length - limit})
                </button>
              </div>
            )}
            <GalleryLightbox photos={galleryPhotos} index={open} onChange={setOpen} />
          </>
        ) : (
          <EmptyGallery title={t.gallery.emptyTitle} text={t.gallery.emptyText} />
        )}
      </div>
    </section>
  );
}

/** Заглушка, пока в public/images/gallery нет фотографий. */
function EmptyGallery({ title, text }: { title: string; text: string }) {
  const tiles = [
    { bg: "bg-sky-soft", el: <Cloud className="w-3/5" /> },
    { bg: "bg-sun-soft", el: <Sun className="w-1/2" spin={false} /> },
    { bg: "bg-peach-soft", el: <Flower className="w-2/5" /> },
    { bg: "bg-leaf-soft", el: <Star className="w-2/5" color="#7fd1a0" /> },
    { bg: "bg-berry-soft", el: <Heart className="w-2/5" /> },
    { bg: "bg-sky-soft", el: <Flower className="w-2/5" petal="#7cc8f8" /> },
  ];
  return (
    <Reveal className="relative">
      <ul aria-hidden="true" className="grid auto-rows-[30vw] grid-cols-2 gap-2.5 sm:auto-rows-[150px] sm:gap-3 md:grid-cols-3 lg:auto-rows-[170px] lg:gap-4">
        {tiles.map((tile, i) => (
          <li key={i} className={`grid place-items-center overflow-hidden rounded-[1.4rem] border-2 border-dashed border-white ${tile.bg} sm:rounded-[1.75rem] ${i > 3 ? "hidden md:grid" : ""}`}>
            <span className="grid w-full place-items-center opacity-70">{tile.el}</span>
          </li>
        ))}
      </ul>
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="max-w-sm rounded-[1.75rem] bg-white/95 p-6 text-center shadow-lift backdrop-blur">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-berry-soft text-berry-deep">
            <Images className="size-7" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <p className="mt-3 text-lg font-black text-ink">{title}</p>
          <p className="mt-1.5 text-[15px] leading-snug text-ink-soft">{text}</p>
        </div>
      </div>
    </Reveal>
  );
}
