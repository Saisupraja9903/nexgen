"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Colour = { name: string; hex: string };

/** Court colour previewer for acrylic systems. Pick a swatch to recolour the playing area. */
export function ColourPreview({ colours }: { colours: Colour[] }) {
  const [selected, setSelected] = useState(colours[2] ?? colours[0]);
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-brand-slate-deep">
          <svg viewBox="0 0 800 500" className="h-full w-full" role="img" aria-label={`Court preview in ${selected.name}`}>
            <rect width="800" height="500" fill="#24472f" />
            <motion.polygon
              points="90,90 710,90 760,430 40,430"
              initial={false}
              animate={{ fill: selected.hex }}
              transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <g fill="none" stroke="#ffffff" strokeWidth="5" strokeLinejoin="round">
              <polygon points="90,90 710,90 760,430 40,430" />
              <line x1="400" y1="90" x2="400" y2="430" />
              <polygon points="150,150 650,150 690,370 110,370" />
              <line x1="150" y1="260" x2="650" y2="260" />
            </g>
          </svg>
          <p className="absolute bottom-4 left-5 rounded-full bg-black/40 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
            {selected.name}
          </p>
        </div>
        <p className="mt-4 text-xs text-muted">Illustrative preview. The colour and marking layout are confirmed for each court.</p>
      </div>
      <div className="lg:col-span-5">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted">Court colours</p>
        <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-3" role="list">
          {colours.map((c) => {
            const on = c.name === selected.name;
            return (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => setSelected(c)}
                  aria-pressed={on}
                  className={cn(
                    "group flex w-full flex-col items-start gap-2 rounded-2xl border p-3 text-left transition-all duration-500",
                    on ? "border-brand-green bg-white shadow-md" : "border-line bg-white hover:border-brand-slate/40",
                  )}
                >
                  <span className="h-10 w-full rounded-lg" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                  <span className="text-xs font-semibold text-ink">{c.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
