"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { Photo } from "@/components/common/photo";
import { cn } from "@/lib/utils";
import styles from "./project-browser.module.css";

const categories = ["Delivered Projects", "Educational Institutions", "Ongoing Projects"] as const;
const logosByCategory = {
  "Delivered Projects": Array.from({ length: 9 }, (_, index) => `/images/clients/d${index + 1}.png`),
  "Educational Institutions": Array.from({ length: 8 }, (_, index) => `/images/clients/e${index + 1}.png`),
  "Ongoing Projects": Array.from({ length: 8 }, (_, index) => `/images/clients/og${index + 1}.png`),
};

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<(typeof categories)[number]>(categories[0]);
  const logos = logosByCategory[selected];

  return (
    <div>
      <div role="group" aria-label="Project categories" className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300",
              selected === category ? "border-charcoal bg-charcoal text-white" : "border-line bg-white text-ink hover:border-brand-slate",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <section aria-label={`${selected} logos`} className="mt-10 overflow-hidden">
        <div className={styles.logoTrack}>
          {[0, 1, 2].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined} className={cn("flex shrink-0 gap-4 pr-4", copy > 0 ? "motion-reduce:hidden" : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:pr-0")}>
              {logos.map((src, index) => (
                <li key={src} className="relative h-24 w-28 shrink-0 sm:h-28 sm:w-36">
                  <Image
                    src={src}
                    alt={copy > 0 ? "" : `${selected} logo ${index + 1}`}
                    fill
                    sizes="(min-width: 640px) 144px, 112px"
                    loading="eager"
                    className="object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* {projects.length === 0 ? (
        <div className="mt-14 rounded-[2rem] border border-dashed border-brand-slate/30 bg-white p-12 text-center">
          <p className="font-display text-2xl font-bold text-charcoal">
            Our project portfolio is being prepared.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            For examples relevant to your facility, <Link href="/contact/" className="font-semibold text-brand-green underline-offset-4 hover:underline">ask our team</Link>, or explore the{" "}
            <Link href="/products/" className="font-semibold text-brand-green underline-offset-4 hover:underline">product systems</Link>.
          </p>
        </div>
      ) : (
        <motion.ul layout className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {projects.map((p) => (
              <motion.li key={p.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.6 }}>
                <Link href={`/projects/${p.slug}`} className="group block overflow-hidden rounded-[1.6rem] border border-line bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                    {p.images[0] && <Photo src={p.images[0].src} alt={p.images[0].alt} sizes="(min-width:1024px) 33vw, 100vw" className="transition-transform duration-[1200ms] group-hover:scale-105" />}
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">{p.category}</p>
                    <h2 className="mt-2 font-display text-xl font-bold text-charcoal">{p.title}</h2>
                    <p className="mt-2 text-sm text-muted">{p.location}</p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )} */}
    </div>
  );
}
