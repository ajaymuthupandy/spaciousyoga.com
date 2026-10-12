import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, ButtonLink } from "@/components/ui/links";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-site section">
      <p className="label text-ochre">Page not found</p>
      <h1 className="mt-5 text-h1 max-w-[16ch] text-forest">This page has moved or no longer exists</h1>
      <p className="mt-6 max-w-[54ch] text-lede text-ink-soft">
        The site was rebuilt in 2026 and a few old addresses changed. These are the pages most people are looking for:
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <ButtonLink href="/morning-class-schedule">Schedule & tuition</ButtonLink>
        <ArrowLink href="/writing">Writing</ArrowLink>
        <ArrowLink href="/contact">Contact</ArrowLink>
      </div>
      <p className="mt-12 text-small text-ink-soft">
        Or return to the <Link href="/" className="underline underline-offset-4">home page</Link>.
      </p>
    </section>
  );
}
