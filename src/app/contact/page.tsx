import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/headings";
import { MailIcon } from "@/components/ui/icons";
import { ArrowLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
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
      <PageHeader
        kicker="Contact"
        title="Contact Iain Grysak"
        lede="For your first practice, course registration or any questions. If you’re arriving for Mysore practice, please write 12 to 48 hours beforehand."
      />

      <div className="container-site grid gap-16 pb-24 lg:grid-cols-12">
        <section aria-labelledby="form-title" className="lg:col-span-7">
          <h2 id="form-title" className="text-h3 mb-8">
            Send a message
          </h2>
          <ContactForm />
        </section>

        <aside className="space-y-12 lg:col-span-4 lg:col-start-9">
          <section aria-labelledby="email-title">
            <h2 id="email-title" className="label text-ochre">
              Email
            </h2>
            <a href={`mailto:${site.email}`} className="mt-3 inline-flex min-h-11 items-center gap-3 font-display text-[1.375rem] break-all underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              <MailIcon className="shrink-0" />
              {site.email}
            </a>
          </section>

          <section aria-labelledby="shala-title">
            <h2 id="shala-title" className="label text-ochre">
              Spacious Yoga in Ubud, Bali
            </h2>
            <address className="mt-3 font-display text-[1.375rem] leading-snug not-italic">
              {site.venue.name}
              <br />
              {site.venue.street}
              <br />
              {site.venue.locality}, {site.venue.country}
            </address>
            <div className="mt-4 flex flex-col items-start">
              <ArrowLink href={site.venue.mapsUrl}>Get directions by Google Maps</ArrowLink>
              <ArrowLink href={site.venue.website}>Gayatri website</ArrowLink>
            </div>
          </section>

          <Photo
            src="2020/03/iain-b.jpg"
            alt="Iain Grysak standing in a doorway at the shala"
            ratio="3 / 4"
            position="50% 30%"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="max-w-sm"
          />
        </aside>
      </div>
    </>
  );
}
