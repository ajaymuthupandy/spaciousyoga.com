"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "@/components/ui/icons";

/**
 * Click-to-load YouTube player. Only a thumbnail is fetched until the visitor
 * chooses to play, so pages with dozens of videos stay light and no YouTube
 * cookies are set without an explicit action. Uses the privacy-enhanced domain.
 */
export function YouTube({
  id,
  title,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: {
  id: string;
  title: string;
  sizes?: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative aspect-video overflow-hidden bg-forest-deep ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex h-full w-full items-center justify-center"
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-paper/95 text-forest shadow-[0_8px_30px_rgb(0_0_0/0.25)] transition-transform duration-200 ease-out-soft group-hover:scale-105 group-active:scale-95">
            <PlayIcon size={22} className="translate-x-px" />
          </span>
        </button>
      )}
    </div>
  );
}
