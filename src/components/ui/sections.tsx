import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Motion";
import { Button } from "./links";
import { Photo } from "./Photo";

export type Tone = "canvas" | "stone" | "night" | "sindoor";
const toneClass: Record<Tone, string> = {
  canvas: "",
  stone: "tone-stone",
  night: "tone-night",
  sindoor: "tone-sindoor",
};

type Img = { src: string; alt: string; position?: string };
type IntroImg = Img & {
  /**
   * "bleed" (default) runs a portrait photo to the screen edge. "inset" keeps a
   * landscape photo at its own proportions inside the grid, so it is never
   * over-cropped or enlarged past its source size.
   */
  mode?: "bleed" | "inset";
};

/** Section heading: optional eyebrow, an h2 and an optional intro. */
export function SectionTitle({
  eyebrow,
  title,
  intro,
  id,
  as: Tag = "h2",
  align = "left",
  className = "",
}: {
  eyebrow?: string;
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
      {eyebrow && <p className={`eyebrow mb-5 ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <Tag id={id} className={`text-t2 max-w-[24ch] ${center ? "mx-auto" : ""}`}>
        {title}
      </Tag>
      {intro && <div className={`muted mt-5 max-w-[54ch] text-intro ${center ? "mx-auto" : ""}`}>{intro}</div>}
    </div>
  );
}

/**
 * Opening of an interior page. With an image it is a full-bleed split; without
 * one the title is set centred over a single hairline.
 */
export function PageIntro({
  eyebrow,
  title,
  lede,
  image,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  image?: IntroImg;
  children?: ReactNode;
}) {
  if (image?.mode === "inset") {
    return (
      <header className="tone-stone">
        <div className="wrap grid items-center gap-12 py-[var(--space-block-sm)] lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            {eyebrow && <p className="eyebrow rise mb-8">{eyebrow}</p>}
            <h1 className="rise text-t1" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
              {title}
            </h1>
            {lede && (
              <div className="rise muted mt-8 max-w-[46ch] text-intro" style={{ "--rise-delay": "200ms" } as React.CSSProperties}>
                {lede}
              </div>
            )}
            {children}
          </div>
          <div className="lg:col-span-7">
            <Photo src={image.src} alt={image.alt} motion="none" preload sizes="(min-width: 1440px) 750px, (min-width: 1024px) 55vw, 100vw" />
          </div>
        </div>
      </header>
    );
  }

  if (image) {
    return (
      <header className="split split-right split-intro tone-stone">
        <div className="split-media">
          <Photo src={image.src} alt={image.alt} ratio="fill" position={image.position} motion="none" preload sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div className="split-text lg:justify-end">
          {eyebrow && (
            <p className="eyebrow rise mb-8" style={{ "--rise-delay": "80ms" } as React.CSSProperties}>
              {eyebrow}
            </p>
          )}
          <h1 className="rise text-t1 max-w-[14ch]" style={{ "--rise-delay": "160ms" } as React.CSSProperties}>
            {title}
          </h1>
          {lede && (
            <div className="rise muted mt-8 max-w-[46ch] text-intro" style={{ "--rise-delay": "260ms" } as React.CSSProperties}>
              {lede}
            </div>
          )}
          {children && (
            <div className="rise" style={{ "--rise-delay": "340ms" } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </header>
    );
  }

  return (
    <header className="wrap text-center">
      <div className="hairline border-b pt-[var(--space-block-sm)] pb-[var(--space-block-sm)]">
        {eyebrow && <p className="eyebrow rise mb-8 justify-center">{eyebrow}</p>}
        <h1 className="rise text-t1 mx-auto max-w-[16ch]" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
          {title}
        </h1>
        {lede && (
          <div className="rise muted mx-auto mt-8 max-w-[52ch] text-intro" style={{ "--rise-delay": "200ms" } as React.CSSProperties}>
            {lede}
          </div>
        )}
        {children && (
          <div className="rise" style={{ "--rise-delay": "280ms" } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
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
    <nav aria-label={label} className="tone-stone hairline sticky top-0 z-30 border-b">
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

/** Closing call to action at the end of a page, set centred. */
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
  const dark = tone === "night" || tone === "sindoor";
  return (
    <section className={toneClass[tone]}>
      <Reveal className="wrap block-y text-center">
        <h2 className="text-t1 mx-auto max-w-[16ch]">{title}</h2>
        {children && <div className="muted mx-auto mt-8 max-w-[52ch] text-intro">{children}</div>}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href={primary.href} variant={dark ? "light" : "solid"}>
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant={dark ? "outline-light" : "outline"}>
              {secondary.label}
            </Button>
          )}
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
