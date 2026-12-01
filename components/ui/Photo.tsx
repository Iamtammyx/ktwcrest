import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/photos";
import { cn } from "@/lib/utils";

type PhotoProps = {
  name: PhotoKey;
  /** Controls the frame: give it an aspect ratio or explicit height. */
  className?: string;
  /** Responsive sizes hint so the browser downloads the right width. */
  sizes: string;
  /** Load immediately with high fetch priority (above-the-fold only). */
  eager?: boolean;
  /** Reveal on scroll (default for lazy photos). See MotionObserver. */
  reveal?: boolean;
  /** Drift slightly slower than the page on wide screens. */
  parallax?: boolean;
};

/** Cropped, responsive photograph from the local library. */
export function Photo({
  name,
  className,
  sizes,
  eager = false,
  reveal = !eager,
  parallax = false,
}: PhotoProps) {
  const photo = photos[name];
  return (
    <div
      className={cn("relative overflow-hidden bg-paper-deep", className)}
      data-reveal={reveal ? "image" : undefined}
      data-parallax={parallax ? "" : undefined}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}
