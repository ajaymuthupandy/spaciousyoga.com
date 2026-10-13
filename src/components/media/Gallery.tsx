"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Motion";

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Mosaic only: "tall" spans two rows, "feature" spans two rows and two columns. */
  span?: "tall" | "feature";
};

/**
 * Edge-to-edge photo grid with an accessible lightbox on the native <dialog>
 * (focus containment, Escape and focus return come from the platform; arrow
 * keys move between photos).
 *
 * Tiles sit flush with no gutters. In a mosaic every tile is a multiple of one
 * 4:3 cell (tall 2:3, feature 4:3 across 2×2), so rows always line up exactly.
 */
export function Gallery({
  images,
  label,
  columns = 4,
  ratio = "4 / 5",
  mosaic = false,
}: {
  images: GalleryImage[];
  label: string;
  columns?: 3 | 4;
  /** Tile shape for a plain grid. */
  ratio?: string;
  mosaic?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (index !== null && dialog && !dialog.open) dialog.showModal();
  }, [index]);
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : images[index];
  const cols = columns === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4";

  const tile = (img: GalleryImage) => {
    if (!mosaic) return { className: "", style: { aspectRatio: ratio } };
    if (img.span === "feature") return { className: "col-span-2 row-span-2", style: { aspectRatio: "4 / 3" } };
    if (img.span === "tall") return { className: "row-span-2", style: { aspectRatio: "2 / 3" } };
    return { className: "", style: { aspectRatio: "4 / 3" } };
  };

  return (
    <>
      <Reveal as="ul" aria-label={label} className={`grid ${cols} ${mosaic ? "grid-flow-dense" : ""}`}>
        {images.map((img, i) => {
          const t = tile(img);
          return (
            <li key={img.src} className={`relative overflow-hidden bg-stone ${t.className}`} style={t.style}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group absolute inset-0 block h-full w-full"
                aria-label={`View larger: ${img.alt || `photo ${i + 1}`}`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes={
                    img.span === "feature"
                      ? "(min-width: 640px) 46vw, 100vw"
                      : columns === 3
                        ? "(min-width: 1440px) 480px, 34vw"
                        : "(min-width: 640px) 23vw, 50vw"
                  }
                  className="object-cover transition-transform duration-[1200ms] ease-glide group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
              </button>
            </li>
          );
        })}
      </Reveal>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.alt || "Photo" : "Photo viewer"}
        className="tone-night m-0 h-dvh max-h-none w-screen max-w-none p-0 backdrop:bg-night/90"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between gap-4 px-[var(--edge)]">
              <p className="text-fine" aria-live="polite">
                <span className="tabular-nums">
                  {index! + 1} / {images.length}
                </span>
                {current.alt && <span className="muted ml-4">{current.alt}</span>}
              </p>
              <button type="button" onClick={close} autoFocus className="-mr-2 flex min-h-11 items-center px-2 text-[0.9375rem] font-medium">
                Close
              </button>
            </div>
            <div className="relative min-h-0 flex-1 px-[var(--edge)] pb-[var(--edge)]">
              <div className="relative h-full w-full">
                <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" quality={80} className="object-contain" />
              </div>
            </div>
            {images.length > 1 && (
              <div className="hairline grid shrink-0 grid-cols-2 border-t">
                <button type="button" onClick={() => step(-1)} className="hairline min-h-14 border-r text-[0.9375rem] font-medium transition-colors hover:bg-night-raised">
                  Previous
                </button>
                <button type="button" onClick={() => step(1)} className="min-h-14 text-[0.9375rem] font-medium transition-colors hover:bg-night-raised">
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
