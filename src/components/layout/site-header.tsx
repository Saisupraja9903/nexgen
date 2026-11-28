"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/content/company";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavItem = (typeof mainNav)[number] & { children?: readonly { label: string; href: string; description?: string }[] };
const items = mainNav as readonly NavItem[];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [scrollState, setScrollState] = useState({ pathname, scrolled: false });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const scrolled = scrollState.pathname === pathname && scrollState.scrolled;
  // Plain-text articles and policy pages stay light; the Insights listing uses the shared scroll theme.
  const lightPage = (pathname.startsWith("/insights/") && pathname !== "/insights/") || pathname.startsWith("/privacy-policy") || pathname.startsWith("/terms");
  const lightHeader = !mobileOpen && (lightPage || scrolled);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType ?? "")) return;
    // Warm the main routes, including destinations hidden in mobile/dropdown menus.
    const timer = window.setTimeout(() => items.forEach((item) => router.prefetch(item.href)), 250);
    return () => window.clearTimeout(timer);
  }, [router]);

  useEffect(() => {
    const onScroll = () => {
      const nextScrolled = window.scrollY > 24;
      setScrollState((previous) => previous.pathname === pathname && previous.scrolled === nextScrolled
        ? previous
        : { pathname, scrolled: nextScrolled });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-charcoal"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-premium",
          scrolled ? "py-3" : "py-5",
          lightHeader ? "bg-white/92 shadow-[0_1px_0_rgba(23,33,42,0.08)] backdrop-blur-xl" : "bg-charcoal",
        )}
      >
        <nav aria-label="Main" className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
          <Link
            href="/#hero"
            aria-label="NexGen Sports Infra home"
            className={cn(
              "relative left-[14px] flex items-center rounded-2xl bg-white px-3 py-2 ring-1 transition-[transform,background-color,box-shadow] duration-500 ease-premium hover:scale-[1.02] md:left-[calc(34px-max(40px,calc((100vw-1440px)/2+40px)))]",
              lightHeader
                ? "shadow-sm ring-brand-green/20"
                : "shadow-[0_0_12px_rgba(95,168,58,0.16)] ring-[#5fa83a]/45",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-[#07110b] via-[#102a19] to-[#080e0b] transition-opacity duration-500 ease-premium",
                lightHeader ? "opacity-0" : "opacity-100",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -left-5 top-1/2 h-7 w-9 -translate-y-1/2 rounded-l-full transition-colors duration-500 ease-premium md:-left-6 md:h-8 md:w-10",
                lightHeader ? "bg-white" : "bg-[#07110b]",
              )}
            />
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 100 100"
              className={cn(
                "pointer-events-none absolute -left-6 top-1/2 z-10 size-8 -translate-y-1/2 overflow-visible transition-[color,filter] duration-500 ease-premium md:-left-7 md:size-10",
                lightHeader ? "text-brand-green drop-shadow-none" : "text-[#8cde58] drop-shadow-[0_0_3px_rgba(126,221,74,0.35)]",
              )}
            >
              <polygon
                points="50,5 60.1,36.1 92.8,36.1 66.3,55.3 76.5,86.4 50,67.2 23.5,86.4 33.7,55.3 7.2,36.1 39.9,36.1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="miter"
              />
            </svg>
            <span className="relative block">
              <Image
                src="/brand/nexgen-logo.png"
                alt="NexGen Sports Infra Pvt. Ltd."
                width={2890}
                height={725}
                loading="eager"
                className={cn(
                  "block h-9 w-auto transition-opacity duration-500 ease-premium md:h-10",
                  lightHeader ? "opacity-100" : "opacity-0",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#5fa83a_0%,#5fa83a_34%,#f5f7f3_34%,#f5f7f3_100%)] transition-opacity duration-500 ease-premium",
                  lightHeader ? "opacity-0" : "opacity-100",
                )}
                style={{
                  maskImage: "url('/brand/nexgen-logo.png')",
                  maskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskImage: "url('/brand/nexgen-logo.png')",
                  WebkitMaskSize: "100% 100%",
                  WebkitMaskRepeat: "no-repeat",
                }}
              />
            </span>
          </Link>

          <ul className="hidden items-center gap-1 xl:flex">
            {items.map((item) => {
              const active = isActive(item.href);
              const linkClass = cn(
                "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors duration-300",
                lightHeader ? "text-ink hover:text-brand-green" : "text-white/90 hover:text-turf",
                active && (lightHeader ? "text-brand-green" : "text-turf"),
              );
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                      {item.label}
                      {active && <span className={cn("absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full", lightHeader ? "bg-brand-green" : "bg-turf")} />}
                    </Link>
                  </li>
                );
              }
              const open = openMenu === item.label;
              return (
                <li
                  key={item.href}
                  className="relative"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setOpenMenu(item.label);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") setOpenMenu(null);
                  }}
                  onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null);
                  }}
                >
                  <button
                    type="button"
                    className={linkClass}
                    aria-expanded={open}
                    aria-controls={`menu-${item.label.toLowerCase()}`}
                    onClick={(event) => {
                      const pointerType = (event.nativeEvent as PointerEvent).pointerType;
                      const mouseClick = event.detail > 0 && (pointerType === "mouse" ||
                        (!pointerType && window.matchMedia("(hover: hover)").matches));
                      setOpenMenu(mouseClick || !open ? item.label : null);
                    }}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
                    {active && <span className={cn("absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full", lightHeader ? "bg-brand-green" : "bg-turf")} />}
                  </button>
                  {open && (
                    <div id={`menu-${item.label.toLowerCase()}`} className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-3">
                      <div className="rounded-3xl border border-line bg-white p-2 shadow-[0_30px_80px_-30px_rgba(14,21,24,0.45)]">
                        <Link href={item.href} prefetch onNavigate={() => setOpenMenu(null)} className="block rounded-2xl px-4 py-3 text-sm font-semibold text-brand-green hover:bg-turf-soft/50">
                          View all {item.label.toLowerCase()} →
                        </Link>
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            prefetch
                            onNavigate={() => setOpenMenu(null)}
                            className={cn("block rounded-2xl px-4 py-3 transition-colors hover:bg-paper", isActive(child.href) && "bg-paper")}
                          >
                            <span className="block font-display text-[0.95rem] font-semibold text-charcoal">{child.label}</span>
                            {child.description && <span className="mt-0.5 block text-xs text-muted">{child.description}</span>}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <ButtonLink href="/contact" size="sm" className="hidden md:inline-flex">
              Get a Quote
            </ButtonLink>
            <button
              type="button"
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full border transition-colors xl:hidden",
                lightHeader ? "border-line text-charcoal" : "border-white/30 text-white",
              )}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-charcoal text-white xl:hidden"
          >
            <div className="bg-grid-pitch absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative mx-auto flex min-h-full max-w-xl flex-col px-6 pb-12 pt-28">
              <ul className="space-y-1">
                {items.map((item) => (
                  <li
                    key={item.href}
                    className="border-b border-white/10"
                  >
                    {item.children ? (
                      <details className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-2xl font-semibold">
                          {item.label}
                          <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <div className="space-y-1 pb-4 pl-1">
                          <Link href={item.href} onNavigate={() => setMobileOpen(false)} className="block py-2 text-sm text-turf">View all {item.label.toLowerCase()}</Link>
                          {item.children.map((child) => (
                            <Link key={child.href} href={child.href} onNavigate={() => setMobileOpen(false)} className="block py-2 text-[0.95rem] text-white/80 hover:text-white">
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </details>
                    ) : (
                      <Link href={item.href} onNavigate={() => setMobileOpen(false)} className="block py-4 font-display text-2xl font-semibold" aria-current={isActive(item.href) ? "page" : undefined}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/contact" onNavigate={() => setMobileOpen(false)} size="lg" className="mt-10 w-full">
                Get a Quote
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
