"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Inertial smooth scrolling. Disabled entirely when the user prefers reduced motion. */
export function SmoothScroll() {
  const pathname = usePathname();
  const scroller = useRef<Lenis | null>(null);

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    // Cancel the previous page's inertia without overriding section-anchor links.
    if (window.location.hash) {
      scroller.current?.scrollTo(window.scrollY, { immediate: true, force: true });
      return;
    }
    const reset = () => {
      if (window.location.hash) return;
      scroller.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    reset();
    // Next's focus/scroll restoration may run later in the same route commit.
    const frame = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9, anchors: true });
    scroller.current = lenis;
    // Keep GSAP ScrollTrigger (pinned sections) in step with Lenis.
    lenis.on("scroll", ScrollTrigger.update);
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      scroller.current = null;
    };
  }, []);

  return null;
}
