import type { Metadata } from "next";
import { AnyLink, CtaLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { PageIntro } from "@/components/ui/sections";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Iain Grysak at Spacious Yoga, Gayatri, 41 Jl. Monkey Forest, Ubud, Bali. Email iaingrysak@gmail.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Contact Iain Grysak"
        lede="For your first practice, course registration or any questions. If you’re arriving for Mysore practice, please write 12 to 48 hours beforehand."
      />

      <div className="wrap block-y-sm grid gap-16 lg:grid-cols-12 lg:gap-8">
        <section aria-labelledby="form-title" className="max-w-[40rem] lg:col-span-7">
          <h2 id="form-title" className="text-t2 mb-10">
            Send a message
          </h2>
          <ContactForm />
        </section>

        <aside className="tone-night flex flex-col p-8 sm:p-10 lg:col-span-5 lg:col-start-8">
          <section aria-labelledby="email-title">
            <h2 id="email-title" className="muted font-sans text-fine">
              Email
            </h2>
            <a href={`mailto:${site.email}`} className="mt-2 inline-flex min-h-11 items-center font-display text-[1.5rem] leading-snug break-all">
              <span className="link-line">{site.email}</span>
            </a>
          </section>

          <section aria-labelledby="shala-title" className="hairline mt-10 border-t pt-10">
            <h2 id="shala-title" className="muted font-sans text-fine">
              Spacious Yoga in Ubud, Bali
            </h2>
            <address className="mt-3 font-display text-[1.5rem] leading-snug not-italic">
              {site.venue.name}
              <br />
              {site.venue.street}
              <br />
              {site.venue.locality}, {site.venue.country}
            </address>
            <ul className="mt-6">
              <li>
                <CtaLink href={site.venue.mapsUrl}>Get directions by Google Maps</CtaLink>
              </li>
              <li>
                <CtaLink href={site.venue.website}>Gayatri website</CtaLink>
              </li>
            </ul>
          </section>

          <AnyLink href={site.venue.mapsUrl} className="mt-10 block bg-canvas p-4 transition-opacity duration-300 hover:opacity-90 lg:mt-auto">
            <Photo
              src="2025/03/Gayatri-map-cropped.jpg"
              alt="Hand-drawn map: Gayatri sits on Jl. Monkey Forest, south of Ubud Market and Ubud Palace"
              sizes="368px"
              className="mx-auto max-w-[23rem]"
              quality={80}
            />
          </AnyLink>
        </aside>
      </div>
    </>
  );
}
