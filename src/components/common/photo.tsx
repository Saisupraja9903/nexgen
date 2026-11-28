import Image from "next/image";
import { preload } from "react-dom";
import { cn } from "@/lib/utils";
import { photoAliases, photoVariants } from "@/lib/photo-variants";

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Focal point, e.g. "center 60%" */
  position?: string;
};

/** Responsive, lazy-loaded photo that fills its (relatively positioned) parent. */
export function Photo({ src, alt, className, sizes = "100vw", priority = false, position = "center" }: PhotoProps) {
  const variants = photoVariants[src] ?? photoVariants[photoAliases[src]];
  if (variants?.length) {
    const srcSet = variants.map((variant) => `${variant.src} ${variant.width}w`).join(", ");
    const fallback = variants[variants.length - 1].src;
    if (priority) preload(fallback, { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
    return (
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        data-nimg="fill"
        className={cn("object-cover", className)}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent", objectPosition: position }}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      className={cn("object-cover", className)}
      style={{ objectPosition: position }}
    />
  );
}
