import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";

const isExternal = (href: string) => /^(https?:)?\/\//.test(href);
const isSpecial = (href: string) => /^(mailto|tel):/.test(href);

type AnyLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-current"?: "page" | undefined;
};

/** Internal links use next/link; external links open in a new tab with safe rel. */
export function AnyLink({ href, children, ...rest }: AnyLinkProps) {
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (isSpecial(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

type Variant = "primary" | "secondary" | "light" | "ghost-light";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-on-forest hover:bg-forest-deep",
  secondary: "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-on-forest text-forest-deep hover:bg-paper-raised",
  "ghost-light": "border border-line-forest text-on-forest hover:border-on-forest",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  icon = "arrow",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: "arrow" | "none";
}) {
  const external = isExternal(href);
  return (
    <AnyLink
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-[2px] px-6 py-3 text-[0.9375rem] font-semibold tracking-[0.01em] transition-colors duration-200 ease-out-soft ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon === "arrow" &&
        (external ? (
          <ArrowUpRight className="transition-transform duration-200 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        ) : (
          <ArrowRight className="transition-transform duration-200 ease-out-soft group-hover:translate-x-1" />
        ))}
    </AnyLink>
  );
}

/** Understated text call-to-action with an arrow. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const external = isExternal(href);
  return (
    <AnyLink href={href} className={`link-arrow ${className}`}>
      <span>{children}</span>
      {external ? <ArrowUpRight /> : <ArrowRight />}
    </AnyLink>
  );
}
