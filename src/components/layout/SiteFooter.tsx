import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AnyLink } from "@/components/ui/links";
import { footerNav, legalNav, site } from "@/lib/site";
import { getBaliToday } from "@/lib/today";

/** Line icons drawn at 24px on a 1.5 stroke, matching the lotus mark's weight. */
function Icon({ children, className = "h-6 w-6" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

const socialIcons: Record<string, ReactNode> = {
  Instagram: (
    <Icon>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </Icon>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-6 w-6 shrink-0">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-6 w-6 shrink-0">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  ),
};

const socialOrder = ["Instagram", "Facebook", "YouTube"];

export async function SiteFooter() {
  const { year } = await getBaliToday();
  const social = [...site.social].sort((a, b) => socialOrder.indexOf(a.label) - socialOrder.indexOf(b.label));

  return (
    <footer className="tone-night">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:py-20 min-[90rem]:flex min-[90rem]:justify-between min-[90rem]:gap-8">
        <div className="min-[90rem]:max-w-[19rem]">
          {/* The brand row shares the headings' height, so every column starts on one line. */}
          <Link href="/" className="inline-flex h-8 items-center gap-3" aria-label={`${site.name}, home`}>
            <Image src="/brand/lotus.png" alt="" width={188} height={134} className="h-8 w-auto brightness-0 invert" />
            <span className="text-[1.5rem] leading-none font-medium">{site.name}</span>
          </Link>
          <p className="mt-4 max-w-[30ch]">Daily Mysore style Ashtanga practice at {site.venue.name}, Ubud, Bali.</p>
          <address className="mt-4 text-[1rem] leading-relaxed not-italic">
            {site.venue.street}
            <br />
            {site.venue.locality}, {site.venue.country}
          </address>
          <AnyLink href={site.venue.mapsUrl} className="mt-3 inline-flex min-h-10 items-center gap-3 text-[1rem]">
            <Icon className="h-5 w-5">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
              <circle cx="12" cy="10" r="2.3" />
            </Icon>
            <span className="link-line">Directions on Google Maps</span>
          </AnyLink>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:order-last md:col-span-2 min-[90rem]:order-none min-[90rem]:flex min-[90rem]:gap-10">
          {footerNav.map((group) => (
            <div key={group.label}>
              <h2 className="flex h-8 items-center font-sans text-[0.875rem] font-medium tracking-[0.12em] text-sindoor-light uppercase">
                {group.label}
              </h2>
              <ul className="mt-2 space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-10 items-center text-[1rem] leading-snug text-on-night min-[90rem]:whitespace-nowrap transition-colors duration-300 hover:text-sindoor-light"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="hairline min-[90rem]:shrink-0 min-[90rem]:self-start min-[90rem]:border-l min-[90rem]:pb-6 min-[90rem]:pl-10">
          <h2 className="flex h-8 items-center text-[1rem]">Follow along</h2>
          <ul className="mt-3 -ml-2 flex items-center gap-5">
            {social.map((s) => (
              <li key={s.href}>
                <AnyLink
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:text-sindoor-light"
                >
                  {socialIcons[s.label]}
                </AnyLink>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 inline-flex min-h-10 items-center gap-3 text-[1rem] transition-colors duration-300 hover:text-sindoor-light"
          >
            <Icon>
              <rect x="3" y="5" width="18" height="14" rx="1.5" />
              <path d="m3.5 6 8.5 7 8.5-7" />
            </Icon>
            <span className="whitespace-nowrap">{site.email}</span>
          </a>
        </div>
      </div>

      <div className="wrap">
        <div className="hairline flex flex-col gap-4 border-t py-6 text-fine md:flex-row md:items-center md:justify-between">
          <p>
            © 2013–{year} {site.name}
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-1">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-10 items-center transition-colors hover:text-sindoor-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
