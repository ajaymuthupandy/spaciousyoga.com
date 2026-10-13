import Image from "next/image";
import Link from "next/link";
import { AnyLink } from "@/components/ui/links";
import { footerNav, legalNav, site } from "@/lib/site";
import { getBaliToday } from "@/lib/today";

export async function SiteFooter() {
  const { year } = await getBaliToday();

  return (
    <footer className="tone-night">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-5">
          {/* The brand row shares the headings' height, so both columns start on one line. */}
          <Link href="/" className="inline-flex h-8 items-center gap-3" aria-label={`${site.name}, home`}>
            <Image src="/brand/lotus.png" alt="" width={188} height={134} className="h-8 w-auto brightness-0 invert" />
            <span className="text-[1.5rem] leading-none font-medium">{site.name}</span>
          </Link>
          <p className="muted mt-4 max-w-[30ch]">Daily Mysore style Ashtanga practice at {site.venue.name}, Ubud, Bali.</p>
          <address className="muted mt-6 text-[1rem] leading-relaxed not-italic">
            {site.venue.street}
            <br />
            {site.venue.locality}, {site.venue.country}
          </address>
          <div className="mt-5 flex flex-col items-start gap-1 text-[1rem]">
            <AnyLink href={site.venue.mapsUrl} className="inline-flex min-h-10 items-center">
              <span className="link-line">Directions on Google Maps</span>
            </AnyLink>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center break-all">
              <span className="link-line">{site.email}</span>
            </a>
          </div>
        </div>

        {/* Columns spread to the right page edge, matching the legal row below. */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-10 sm:flex sm:justify-between sm:gap-8 lg:col-span-7"
        >
          {footerNav.map((group) => (
            <div key={group.label}>
              <h2 className="flex h-8 items-center font-sans text-[0.875rem] font-medium tracking-[0.12em] text-sindoor-light uppercase">{group.label}</h2>
              <ul className="mt-4 space-y-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-10 items-center text-[1rem] leading-snug text-on-night-muted transition-colors duration-300 hover:text-on-night"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="hairline border-t">
        <div className="wrap flex flex-col gap-4 py-6 text-fine md:flex-row md:items-center md:justify-between">
          <p className="muted">
            © 2013–{year} {site.name}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="muted inline-flex min-h-10 items-center transition-colors hover:text-on-night">
                  {l.label}
                </Link>
              </li>
            ))}
            {site.social.map((s) => (
              <li key={s.href}>
                <AnyLink href={s.href} className="muted inline-flex min-h-10 items-center transition-colors hover:text-on-night">
                  {s.label}
                </AnyLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
