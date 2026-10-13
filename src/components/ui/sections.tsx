import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Motion";
import { Button } from "./links";
import { Photo } from "./Photo";

/** The site has two surfaces: light canvas and dark night green. */
export type Tone = "canvas" | "night";
const toneClass: Record<Tone, string> = {
  canvas: "",
  night: "tone-night",
};

type Img = { src: string; alt: string; position?: string };

/** Section heading: an h2 and an optional intro. */
export function SectionTitle({
  title,
  intro,
  id,
  as: Tag = "h2",
  align = "left",
  className = "",
}: {
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h2" | "h3";
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      <Tag id={id} className={`text-t2 max-w-[24ch] ${center ? "mx-auto" : ""}`}>
        {title}
      </Tag>
      {intro && <div className={`muted mt-5 max-w-[54ch] text-intro ${center ? "mx-auto" : ""}`}>{intro}</div>}
    </div>
  );
}

const rise = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Opening of an interior page, on the night band like the home page hero and
 * "Mysore room". It runs up under the header, which turns light over it
 * (data-hero). With a photo, the text takes five columns and the photo seven,
 * kept inside the grid so the 750px source photos stay sharp. Without one, the
 * title and lede sit on the hero's 7 / 5 split.
 */
export function PageIntro({
  title,
  lede,
  image,
  children,
}: {
  title: ReactNode;
  lede?: ReactNode;
  image?: Img;
  children?: ReactNode;
}) {
  return (
    <header data-hero className="tone-night -mt-[var(--header-h)] pt-[var(--header-h)]">
      {image ? (
        <div className="wrap grid gap-10 pt-[var(--space-block-sm)] pb-[var(--space-block)] lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-5 lg:pr-8">
            <h1 className="rise text-t1 max-w-[16ch]" style={rise(120)}>
              {title}
            </h1>
            {lede && (
              <div className="rise muted mt-6 max-w-[44ch] text-intro" style={rise(220)}>
                {lede}
              </div>
            )}
            {children && (
              <div className="rise" style={rise(320)}>
                {children}
              </div>
            )}
          </div>
          <div className="rise lg:col-span-7" style={rise(60)}>
            <Photo
              src={image.src}
              alt={image.alt}
              ratio="4 / 3"
              position={image.position}
              motion="none"
              preload
              sizes="(min-width: 1440px) 740px, (min-width: 1024px) 52vw, 100vw"
            />
          </div>
        </div>
      ) : (
        <div className="wrap grid gap-8 pt-[clamp(3.5rem,2rem+6vw,8rem)] pb-[var(--space-block)] lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="rise text-hero lg:col-span-7" style={rise(120)}>
            {title}
          </h1>
          <div className="lg:col-span-5 lg:pb-3">
            {lede && (
              <div className="rise muted max-w-[40ch]" style={rise(260)}>
                {lede}
              </div>
            )}
            {children && (
              <div className="rise" style={rise(340)}>
                {children}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

/** Full-bleed photograph beside a column of text. */
export function Split({
  image,
  side = "left",
  tone = "canvas",
  children,
  id,
  labelledBy,
  as: Tag = "section",
}: {
  image: Img;
  side?: "left" | "right";
  tone?: Tone;
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  as?: "section" | "div";
}) {
  return (
    <Tag id={id} aria-labelledby={labelledBy} className={`split split-${side} ${toneClass[tone]}`}>
      <div className="split-media">
        {/* Pinned at one screen tall if the text column ever runs longer than the viewport. */}
        <Photo
          src={image.src}
          alt={image.alt}
          ratio="fill"
          position={image.position}
          motion="parallax"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="lg:sticky lg:top-0 lg:max-h-svh"
        />
      </div>
      <Reveal className="split-text">
        <div className="max-w-[34rem]">{children}</div>
      </Reveal>
    </Tag>
  );
}

/** "On this page" links for long pages; scrolls sideways on small screens. */
export function Jump({ items, label = "On this page" }: { items: { id: string; label: string }[]; label?: string }) {
  return (
    <nav aria-label={label} className="hairline sticky top-0 z-30 border-y bg-canvas">
      <div className="wrap scroll-fade flex items-center gap-8 overflow-x-auto [scrollbar-width:none]">
        <span className="muted hidden shrink-0 text-fine sm:block">{label}</span>
        <ul className="flex shrink-0 gap-7">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="flex min-h-14 items-center text-fine font-medium whitespace-nowrap">
                <span className="link-line">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

type Action = { href: string; label: string };

/**
 * Closing call to action at the end of a page, set like the home page's course
 * band: the title on seven columns, the note and buttons on the other five.
 */
export function Closing({
  title,
  children,
  primary,
  secondary,
  tone = "night",
}: {
  title: ReactNode;
  children?: ReactNode;
  primary: Action;
  secondary?: Action;
  tone?: Tone;
}) {
  const dark = tone === "night";
  return (
    <section className={dark ? toneClass[tone] : "wrap block-y"}>
      <Reveal className={`grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8 ${dark ? "wrap block-y" : ""}`}>
        <h2 className="text-t1 max-w-[16ch] lg:col-span-7">{title}</h2>
        <div className="lg:col-span-5 lg:pb-2">
          {children && <div className="muted max-w-[44ch]">{children}</div>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={primary.href} variant={dark ? "light" : "solid"} className="max-sm:w-full">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant={dark ? "outline-light" : "outline"} className="max-sm:w-full">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Rows with a short title on the left and the explanation on the right. */
export function RuledRows({ items, numbered = false }: { items: { title: string; body: ReactNode }[]; numbered?: boolean }) {
  const Tag = numbered ? "ol" : "ul";
  return (
    <Tag className="hairline border-t">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} className="hairline grid gap-3 border-b py-8 md:grid-cols-12 md:gap-8 md:py-10">
          <h3 className="flex gap-4 font-display text-t3 md:col-span-5">
            {numbered && (
              <span aria-hidden="true" className="w-8 shrink-0 text-sindoor">
                {i + 1}.
              </span>
            )}
            <span>{item.title}</span>
          </h3>
          <div className={`muted md:col-span-7 ${numbered ? "pl-12 md:pl-0" : ""}`}>{item.body}</div>
        </Reveal>
      ))}
    </Tag>
  );
}
