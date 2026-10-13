"use client";

import Image from "next/image";
import { useState } from "react";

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
    <div className={`relative aspect-video overflow-hidden bg-night ${className}`}>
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
            className="object-cover transition-transform duration-[1200ms] ease-glide group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-night/25 transition-colors duration-500 group-hover:bg-night/10" />
          <span className="relative flex size-[4.5rem] items-center justify-center rounded-full border border-white/80 text-white transition-[background-color,color,transform] duration-300 ease-glide group-hover:scale-105 group-hover:bg-white group-hover:text-ink">
            <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true" focusable="false" className="translate-x-0.5">
              <path d="M17 10 1 19V1z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
