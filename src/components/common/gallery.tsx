"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Photo } from "./photo";
import { imageSizes } from "@/content/image-sizes";
import { cn } from "@/lib/utils";

type Item = { src: string; alt: string };

/**
 * Photo grid with an accessible lightbox: Esc closes, arrow keys move between
 * photos, focus returns to the photo that opened it.
 */
export function Gallery({ items, className }: { items: Item[]; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const close = useCallback(() => {
    setIndex((i) => {
      if (i !== null) requestAnimationFrame(() => triggers.current[i]?.focus());
      return null;
    });
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const cols = items.length === 1 ? "md:grid-cols-1 md:max-w-3xl" : items.length === 2 ? "md:grid-cols-2" : items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";

  return (
    <>
      <ul className={cn("grid items-center gap-5", cols, className)}>
        {items.map((img, i) => {
          const size = imageSizes[img.src];
          const aspect = size ? size.w / size.h : 4 / 3;
          return (
            <li key={img.src}>
              <button
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                type="button"
                onClick={() => setIndex(i)}
                style={{ aspectRatio: aspect }}
                className={cn("group relative mx-auto block w-full overflow-hidden rounded-[1.4rem] bg-charcoal", aspect < 1 && "max-w-[270px]")}
                aria-label={`Open photo: ${img.alt}`}
              >
                <Photo src={img.src} alt={img.alt} sizes="(min-width:768px) 33vw, 100vw" className="transition-transform duration-[1200ms] ease-premium group-hover:scale-105" />
                <span className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/15" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            data-lenis-prevent
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm md:p-10"
            onClick={close}
          >
            <motion.figure
              key={items[index].src}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={items[index].src}
                alt={items[index].alt}
                width={imageSizes[items[index].src]?.w ?? 1200}
                height={imageSizes[items[index].src]?.h ?? 900}
                className="h-auto max-h-[78vh] w-auto max-w-full rounded-2xl object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-white/75">
                {items[index].alt} <span className="text-white/45">· {index + 1} / {items.length}</span>
              </figcaption>
            </motion.figure>
            <button ref={closeBtn} type="button" onClick={close} aria-label="Close photo viewer" className="absolute right-4 top-4 inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="size-5" aria-hidden="true" />
            </button>
            {items.length > 1 && (
              <>
                <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6">
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6">
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
