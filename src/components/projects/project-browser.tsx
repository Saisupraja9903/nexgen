"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { projectCategories } from "@/content/projects";
import type { Project } from "@/content/types";
import { Photo } from "@/components/common/photo";
import { cn } from "@/lib/utils";

const all = "All projects";

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>(all);
  const categories = [all, ...projectCategories];
  const visible = useMemo(() => (filter === all ? projects : projects.filter((p) => p.category === filter)), [filter, projects]);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300",
              filter === c ? "border-charcoal bg-charcoal text-white" : "border-line bg-white text-ink hover:border-brand-slate",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-14 rounded-[2rem] border border-dashed border-brand-slate/30 bg-white p-12 text-center">
          <p className="font-display text-2xl font-bold text-charcoal">
            {projects.length === 0 ? "Our project portfolio is being prepared." : `No ${filter.toLowerCase()} projects are listed yet.`}
          </p>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            For examples relevant to your facility, <Link href="/contact/" className="font-semibold text-brand-green underline-offset-4 hover:underline">ask our team</Link>, or explore the{" "}
            <Link href="/products/" className="font-semibold text-brand-green underline-offset-4 hover:underline">product systems</Link>.
          </p>
        </div>
      ) : (
        <motion.ul layout className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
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
      )}
    </div>
  );
}
