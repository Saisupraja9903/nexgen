import { Photo } from "@/components/common/photo";
import { Eyebrow } from "@/components/common/section-heading";
import { Reveal, ImageReveal } from "@/components/common/reveal";
import { imageSizes } from "@/content/image-sizes";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  /** Optional size constraints for this page's framed image. */
  imageClassName?: string;
  /** Explicit aspect ratio for a framed image, including complete portrait photographs. */
  imageAspectRatio?: number;
  position?: string;
  children?: React.ReactNode;
  background?: React.ReactNode;
  /** Shorter hero for list pages */
  compact?: boolean;
};

/** Below this native width a photo is shown in a framed panel instead of full-bleed. */
const FULL_BLEED_MIN_WIDTH = 1800;

/**
 * Cinematic inner-page hero. High-resolution photos run full-bleed. Smaller
 * photos sit in a framed panel on the dark pitch-grid background, so they are
 * never stretched past a sharp size.
 */
export function PageHero({ eyebrow, title, description, image, imageAlt, imageClassName, imageAspectRatio, position, children, background, compact }: PageHeroProps) {
  const size = imageSizes[image];
  // An explicit panel ratio keeps the existing framed layout even with an HD source.
  const fullBleed = imageAspectRatio === undefined && (size?.w ?? 0) >= FULL_BLEED_MIN_WIDTH && (size ? size.w / size.h : 0) < 2.6;

  const copy = (
    <>
      <Reveal>
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className={cn("font-display font-bold leading-[0.98] text-balance", fullBleed ? "max-w-4xl text-5xl md:text-7xl lg:text-8xl" : "text-[2.6rem] sm:text-5xl md:text-6xl xl:text-7xl")}>
          {title}
        </h1>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{description}</p>
        </Reveal>
      )}
      {children && <Reveal delay={0.3} className="mt-7 flex flex-wrap gap-4">{children}</Reveal>}
    </>
  );

  if (fullBleed) {
    return (
      <section className={cn("relative isolate flex items-end overflow-hidden bg-charcoal text-white", compact ? "min-h-[58vh]" : "min-h-[78vh]")}>
        <Photo src={image} alt={imageAlt} priority sizes="100vw" position={position} className="-z-10 opacity-80" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/80 via-transparent to-transparent" aria-hidden="true" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-40 md:px-10 md:pb-28">{copy}</div>
      </section>
    );
  }

  // Landscape heroes share a consistent footprint; portrait crops can opt out.
  const panelAspect = imageAspectRatio ?? 3 / 2;

  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-white">
      <div className="bg-grid-pitch absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
      <div className="absolute -right-40 top-0 -z-10 size-[44rem] rounded-full bg-brand-green/25 blur-[120px]" aria-hidden="true" />
      {background}
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-5 pb-12 pt-28 md:gap-10 md:px-10 md:pb-16 md:pt-32 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[minmax(0,1fr)_560px]">
        <div className="min-w-0">{copy}</div>
        <div className="flex min-w-0 items-center justify-center lg:justify-start">
          <ImageReveal className={cn("relative mx-auto w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-white/10 bg-brand-slate-deep shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]", imageClassName)}>
            <div className="relative w-full" style={{ aspectRatio: String(panelAspect) }}>
              <Photo src={image} alt={imageAlt} priority sizes="(min-width:1280px) 560px, (min-width:1024px) 45vw, (min-width:640px) 560px, 100vw" position={position} />
            </div>
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
