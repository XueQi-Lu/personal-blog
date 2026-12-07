import Image from "next/image";

/** True for local raster assets and Vercel Blob URLs that the Next.js optimizer
 *  is allowed to handle. Arbitrary pasted URLs and SVG files fall back to <img>. */
export function isOptimizableImage(src: string) {
  if (!src) return false;
  if (src.startsWith("/")) return !/\.svg($|\?)/i.test(src);
  try {
    const url = new URL(src);
    return url.protocol === "https:" && /(^|\.)public\.blob\.vercel-storage\.com$/i.test(url.hostname);
  } catch {
    return false;
  }
}

type SmartImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Fills a positioned parent. Uses next/image (AVIF/WebP + responsive sizes) for
 *  local/Blob assets and degrades to a plain <img> for external or SVG sources. */
export function SmartImage({ src, alt, sizes, priority = false, className }: SmartImageProps) {
  if (!isOptimizableImage(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "100vw"}
      priority={priority}
      className={className}
    />
  );
}
