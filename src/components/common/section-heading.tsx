import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Eyebrow({ children, tone = "light", className }: { children: React.ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p
      className={cn(
        "mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.22em]",
        tone === "light" ? "text-brand-green" : "text-turf",
        className,
      )}
    >
      <span className={cn("h-px w-8", tone === "light" ? "bg-brand-green" : "bg-turf")} aria-hidden="true" />
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, tone = "light", align = "left", className }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2 className={cn("font-display text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl text-balance", dark ? "text-white" : "text-charcoal")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-6 text-base leading-relaxed md:text-lg", dark ? "text-white/70" : "text-muted")}>{description}</p>
      )}
    </Reveal>
  );
}
