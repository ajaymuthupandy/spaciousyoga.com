import Image from "next/image";
import { wpImage } from "@/lib/images";

type PhotoProps = {
  /** WordPress upload path, e.g. "2020/03/iain-1.jpg" */
  src: string;
  /** Describe what matters in the photo; pass "" for purely decorative images. */
  alt: string;
  sizes: string;
  /** Crop to an aspect ratio (CSS value such as "4 / 5"). Omit to show the whole photo. */
  ratio?: string;
  /** object-position used when cropping, e.g. "50% 30%". */
  position?: string;
  preload?: boolean;
  className?: string;
  imgClassName?: string;
  quality?: 70 | 80;
};

/**
 * Responsive photograph with reserved space. Cropped photos use `fill` inside an
 * aspect-ratio box so composition is set deliberately per placement.
 */
export function Photo({
  src,
  alt,
  sizes,
  ratio,
  position = "50% 50%",
  preload = false,
  className = "",
  imgClassName = "",
  quality = 70,
}: PhotoProps) {
  const img = wpImage(src);

  if (ratio) {
    return (
      <div className={`relative overflow-hidden bg-paper-deep ${className}`} style={{ aspectRatio: ratio }}>
        <Image
          src={img.src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={quality}
          className={`object-cover ${imgClassName}`}
          style={{ objectPosition: position }}
        />
      </div>
    );
  }

  return (
    <Image
      src={img.src}
      alt={alt}
      width={img.width}
      height={img.height}
      sizes={sizes}
      preload={preload}
      quality={quality}
      className={`h-auto w-full bg-paper-deep ${className} ${imgClassName}`}
    />
  );
}
