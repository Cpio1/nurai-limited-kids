"use client";

import { motion } from "framer-motion";
import { BookOpenCheck, ChevronLeft, ChevronRight, Expand, Palette, Sparkles, Sun as SunIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { clubPhotos, type Photo } from "@/lib/photos";
import { Cloud, Flower, Heart, Sparkle, Star } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { GalleryLightbox } from "./GalleryLightbox";
import { PhotoImg, PhotoStrip, usePhotoAlt } from "./PhotoStrip";
import { Reveal } from "./Reveal";

/**
 * Иллюстрации — Microsoft Fluent Emoji (MIT License), см. public/images/illustrations/LICENSE-fluent-emoji.txt.
 * У каждой карточки своя форма, цвет и «наклейка», чтобы карточки не выглядели однотипно.
 */
type CardStyle = {
  img: string;
  /** Маленькая вторая иллюстрация-наклейка (необязательно). */
  sticker?: string;
  /** Подложка под иллюстрацией. */
  blob: string;
  blobShape: string;
  /** Форма самой карточки. */
  shape: string;
  /** Цветное пятно в углу карточки. */
  glow: string;
  accent: string;
  tilt: number;
};

const STYLES: Record<string, CardStyle> = {
  robotics: {
    img: "robotics",
    sticker: "robotics-2",
    blob: "bg-sky-soft",
    blobShape: "rounded-[58%_42%_55%_45%/48%_56%_44%_52%]",
    shape: "rounded-[2rem_3.25rem_2rem_2.5rem]",
    glow: "bg-sky-light/50",
    accent: "bg-sky",
    tilt: -6,
  },
  pottery: {
    img: "pottery",
    blob: "bg-peach-soft",
    blobShape: "rounded-[45%_55%_40%_60%/55%_45%_55%_45%]",
    shape: "rounded-[3.25rem_2rem_2.75rem_2rem]",
    glow: "bg-peach-light/60",
    accent: "bg-peach",
    tilt: 5,
  },
  choreography: {
    img: "choreography",
    sticker: "choreography-2",
    blob: "bg-berry-soft",
    blobShape: "rounded-[50%_50%_38%_62%/60%_42%_58%_40%]",
    shape: "rounded-[2.25rem_2.25rem_3.5rem_1.75rem]",
    glow: "bg-berry/25",
    accent: "bg-berry",
    tilt: -4,
  },
  english: {
    img: "english",
    sticker: "english-2",
    blob: "bg-leaf-soft",
    blobShape: "rounded-[62%_38%_52%_48%/45%_55%_45%_55%]",
    shape: "rounded-[2.5rem_2rem_2rem_3.5rem]",
    glow: "bg-leaf/30",
    accent: "bg-leaf",
    tilt: 6,
  },
  "fairy-tale": {
    img: "fairy-tale",
    sticker: "fairy-tale-2",
    blob: "bg-sun-soft",
    blobShape: "rounded-[40%_60%_55%_45%/55%_40%_60%_45%]",
    shape: "rounded-[3.5rem_2.25rem_2.25rem_2.25rem]",
    glow: "bg-sun-light/60",
    accent: "bg-sun",
    tilt: -5,
  },
  logic: {
    img: "logic",
    sticker: "logic-2",
    blob: "bg-sky-soft",
    blobShape: "rounded-[55%_45%_62%_38%/42%_58%_42%_58%]",
    shape: "rounded-[2rem_2.75rem_3.25rem_2rem]",
    glow: "bg-sky-light/50",
    accent: "bg-sky",
    tilt: 4,
  },
};

type Item = { id: string; title: string; text: string };

export function Clubs() {
  const { t } = useLanguage();

  return (
    <section id="clubs" aria-labelledby="clubs-title" className="relative isolate overflow-hidden bg-paper py-5 sm:py-12 lg:py-9 short:py-4 mshort:py-3">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="absolute top-4 -left-12 w-36 animate-drift opacity-90 lg:w-44" tone="#e5f4ff" />
        <Cloud className="absolute -right-14 bottom-24 hidden w-44 animate-drift-slow md:block" tone="#e5f4ff" />
        <Flower className="absolute top-8 right-[6%] size-8 animate-sway" petal="#ffb07a" />
        <Star className="absolute top-[46%] left-[1.5%] hidden size-5 animate-twinkle lg:block" />
        <Sparkle className="absolute right-[2%] bottom-[38%] hidden size-5 animate-twinkle [animation-delay:1.2s] lg:block" color="#5ab8f5" />
        <Heart className="absolute bottom-6 left-[8%] hidden size-5 animate-float md:block" />
      </div>

      <div className="container-page">
        {/* Компактный заголовок: весь раздел помещается в высоту экрана под шапкой */}
        <Reveal className="mx-auto mb-5 max-w-3xl text-center lg:mb-6 short:mb-4 mshort:mb-4">
          <span className="hidden items-center gap-2 rounded-full bg-peach-soft px-4 py-1.5 text-sm font-extrabold text-peach-deep ring-1 ring-peach/50 sm:inline-flex short:hidden">
            <Sparkles className="size-4" strokeWidth={2.5} aria-hidden="true" />
            {t.clubs.eyebrow}
          </span>
          <h2 id="clubs-title" className="text-[1.55rem] leading-[1.12] sm:mt-2.5 mshort:text-[1.15rem] font-black tracking-tight text-ink sm:text-4xl lg:text-[2.5rem] short:mt-0 short:text-[1.95rem]">
            {t.clubs.title}
          </h2>
          <p className="mt-2 hidden text-base text-ink-soft sm:block short:hidden">{t.clubs.lead}</p>
        </Reveal>

        <div className="space-y-6 lg:space-y-7 short:space-y-5 mshort:space-y-5">
          <Block
            title={t.clubs.clubsTitle}
            icon={<Palette className="size-4" strokeWidth={2.6} aria-hidden="true" />}
            items={t.clubs.clubs}
            photos={clubPhotos[0] ?? []}
            panel="bg-sun-soft/80 ring-sun/30"
            chip="bg-sun text-ink"
            decor={<Star className="absolute -top-2 right-6 hidden size-6 animate-twinkle md:block" color="#ffb07a" />}
          />
          <Block
            title={t.clubs.extraTitle}
            icon={<BookOpenCheck className="size-4" strokeWidth={2.6} aria-hidden="true" />}
            items={t.clubs.extra}
            photos={clubPhotos[1] ?? []}
            panel="bg-sky-soft/90 ring-sky/30"
            chip="bg-sky-deep text-white"
            decor={<Sparkle className="absolute -top-2 right-10 hidden size-6 animate-twinkle md:block [animation-delay:.8s]" color="#ffc93c" />}
          />
        </div>

        {/* Фото кружков: на телефоне они внутри слайдеров, от md — в одной строке с подписью (раздел не становится выше) */}
        <div className="relative mx-auto mt-3 max-w-5xl md:flex md:items-center md:gap-5 lg:mt-4 short:mt-3 mshort:mt-2.5">
        <Reveal delay={0.1} className="relative md:min-w-0 md:flex-1">
          <p className="flex items-start gap-3 rounded-[1.5rem_2.5rem_1.5rem_2.5rem] bg-gradient-to-r from-sun-soft via-white to-peach-soft px-4 py-2.5 text-[13.5px] leading-snug font-semibold mshort:py-2 mshort:text-[13px] mshort:leading-[1.35] text-ink shadow-soft ring-1 ring-sun/40 sm:items-center sm:px-6 sm:text-[15px]">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-sun text-ink shadow-[0_2px_0_#e0a40f] sm:mt-0 sm:size-9 mshort:hidden">
              <SunIcon className="size-4 sm:size-5" strokeWidth={2.6} aria-hidden="true" />
            </span>
            {t.clubs.note}
          </p>
        </Reveal>
        <PhotoStrip photos={clubPhotos.flat()} bleed={false} className="hidden shrink-0 md:block" height="h-[clamp(88px,13svh,130px)]" />
        </div>
      </div>
    </section>
  );
}

/**
 * Блок из трёх карточек. От md — сетка в 3 колонки; на телефоне — горизонтальный слайдер
 * со свайпом (scroll-snap), стрелками и точками. Прокрутка внутри блока, а не у страницы.
 */
function Block({
  title,
  icon,
  items,
  photos,
  panel,
  chip,
  decor,
}: {
  title: string;
  icon: React.ReactNode;
  items: Item[];
  photos: Photo[];
  panel: string;
  chip: string;
  decor: React.ReactNode;
}) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const alt = usePhotoAlt();
  const total = items.length + photos.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = [...track.children] as HTMLElement[];
        const left = track.scrollLeft;
        let best = 0;
        cards.forEach((c, i) => {
          if (Math.abs(c.offsetLeft - track.offsetLeft - left) < Math.abs(cards[best].offsetLeft - track.offsetLeft - left)) best = i;
        });
        // В самом конце прокрутки подсвечиваем последнюю карточку.
        if (left + track.clientWidth >= track.scrollWidth - 4) best = cards.length - 1;
        setActive(best);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <Reveal className={`relative rounded-[2rem] px-3 pt-6 pb-3 ring-1 sm:rounded-[2.5rem] sm:px-4 sm:pb-4 short:pb-3 mshort:pt-5 mshort:pb-2 ${panel}`}>
      <div aria-hidden="true" className="pointer-events-none">
        {decor}
      </div>
      <div className="absolute -top-4 right-3 left-3 flex items-center gap-3 sm:right-5 sm:left-5">
        <h3 className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-black whitespace-nowrap shadow-soft min-[380px]:gap-2 min-[380px]:px-3.5 min-[380px]:text-sm sm:text-[15px] ${chip}`}>
          {icon}
          {title}
        </h3>
        <span aria-hidden="true" className="hidden h-1 flex-1 rounded-full bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.95)_0_10px,transparent_10px_18px)] md:block" />
        {/* Стрелки слайдера — только на телефоне */}
        <div className="ml-auto flex gap-1.5 md:hidden">
          <SlideButton label={t.clubs.prev} disabled={active === 0} onClick={() => goTo(active - 1)}>
            <ChevronLeft className="size-5" strokeWidth={2.8} aria-hidden="true" />
          </SlideButton>
          <SlideButton label={t.clubs.next} disabled={active === total - 1} onClick={() => goTo(active + 1)}>
            <ChevronRight className="size-5" strokeWidth={2.8} aria-hidden="true" />
          </SlideButton>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="-mx-3 flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto overscroll-x-contain px-3 pt-1 pb-1.5 [scrollbar-width:none] mshort:pb-1 sm:-mx-4 sm:scroll-px-4 sm:px-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:p-0 lg:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <Card key={item.id} item={item} index={i} />
        ))}
        {photos.map((p, i) => (
          <li key={p.id} className="w-[62%] max-w-[260px] shrink-0 snap-start md:hidden">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${t.gallery.open}: ${alt(p, i + 1)}`}
              className="group relative block h-full min-h-28 w-full overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-soft"
            >
              <PhotoImg photo={p} alt={alt(p, i + 1)} sizes="260px" className="absolute inset-0" />
              <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-white/95 text-ink shadow-soft">
                <Expand className="size-4" strokeWidth={2.6} aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {photos.length > 0 && <GalleryLightbox photos={photos} index={open} onChange={setOpen} />}

      {/* Точки слайдера */}
      <div className="mt-1.5 flex justify-center gap-1.5 md:hidden mshort:hidden" aria-hidden="true">
        {[...items.map((item) => item.id), ...photos.map((p) => p.id)].map((id, i) => (
          <span key={id} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-5 bg-ink/70" : "w-1.5 bg-ink/20"}`} />
        ))}
      </div>
    </Reveal>
  );
}

