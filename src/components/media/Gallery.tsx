"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CloseIcon } from "@/components/ui/icons";

export type GalleryImage = { src: string; width: number; height: number; alt: string };

/**
 * Photo grid with an accessible lightbox built on the native <dialog> element
 * (focus containment, Escape to close and focus return come from the platform).
 * Arrow keys move between photos.
 */
export function Gallery({
  images,
  label,
  layout = "masonry",
  columns = 4,
}: {
  images: GalleryImage[];
  label: string;
  layout?: "masonry" | "row";
  columns?: 3 | 4;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => setIndex(i);

  // Open the dialog after its contents have rendered so focus lands on the close button.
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

  return (
    <>
      <ul
        aria-label={label}
        className={
          layout === "masonry"
            ? "columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 [&>li]:mb-3 sm:[&>li]:mb-4"
            : `grid grid-cols-2 gap-3 sm:gap-4 ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`
        }
      >
        {images.map((img, i) => (
          <li key={img.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => open(i)}
              className="group block w-full overflow-hidden bg-paper-deep"
              aria-label={`View larger: ${img.alt || `photo ${i + 1}`}`}
            >
              <Image
                src={img.src}
                alt=""
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
                className={`w-full transition-transform duration-500 ease-out-soft group-hover:scale-[1.025] ${
                  layout === "row" ? "aspect-[4/5] object-cover" : "h-auto"
                }`}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.alt || "Photo" : "Photo viewer"}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-forest-deep/96 p-0 text-on-forest backdrop:bg-forest-deep/80"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-small text-on-forest-soft" aria-live="polite">
                {index! + 1} / {images.length}
                {current.alt && <span className="ml-3 text-on-forest">{current.alt}</span>}
              </p>
              <button
                type="button"
                onClick={close}
                className="flex size-11 items-center justify-center rounded-full hover:bg-white/10"
                aria-label="Close photo viewer"
                autoFocus
              >
                <CloseIcon size={22} />
              </button>
            </div>
            <div className="relative min-h-0 flex-1 px-2 pb-2 sm:px-16 sm:pb-8">
              <div className="relative h-full w-full">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  quality={80}
                  className="object-contain"
                />
              </div>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-forest-deep/70 hover:bg-forest-deep sm:left-4"
                    aria-label="Previous photo"
                  >
                    <ArrowLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-forest-deep/70 hover:bg-forest-deep sm:right-4"
                    aria-label="Next photo"
                  >
                    <ArrowRight size={22} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
