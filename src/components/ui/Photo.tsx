import Image from "next/image";
import { Frame } from "@/components/motion/Motion";
import { wpImage } from "@/lib/images";

type PhotoProps = {
  /** WordPress upload path, e.g. "2020/03/iain-1.jpg" */
  src: string;
  /** Describe what matters in the photo; pass "" for purely decorative images. */
  alt: string;
  sizes: string;
  /**
   * How the photo is placed:
   * - a CSS aspect ratio such as "4 / 5" crops to that shape,
   * - "fill" covers whatever box the parent gives it (the parent sets the size),
   * - omitted shows the whole photo at its own proportions.
   */
  ratio?: string;
  /** object-position for cropped photos, e.g. "50% 30%". */
  position?: string;
  motion?: "reveal" | "parallax" | "none";
  preload?: boolean;
  className?: string;
  quality?: 70 | 80;
};

/**
 * Responsive photograph that always reserves its space, so nothing shifts as
 * images load. Cropped photos fill their frame edge to edge with object-cover.
 */
export function Photo({
  src,
  alt,
  sizes,
  ratio,
  position = "50% 50%",
  motion = "reveal",
  preload = false,
  className = "",
  quality = 70,
}: PhotoProps) {
  const img = wpImage(src);

  if (ratio) {
    const fill = ratio === "fill";
    return (
      <Frame
        motion={motion}
        className={`bg-ink/5 ${fill ? "h-full w-full" : ""} ${className}`}
        style={fill ? undefined : { aspectRatio: ratio }}
      >
        <Image
          src={img.src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={quality}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </Frame>
    );
  }

  return (
    <Frame motion={motion === "parallax" ? "reveal" : motion} className={`bg-ink/5 ${className}`} style={{ aspectRatio: `${img.width} / ${img.height}` }}>
      <Image src={img.src} alt={alt} fill sizes={sizes} preload={preload} quality={quality} className="object-cover" />
    </Frame>
  );
}