function Card({ item, index }: { item: Item; index: number }) {
  const s = STYLES[item.id];
  return (
    <motion.li
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative w-[90%] max-w-[360px] shrink-0 snap-start overflow-hidden bg-white p-3 shadow-soft ring-1 ring-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:w-[60%] sm:p-4 md:w-auto short:py-3 md:max-w-none ${s.shape}`}
    >
      {/* цветное пятно и звёздочка в углу */}
      <span aria-hidden="true" className={`absolute -top-10 -right-10 size-28 rounded-full transition-transform duration-500 group-hover:scale-125 ${s.glow}`} />
      <Sparkle className="absolute right-4 bottom-3 size-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" color="#ffc93c" />

      <div className="relative flow-root">
        <div className="relative float-left mt-0.5 mr-3 mb-1 sm:mr-3.5">
          <motion.div
            initial={{ rotate: 0, scale: 0.6 }}
            whileInView={{ rotate: s.tilt, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.15 + index * 0.09 }}
            className={`grid size-[3.25rem] place-items-center min-[380px]:size-14 sm:size-16 lg:size-[4.25rem] ${s.blob} ${s.blobShape}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(`/images/illustrations/${s.img}.webp`)}
              alt=""
              width={160}
              height={160}
              loading="lazy"
              decoding="async"
              className="size-10 drop-shadow-[0_6px_8px_rgb(36_50_77/0.18)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 min-[380px]:size-11 sm:size-12 lg:size-[3.25rem]"
            />
          </motion.div>
          {s.sticker && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(`/images/illustrations/${s.sticker}.webp`)}
              alt=""
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
              className="absolute -right-2 -bottom-1.5 size-6 animate-float rounded-full bg-white p-0.5 shadow-soft sm:size-7"
              style={{ ["--r" as string]: `${-s.tilt}deg` }}
            />
          )}
        </div>
        <div>
          <h4 className="pt-0.5 text-base leading-tight font-black text-ink min-[380px]:text-[17px] sm:text-lg">{item.title}</h4>
          <span aria-hidden="true" className={`mt-1 block h-1 w-9 rounded-full transition-all duration-300 group-hover:w-14 ${s.accent}`} />
          <p className="mt-1.5 text-[13px] leading-[1.42] text-ink-soft min-[380px]:text-[13.5px] sm:text-sm short:text-[13.5px] short:leading-[1.38]">{item.text}</p>
        </div>
      </div>
    </motion.li>
  );
}

function SlideButton({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 place-items-center rounded-full bg-white text-ink shadow-soft transition-opacity disabled:opacity-35"
    >
      {children}
    </button>
  );
}
