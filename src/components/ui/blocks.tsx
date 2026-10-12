import type { ReactNode } from "react";
import { ButtonLink } from "./links";

/** "On this page" links for long pages. Horizontal scroller on small screens. */
export function InPageNav({ items, label = "On this page" }: { items: { id: string; label: string }[]; label?: string }) {
  return (
    <nav aria-label={label} className="border-y border-line">
      <div className="container-site flex items-center gap-6 overflow-x-auto py-1 [scrollbar-width:none]">
        <span className="label hidden shrink-0 text-ink-soft sm:block">{label}</span>
        <ul className="flex shrink-0 gap-1">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="inline-flex min-h-11 items-center px-3 text-small font-medium whitespace-nowrap text-ink transition-colors hover:text-forest hover:underline hover:underline-offset-4"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

type Action = { href: string; label: string };

/** Closing call to action used at the end of content pages. */
export function CtaBand({
  title,
  children,
  primary,
  secondary,
  tone = "forest",
}: {
  title: ReactNode;
  children?: ReactNode;
  primary: Action;
  secondary?: Action;
  tone?: "forest" | "paper";
}) {
  const forest = tone === "forest";
  return (
    <section className={forest ? "on-forest bg-forest-deep text-on-forest" : "border-t border-line bg-paper-deep/60"}>
      <div className="container-site section-tight grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h2 className="text-h2 max-w-[20ch]">{title}</h2>
          {children && (
            <div className={`mt-5 max-w-[56ch] text-lede ${forest ? "text-on-forest-soft" : "text-ink-soft"}`}>
              {children}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-4 md:col-span-5 md:justify-end">
          <ButtonLink href={primary.href} variant={forest ? "light" : "primary"}>
            {primary.label}
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant={forest ? "ghost-light" : "secondary"}>
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}

/** Numbered list with a short label for each item. */
export function NumberedList({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="border-t border-line">
      {items.map((item, i) => (
        <li key={item.title} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[4rem_1fr] sm:gap-6 md:py-8">
          <span aria-hidden="true" className="font-display text-[2rem] leading-none text-ochre">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-sans text-[1.125rem] font-semibold">{item.title}</h3>
            <div className="mt-2 max-w-[64ch] text-ink-soft">{item.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}
