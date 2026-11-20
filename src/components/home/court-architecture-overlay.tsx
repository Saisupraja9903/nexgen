"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";

const previewEvent = "nexgen:court-architecture-preview";

/** Portaled preview keeps viewport positioning independent of animated cards. */
export function CourtArchitectureOverlay({ sport, src }: { sport: string; src: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const close = () => setVisible(false);
  const show = () => {
    window.dispatchEvent(new CustomEvent(previewEvent, { detail: src }));
    setVisible(true);
  };

  useEffect(() => {
    setHost(document.body);
    const switchPreview = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== src) {
        setVisible(false);
      }
    };
    window.addEventListener(previewEvent, switchPreview);
    return () => {
      window.removeEventListener(previewEvent, switchPreview);
    };
  }, [src]);

  useEffect(() => {
    if (!visible) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButton.current?.focus({ preventScroll: true });
    const dismiss = () => setVisible(false);
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!button.current?.contains(target) && !panel.current?.contains(target)) dismiss();
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", keyboard);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [visible]);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={`${visible ? "Hide" : "Show"} ${sport} court architecture`}
        aria-expanded={visible}
        aria-haspopup="dialog"
        onClick={() => { if (visible) close(); else show(); }}
        className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
      />
      {host && createPortal(
        <AnimatePresence>
          {visible && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.7, ease: [0.64, 0, 0.78, 0] } }}
              transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 1200 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/45 p-4"
            >
              <motion.div
                ref={panel}
                role="dialog"
                aria-modal="true"
                aria-label={`${sport} court architecture`}
                initial={reduce ? false : { scale: 0.15, z: -900, opacity: 0, filter: "blur(10px)" }}
                animate={{ scale: 1, z: 0, opacity: 1, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : {
                  scale: 0.15,
                  z: -900,
                  opacity: 0,
                  filter: "blur(10px)",
                  transition: { duration: 0.7, ease: [0.64, 0, 0.78, 0] },
                }}
                transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                className="pointer-events-auto relative w-full max-w-[720px] rounded-2xl bg-white p-4 shadow-2xl"
              >
                <Image
                  src={src}
                  alt={`${sport} dimensioned court architecture plan`}
                  width={2550}
                  height={1650}
                  unoptimized
                  className="block h-auto max-h-[calc(75vh-2rem)] w-full object-contain"
                />
                <button
                  ref={closeButton}
                  type="button"
                  aria-label={`Close ${sport} court architecture`}
                  onClick={close}
                  className="absolute right-1 top-1 inline-flex size-8 items-center justify-center rounded-full bg-white text-charcoal shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        host,
      )}
    </>
  );
}
