"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronUp } from "lucide-react";
import { imageSizes } from "@/content/image-sizes";

export function VinylImageViewer({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  const imageId = useId();
  const reduce = useReducedMotion();
  const size = imageSizes[src];

  return (
    <>
      <div className="flex flex-col items-start gap-2 rounded-2xl bg-brand-slate-deep p-3">
        <button
          type="button"
          aria-label={`${open ? "View Less" : "View More"}: Vinyl Sports Flooring`}
          aria-expanded={open}
          aria-controls={imageId}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-brand-green px-3 text-xs font-semibold text-white transition-colors hover:bg-[#25601f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {open ? "View Less" : "View More"}
          {open ? <ChevronUp className="size-4" aria-hidden="true" /> : <ArrowUpRight className="size-4" aria-hidden="true" />}
        </button>
      </div>
      <div id={imageId}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-3">
                <Image
                  src={src}
                  alt={alt}
                  width={size?.w ?? 1306}
                  height={size?.h ?? 728}
                  unoptimized
                  className="block h-auto w-full rounded-2xl object-contain"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
