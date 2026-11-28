import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-charcoal px-5 py-40 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-turf">Error 404</p>
        <h1 className="mt-6 font-display text-5xl font-bold md:text-6xl">This page is off the pitch.</h1>
        <p className="mt-6 text-white/70">The page you are looking for has moved or does not exist.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <Link href="/products" className="inline-flex items-center rounded-full border border-white/30 px-7 py-3 font-semibold hover:border-white">Browse products</Link>
        </div>
      </div>
    </section>
  );
}
