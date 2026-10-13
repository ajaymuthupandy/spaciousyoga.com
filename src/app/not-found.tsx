import type { Metadata } from "next";
import Link from "next/link";
import { Button, CtaLink } from "@/components/ui/links";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap block-y text-center">
      <p className="eyebrow justify-center">Page not found</p>
      <h1 className="text-t1 mx-auto mt-8 max-w-[16ch]">This page has moved or no longer exists</h1>
      <p className="muted mx-auto mt-8 max-w-[52ch] text-intro">
        The site was rebuilt in 2026 and a few old addresses changed. These are the pages most people are looking for:
      </p>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        <Button href="/morning-class-schedule">Schedule & tuition</Button>
        <CtaLink href="/writing">Writing</CtaLink>
        <CtaLink href="/contact">Contact</CtaLink>
      </div>
      <p className="muted mt-14 text-fine">
        Or return to the{" "}
        <Link href="/" className="link-line text-ink">
          home page
        </Link>
        .
      </p>
    </section>
  );
}
