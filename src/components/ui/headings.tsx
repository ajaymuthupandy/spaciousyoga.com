import type { ReactNode } from "react";

/** Section heading block: optional kicker, an h2, and an optional intro. */
export function SectionHeading({
  kicker,
  title,
  intro,
  id,
  as: Tag = "h2",
  className = "",
  tone = "default",
}: {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h2" | "h3";
  className?: string;
  tone?: "default" | "forest";
}) {
  const soft = tone === "forest" ? "text-on-forest-soft" : "text-ink-soft";
  const kickerColor = tone === "forest" ? "text-ochre-bright" : "text-ochre";
  return (
    <div className={className}>
      {kicker && <p className={`label mb-5 ${kickerColor}`}>{kicker}</p>}
      <Tag id={id} className="text-h2 max-w-[22ch]">
        {title}
      </Tag>
      {intro && <div className={`mt-6 max-w-[60ch] text-lede ${soft}`}>{intro}</div>}
    </div>
  );
}

/** Interior page header. The h1 is always the page's real title. */
export function PageHeader({
  kicker,
  title,
  lede,
  children,
  className = "",
}: {
  kicker?: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={`container-site pt-14 pb-12 sm:pt-20 md:pb-16 lg:pt-28 ${className}`}>
      {kicker && <p className="label mb-6 text-ochre">{kicker}</p>}
      <h1 className="text-h1 max-w-[18ch]">{title}</h1>
      {lede && <div className="mt-7 max-w-[58ch] text-lede text-ink-soft">{lede}</div>}
      {children}
    </header>
  );
}
