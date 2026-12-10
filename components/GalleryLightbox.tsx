"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import type { Photo } from "@/lib/photos";
import { useLanguage } from "./LanguageProvider";

type Props = {
  photos: Photo[];
  index: number | null;
  onChange: (index: number | null) => void;
};

/** Полноэкранный просмотр: стрелки, клавиатура (← → Esc), свайп на телефоне. */
export function GalleryLightbox({ photos, index, onChange }: Props) {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const total = photos.length;

  const step = useCallback((dir: 1 | -1) => index !== null && onChange((index + dir + total) % total), [index, total, onChange]);
  const close = useCallback(() => onChange(null), [onChange]);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    const opener = document.activeElement as HTMLElement | null;
    html.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = prev;
      opener?.focus?.({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  const photo = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.photoAlt(index + 1)}
          className="fixed inset-0 z-[70] flex flex-col bg-[#10223a]/92 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex shrink-0 items-center justify-between gap-3 p-3 sm:p-5">
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-extrabold text-white" aria-live="polite">
              {t.gallery.counter(index + 1, total)}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={t.gallery.close}
              className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-lift transition-transform hover:scale-105"
            >
              <X className="size-6" strokeWidth={2.6} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 sm:px-20 sm:pb-10" onClick={(e) => e.target === e.currentTarget && close()}>
            <motion.img
              key={photo.src}
              src={photo.src}
              alt={t.gallery.photoAlt(index + 1)}
              width={photo.width}
              height={photo.height}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl sm:rounded-3xl"
            />
            {total > 1 && (
              <>
                <NavButton side="left" label={t.gallery.prev} onClick={() => step(-1)} />
                <NavButton side="right" label={t.gallery.next} onClick={() => step(1)} />
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lift transition-transform hover:scale-105 sm:size-14 ${
        side === "left" ? "left-2 sm:left-5" : "right-2 sm:right-5"
      }`}
    >
      <Icon className="size-6 sm:size-7" strokeWidth={2.6} aria-hidden="true" />
    </button>
  );
}
