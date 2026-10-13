import Link from "next/link";
import type { ReactNode } from "react";

const isExternal = (href: string) => /^(https?:)?\/\//.test(href);
const isSpecial = (href: string) => /^(mailto|tel):/.test(href);

type AnyLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-current"?: "page" | undefined;
  onClick?: () => void;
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

type Variant = "solid" | "outline" | "light" | "outline-light";

/** Rectangular button link. One solid button per block; pair it with an outline or a text link. */
export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <AnyLink href={href} className={`btn btn-${variant} ${className}`}>
      {children}
    </AnyLink>
  );
}

/** Understated text call to action, ruled underneath. */
export function CtaLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <AnyLink href={href} className={`link-cta ${className}`}>
      <span>{children}</span>
    </AnyLink>
  );
}
