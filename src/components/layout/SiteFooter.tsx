import Image from "next/image";
import Link from "next/link";
import { AnyLink } from "@/components/ui/links";
import { footerNav, legalNav, site } from "@/lib/site";
import { getBaliToday } from "@/lib/today";

export async function SiteFooter() {
  const { year } = await getBaliToday();

  return (
    <footer className="on-forest bg-forest-deep text-on-forest">
      <div className="container-site pt-20 pb-10 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/brand/lotus.png" alt="" width={188} height={134} className="h-12 w-auto opacity-95" />
            <p className="mt-6 font-display text-[1.75rem] leading-tight">{site.name}</p>
            <p className="mt-3 max-w-[32ch] text-on-forest-soft">{site.tagline}</p>

            <address className="mt-8 text-small not-italic leading-relaxed text-on-forest-soft">
              <span className="block text-on-forest">{site.venue.name}</span>
              {site.venue.street}
              <br />
              {site.venue.locality}, {site.venue.country}
              <br />
              <AnyLink href={site.venue.mapsUrl} className="mt-2 inline-block text-on-forest underline decoration-line-forest underline-offset-4 hover:decoration-on-forest">
                Directions on Google Maps
              </AnyLink>
            </address>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            {footerNav.map((group) => (
              <div key={group.label}>
                <h2 className="label text-ochre-bright">{group.label}</h2>
                <ul className="mt-5 space-y-1">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-block py-1.5 text-on-forest-soft transition-colors duration-200 hover:text-on-forest"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-3">
              <h2 className="label text-ochre-bright">Write or follow</h2>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
                <li>
                  <a href={`mailto:${site.email}`} className="inline-block py-1.5 text-on-forest underline decoration-line-forest underline-offset-4 hover:decoration-on-forest">
                    {site.email}
                  </a>
                </li>
                {site.social.map((s) => (
                  <li key={s.href}>
                    <AnyLink href={s.href} className="inline-block py-1.5 text-on-forest-soft transition-colors hover:text-on-forest">
                      {s.label}
                    </AnyLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line-forest pt-6 text-small text-on-forest-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2013–{year} {site.name}
          </p>
          <ul className="flex gap-6">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 hover:text-on-forest">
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
