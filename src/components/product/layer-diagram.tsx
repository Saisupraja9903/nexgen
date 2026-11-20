"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { LayerSpec } from "@/content/types";
import { cn } from "@/lib/utils";

const toneColour: Record<LayerSpec["tone"], string> = {
  turf: "#5fa83a",
  infill: "#24292d",
  sand: "#d9c49c",
  granule: "#2d3338",
  binder: "#3d5159",
  wear: "#a3322b",
  base: "#6b7177",
  primer: "#b89b6a",
  subbase: "#8a9097",
  cushion: "#4f6e8f",
  wood: "#c08a50",
  finish: "#2f535f",
  colour: "#2b5c9e",
  foam: "#7a8b99",
};

/**
 * Layer-by-layer build-up. Layers are listed top to bottom, as in the brochure
 * diagrams. Hovering or focusing a layer highlights it and dims the rest.
 */
export function LayerDiagram({ layers, title }: { layers: LayerSpec[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <figure className="rounded-[2rem] border border-line bg-white p-6 md:p-10">
      <figcaption className="mb-8 flex items-center justify-between gap-4">
        <span className="font-display text-lg font-bold text-charcoal">{title}</span>
        <span className="text-xs uppercase tracking-[0.18em] text-muted">Top to bottom</span>
      </figcaption>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className="relative mx-auto w-full max-w-md [perspective:1200px]" role="group" aria-label={`${title} layer stack`}>
          <div className="flex flex-col gap-1.5">
            {layers.map((layer, i) => {
              const dim = active !== null && active !== i;
              return (
                <motion.button
                  key={`${layer.name}-${i}`}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  aria-pressed={active === i}
                  initial={reduce ? false : { opacity: 0, y: -24, rotateX: 18 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "group relative flex h-14 w-full items-center justify-between overflow-hidden rounded-xl px-5 text-left text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgba(14,21,24,0.6)] transition-[filter,opacity,transform] duration-500 ease-premium focus-visible:outline-turf",
                    dim ? "opacity-35 saturate-50" : "opacity-100",
                    active === i && "-translate-y-0.5 scale-[1.01]",
                  )}
                  style={{ backgroundColor: toneColour[layer.tone] }}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <span className="inline-flex size-6 items-center justify-center rounded-full bg-white/20 text-xs">{i + 1}</span>
                    {layer.name}
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
                </motion.button>
              );
            })}
          </div>
        </div>

        <ol className="space-y-3">
          {layers.map((layer, i) => (
            <li
              key={`d-${layer.name}-${i}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={cn("flex gap-4 rounded-2xl p-3 transition-colors duration-500", active === i ? "bg-paper" : "")}
            >
              <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: toneColour[layer.tone] }}>
                {i + 1}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-charcoal">{layer.name}</p>
                {layer.detail && <p className="mt-1 text-sm leading-relaxed text-muted">{layer.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
