"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/common/section-heading";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { title: "Site inspection and assessment", text: "The site is surveyed and marked against the planned playing area, levels and drainage." },
  { title: "Surface preparation", text: "Excavation and earthwork remove unwanted material, and the subgrade is levelled and compacted." },
  { title: "Sub-base construction", text: "Crushed aggregate or WMM is laid in layers and compacted, with geotextile where the system calls for it." },
  { title: "Layer installation", text: "Shock pads, primers, PU or SBR binder layers and resurfacers go down in the order the system specifies." },
  { title: "Sports surface application", text: "Turf is rolled out and infilled, rubber granules are broadcast, and acrylic colour coats are applied." },
  { title: "Line marking and finishing", text: "Seams are joined and bonded, the surface is brushed and levelled, and game lines are marked." },
  { title: "Final inspection and handover", text: "Levels, thickness, adhesion and surface finish are checked before the facility is handed over." },
];

/** Layers in the stack; each becomes visible from a given step onward. */
const stack = [
  { label: "Surface finish", from: 4, tone: "bg-turf" },
  { label: "Infill / colour coat", from: 4, tone: "bg-charcoal/70" },
  { label: "Shock pad / binder", from: 3, tone: "bg-brand-slate" },
  { label: "Sub-base layers", from: 2, tone: "bg-stone-500" },
  { label: "Compacted subgrade", from: 1, tone: "bg-stone-700" },
];

export function InstallProcess() {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(steps.length - 1);
  // Pinned scroll-scrubbing runs only on large screens without reduced motion.
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      setActive(0);
      ScrollTrigger.create({
        trigger: wrap.current,
        start: "top top+=90",
        end: "+=220%",
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
        },
      });
      return () => {
        setPinned(false);
        setActive(steps.length - 1);
      };
    }, wrap);
    return () => media.revert();
  }, []);

  return (
    <section id="process" className="relative bg-charcoal pb-16 pt-8 text-white md:pb-24 md:pt-12">
      <div className="bg-grid-pitch absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeading
          tone="dark"
          eyebrow="Engineering & installation"
          title="From an empty surface to a professional facility."
          description="Every NexGen installation follows the same seven stages. The specific layers depend on the system chosen for the facility."
        />

        <div ref={wrap} className="mt-10 grid grid-cols-1 gap-8 md:mt-16 lg:mt-20 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-4" aria-hidden="true">
              <span className="font-display text-6xl font-bold text-turf tabular-nums">{String(active + 1).padStart(2, "0")}</span>
              <span className="font-display text-sm uppercase tracking-[0.2em] text-white/50">/ {String(steps.length).padStart(2, "0")}</span>
            </div>
            <ol className="mt-8 space-y-2" aria-label="Installation steps">
              {steps.map((s, i) => {
                const on = i === active;
                const showText = on || !pinned;
                return (
                  <li key={s.title} aria-current={on ? "step" : undefined}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className={cn(
                        "w-full rounded-2xl border p-4 text-left transition-all duration-500",
                        on ? "border-turf/60 bg-white/[0.06]" : pinned ? "border-transparent opacity-45 hover:opacity-80" : "border-white/10 hover:border-white/25",
                      )}
                    >
                      <span className="flex items-start gap-4">
                        <span className="font-display text-sm font-bold text-turf">{String(i + 1).padStart(2, "0")}</span>
                        <span>
                          <span className="block font-display text-lg font-semibold">{s.title}</span>
                          <span className={cn("block text-sm leading-relaxed text-white/65 transition-opacity duration-500", showText ? "mt-1 opacity-100" : "max-h-0 overflow-hidden opacity-0")}>
                            {s.text}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="mt-8 h-px w-full bg-white/10" aria-hidden="true">
              <div className="h-px origin-left bg-turf transition-transform duration-300" style={{ transform: `scaleX(${(active + 1) / steps.length})` }} />
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-7">
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-brand-slate-deep/60 to-charcoal p-4 sm:gap-6 sm:p-8 xl:min-h-[30rem] xl:px-12 xl:pb-14">
              <p className="font-display text-xs uppercase tracking-[0.2em] text-white/50">Layer diagram · indicative</p>
              <div className="mt-auto flex flex-col gap-2">
                {stack.map((layer) => {
                  const on = active >= layer.from;
                  return (
                    <div key={layer.label} aria-hidden={!on} className={cn("flex min-h-12 items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-700 ease-premium motion-reduce:transition-none sm:min-h-14 sm:px-5", layer.tone, on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")}>
                      <span className="min-w-0">{layer.label}</span>
                      <span className="shrink-0 text-xs text-white/70 sm:text-sm">in place</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mx-auto mt-6 flex max-w-2xl flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image src="/images/process/turf-installation-sheet.jpg" alt="" fill sizes="96px" className="object-cover object-top" />
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                Reference: NexGen&apos;s on-ground turf installation sheet. The diagram above is a simplified illustration of stacking order, not a construction specification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
