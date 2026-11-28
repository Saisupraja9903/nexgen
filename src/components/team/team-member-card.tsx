"use client";

import { useId, useState, type ReactNode } from "react";
import { RotateCw } from "lucide-react";
import type { TeamMember } from "@/content/types";
import styles from "./team-section.module.css";

export function TeamMemberCard({ member, children }: { member: TeamMember; children: ReactNode }) {
  const [flipped, setFlipped] = useState(false);
  const bioId = useId();

  return (
    <button
      type="button"
      aria-label={member.designation ? `${member.name}, ${member.designation} profile details` : `${member.name} profile details`}
      aria-pressed={flipped}
      aria-describedby={flipped && member.bio ? bioId : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setFlipped(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setFlipped(false);
      }}
      onClick={(event) => {
        const pointerType = (event.nativeEvent as PointerEvent).pointerType;
        if (event.detail === 0 || pointerType === "touch" || pointerType === "pen" ||
          (!pointerType && !window.matchMedia("(hover: hover)").matches)) {
          setFlipped((value) => !value);
        }
      }}
      className={`${styles.card} rounded-3xl text-left shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green`}
    >
      <span data-flipped={flipped} className={styles.rotator}>
        <span aria-hidden="true" className={`${styles.face} rounded-3xl bg-charcoal`}>
          {children}
          <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-charcoal via-charcoal/90 to-transparent px-5 pb-5 pt-12 text-white">
            <span className="block font-display text-xl font-bold">{member.name}</span>
            {member.designation && <span className="mt-1 block text-sm font-semibold text-white/85">{member.designation}</span>}
          </span>
        </span>
        <span aria-hidden={!flipped} className={`${styles.face} ${styles.back} flex flex-col justify-center rounded-3xl border border-line bg-paper p-5 sm:p-6`}>
          <span className="font-display text-xl font-bold text-charcoal">{member.name}</span>
          {member.designation && <span className="mt-1 text-sm font-semibold text-brand-green">{member.designation}</span>}
          {member.department && <span className="mt-1 text-xs text-muted">{member.department}</span>}
          {member.bio && <span id={bioId} className="mt-3 text-sm leading-relaxed text-ink">{member.bio}</span>}
          <RotateCw aria-hidden="true" className="absolute right-4 top-4 size-5 text-brand-green" />
        </span>
      </span>
    </button>
  );
}
