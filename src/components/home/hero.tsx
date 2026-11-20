"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/common/photo";
import { PitchArt } from "@/components/common/pitch-art";
import { siteMedia } from "@/content/site-media";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const headline = ["ENGINEERING THE", "FUTURE OF SPORTS", "INFRASTRUCTURE."];

  return (
    <section id="hero" ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-white">
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0 -z-20" initial={reduce ? false : { scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2.2, ease }}>
        {siteMedia.heroImage ? (
          <>
            <Photo src={siteMedia.heroImage} alt="Professional football stadium with synthetic turf" priority sizes="100vw" />
            <Photo src={siteMedia.heroMobileImage ?? siteMedia.heroImage} alt="" sizes="100vw" className="md:hidden" />
          </>
        ) : (
          <PitchArt className="h-full w-full" />
        )}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/85 via-charcoal/40 to-transparent" aria-hidden="true" />

      <motion.div style={reduce ? undefined : { y: copyY, opacity: fade }} className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-44 md:px-10 md:pb-32">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="mb-6 font-display text-xs font-semibold uppercase tracking-[0.25em] text-turf"
        >
          NexGen Sports Infra Pvt. Ltd.
        </motion.p>
        <h1 className="max-w-5xl font-display text-[clamp(2rem,8.5vw,2.375rem)] font-bold leading-[1.06] tracking-[-0.045em] min-[360px]:tracking-[-0.025em] sm:text-[2.625rem] md:text-[3rem] lg:text-[3.625rem] xl:text-[3.875rem] 2xl:text-[4.5rem]">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.5 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease }}
          className="mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
        >
          From professional sports surfaces to complete athletic facilities, we design and deliver durable, high-performance environments built for every game.
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15, ease }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <ButtonLink href="/solutions" size="lg">Explore Our Solutions</ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="outline">Discuss Your Project</ButtonLink>
        </motion.div>
      </motion.div>

      <motion.a
        href="#intro"
        aria-label="Scroll to introduction"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 right-5 hidden flex-col items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60 md:right-10 md:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <motion.span animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="size-4" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
