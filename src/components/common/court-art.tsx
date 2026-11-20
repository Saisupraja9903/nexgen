import { cn } from "@/lib/utils";

export type CourtKind = "hockey" | "volleyball" | "squash" | "multipurpose" | "cricket";

const palettes: Record<CourtKind, { surface: string; surround: string }> = {
  hockey: { surface: "#2f7d3a", surround: "#1d4f27" },
  volleyball: { surface: "#c8683a", surround: "#2b5c9e" },
  squash: { surface: "#c9a06a", surround: "#7d5c36" },
  multipurpose: { surface: "#2b5c9e", surround: "#2d6c26" },
  cricket: { surface: "#3e8e3f", surround: "#245a2a" },
};

/**
 * Top-down line drawing of a court or pitch. Used where NexGen has no
 * photograph of that sport yet. It is exposed to assistive tech as an
 * illustration, never as a photo of a facility.
 */
export function CourtArt({ kind, label, className }: { kind: CourtKind; label: string; className?: string }) {
  const p = palettes[kind];
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Illustration of a ${label.toLowerCase()} layout`}
      className={cn("absolute inset-0 h-full w-full", className)}
    >
      <rect width="400" height="300" fill={p.surround} />
      <g stroke="#ffffff" strokeWidth="3" fill="none" strokeLinejoin="round">
        {kind === "hockey" && (
          <>
            <rect x="40" y="40" width="320" height="220" fill={p.surface} />
            <line x1="200" y1="40" x2="200" y2="260" />
            <line x1="120" y1="40" x2="120" y2="260" strokeDasharray="6 6" />
            <line x1="280" y1="40" x2="280" y2="260" strokeDasharray="6 6" />
            <path d="M40 95 A 62 62 0 0 1 40 205" />
            <path d="M360 95 A 62 62 0 0 0 360 205" />
            <rect x="34" y="138" width="6" height="24" fill="#fff" />
            <rect x="360" y="138" width="6" height="24" fill="#fff" />
          </>
        )}
        {kind === "volleyball" && (
          <>
            <rect x="60" y="60" width="280" height="180" fill={p.surface} />
            <line x1="200" y1="50" x2="200" y2="250" strokeWidth="5" />
            <line x1="153" y1="60" x2="153" y2="240" />
            <line x1="247" y1="60" x2="247" y2="240" />
          </>
        )}
        {kind === "squash" && (
          <>
            <rect x="90" y="30" width="220" height="240" fill={p.surface} />
            <line x1="90" y1="150" x2="310" y2="150" stroke="#c0392b" />
            <line x1="200" y1="150" x2="200" y2="270" stroke="#c0392b" />
            <rect x="90" y="150" width="55" height="55" stroke="#c0392b" />
            <rect x="255" y="150" width="55" height="55" stroke="#c0392b" />
            <line x1="90" y1="44" x2="310" y2="44" stroke="#c0392b" strokeWidth="5" />
          </>
        )}
        {kind === "multipurpose" && (
          <>
            <rect x="40" y="40" width="320" height="220" fill={p.surface} />
            <line x1="200" y1="40" x2="200" y2="260" />
            <circle cx="200" cy="150" r="34" />
            <path d="M40 90 L 90 90 A 60 60 0 0 1 90 210 L 40 210" />
            <path d="M360 90 L 310 90 A 60 60 0 0 0 310 210 L 360 210" />
            <rect x="80" y="70" width="240" height="160" stroke="#f2c230" />
            <line x1="200" y1="70" x2="200" y2="230" stroke="#f2c230" />
          </>
        )}
        {kind === "cricket" && (
          <>
            <ellipse cx="200" cy="150" rx="170" ry="125" fill={p.surface} />
            <rect x="185" y="95" width="30" height="110" fill="#c9b27a" stroke="none" />
            <line x1="180" y1="108" x2="220" y2="108" />
            <line x1="180" y1="192" x2="220" y2="192" />
            <ellipse cx="200" cy="150" rx="95" ry="75" strokeDasharray="6 6" />
          </>
        )}
      </g>
    </svg>
  );
}
