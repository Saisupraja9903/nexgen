import Image from "next/image";
import { cn } from "@/lib/utils";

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
