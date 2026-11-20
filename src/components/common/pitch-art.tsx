"use client";

import { motion, useReducedMotion } from "motion/react";

/** Technical sports-pitch line drawing. Lines draw in once the section is visible. */
export function PitchArt({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: reduce ? { pathLength: 1 } : { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 2.2, delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="pitchGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#2d6c26" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0e1518" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="turfBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d6c26" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0e1518" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="#0e1518" />
      <rect width="1600" height="900" fill="url(#pitchGlow)" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x="0" y={i * 100} width="1600" height="50" fill="url(#turfBand)" opacity={i % 2 ? 0.35 : 0.2} />
      ))}
      <g fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeLinecap="round">
        <motion.rect x="200" y="140" width="1200" height="620" rx="2" {...draw(0)} />
        <motion.line x1="800" y1="140" x2="800" y2="760" {...draw(0.4)} />
        <motion.circle cx="800" cy="450" r="110" {...draw(0.6)} />
        <motion.circle cx="800" cy="450" r="5" fill="rgba(255,255,255,0.7)" {...draw(0.8)} />
        <motion.rect x="200" y="300" width="170" height="300" {...draw(0.9)} />
        <motion.rect x="1230" y="300" width="170" height="300" {...draw(0.9)} />
        <motion.path d="M200 340 Q 300 450 200 560" {...draw(1.1)} />
        <motion.path d="M1400 340 Q 1300 450 1400 560" {...draw(1.1)} />
      </g>
      <motion.path
        d="M0 720 C 300 650, 500 800, 800 730 S 1300 640, 1600 700"
        fill="none"
        stroke="#5fa83a"
        strokeWidth="6"
        strokeOpacity="0.6"
        {...draw(1.2)}
      />
    </svg>
  );
}
