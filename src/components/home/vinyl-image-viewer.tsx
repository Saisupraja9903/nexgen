"use client";

import { useId, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronUp } from "lucide-react";

export function VinylImageViewer({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const imageId = useId();

  return (
    <div className="min-w-0 self-start">
      <div className="rounded-2xl  p-3">
        <button
          type="button"
          aria-label={`${open ? "View Less" : "View More"}: ${title}`}
          aria-expanded={open}
          aria-controls={imageId}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-brand-green px-3 text-xs font-semibold text-white transition-colors hover:bg-[#25601f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {open ? "View Less" : "View More"}
          {open ? <ChevronUp className="size-4" aria-hidden="true" /> : <ArrowUpRight className="size-4" aria-hidden="true" />}
        </button>
      </div>
      <div id={imageId} hidden={!open} className="mt-3">
        {open && children}
      </div>
    </div>
  );
}
