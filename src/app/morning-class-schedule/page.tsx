import type { Metadata } from "next";
import { Gallery } from "@/components/media/Gallery";
import { Reveal } from "@/components/motion/Reveal";
import { InPageNav } from "@/components/ui/blocks";
import { PageHeader, SectionHeading } from "@/components/ui/headings";
import { MailIcon } from "@/components/ui/icons";
import { AnyLink, ArrowLink, ButtonLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import {
  firstPracticeChecklist,
  firstPracticeEmailBody,
  moonDays,
  tuition,
  tuitionNotes,
  weeklySchedule,
} from "@/content/schedule";
import { wpImage } from "@/lib/images";
import { mailto, site } from "@/lib/site";
import { getBaliToday } from "@/lib/today";

export const metadata: Metadata = {
  title: "Morning Class Schedule & Tuition",
  description:
    "Daily Mysore style Ashtanga at Gayatri, Ubud: Sunday to Thursday from 6:30 am, led primary on Friday. Moon days, tuition in rupiah, and how to arrange your first practice.",
  alternates: { canonical: "/morning-class-schedule" },
};

const shalaPhotos = [
  { path: "2020/03/shala-1.jpg", alt: "Rows of students practising in the shala in the morning light" },
  { path: "2020/03/shala-Tania-catching.jpg", alt: "A student catching her ankles in a backbend with a teacher’s support" },
  { path: "2020/03/shala-2.jpg", alt: "Students in seated postures during Mysore practice" },
].map((p) => ({ ...wpImage(p.path), alt: p.alt }));

export default async function MorningClassSchedulePage() {
  const { iso: today } = await getBaliToday();
  const upcomingMoons = moonDays
    .flatMap((m) => [
      { date: m.full, label: `${m.fullLabel} ${m.month.split(" ")[0]}`, kind: "Full moon" },
      { date: m.newMoon, label: `${m.newLabel} ${m.month.split(" ")[0]}`, kind: "New moon" },
    ])
    .filter((d) => d.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const nextMoon = upcomingMoons[0];
  const firstEmail = mailto(site.email, "First Mysore practice at Gayatri", firstPracticeEmailBody);

  return (
    <>
      <PageHeader
        kicker="Schedule & tuition"
        title="Morning Class Schedule"
        lede="As of April 1, 2025, we have relocated to our new shala at Gayatri in Ubud. Iain and Allen are both currently teaching and we are open for daily Mysore style practice."
      />
      <InPageNav
        items={[
          { id: "schedule", label: "Teaching schedule" },
          { id: "first-practice", label: "Your first practice" },
          { id: "moon-days", label: "Moon days" },
          { id: "tuition", label: "Tuition" },
          { id: "location", label: "Location" },
        ]}
      />

      <section id="schedule" aria-labelledby="schedule-title" className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="schedule-title" kicker="Every week" title="Current teaching schedule" />
          </div>
          <div className="lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Weekly teaching schedule</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Days</th>
                  <th scope="col">Class</th>
                </tr>
              </thead>
              <tbody>
                {weeklySchedule.map((row) => (
                  <tr key={row.days} className="border-t border-line last:border-b">
                    <th scope="row" className="w-[40%] py-6 pr-4 align-top font-sans text-[1rem] font-semibold sm:text-[1.0625rem]">
                      {row.days}
                    </th>
                    <td
                      className={`py-6 align-top font-display text-[1.375rem] leading-snug sm:text-[1.75rem] ${
                        row.detail === "Rest" ? "text-ink-soft italic" : ""
                      }`}
                    >
                      {row.detail}
                      {"note" in row && (
                        <a href="#first-practice" className="mt-2 block font-sans text-small text-ochre underline underline-offset-4">
                          First time? Email Iain 12–48 hours ahead
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {nextMoon && (
              <p className="mt-6 text-ink-soft">
                Next moon day rest: <strong className="font-semibold text-ink">{nextMoon.label}</strong> ({nextMoon.kind.toLowerCase()}).
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="first-practice" aria-labelledby="first-title" className="on-forest bg-forest text-on-forest">
        <div className="container-site section grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              id="first-title"
              tone="forest"
              kicker="Before you arrive"
              title="Arranging your first practice"
              intro={
                <p>
                  Please email Iain at {site.email} 12 to 48 hours before you arrive for your first practice. He will
                  reply and let you know what time to arrive on your first day.
                </p>
              }
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-ochre-bright">When you write, please include</p>
            <ol className="mt-6 space-y-4">
              {firstPracticeChecklist.map((item, i) => (
                <li key={item} className="flex gap-5 border-b border-line-forest pb-4 font-display text-[1.375rem] leading-snug">
                  <span aria-hidden="true" className="text-ochre-bright">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <p className="mt-8 text-on-forest-soft">
              Those who do not already have an established, daily Mysore style Ashtanga practice must commit to a minimum
              of one week of daily practice.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={firstEmail}
                className="inline-flex min-h-12 items-center gap-3 bg-on-forest px-6 font-semibold text-forest-deep transition-colors hover:bg-paper-raised"
              >
                <MailIcon />
                Write to Iain
              </a>
              <ButtonLink href="/contact" variant="ghost-light">
                Use the contact form
              </ButtonLink>
            </div>
            <p className="mt-4 text-small text-on-forest-soft">
              “Write to Iain” opens your email app with these three questions already filled in.
            </p>
          </div>
        </div>
      </section>

      <section id="moon-days" aria-labelledby="moon-title" className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="moon-title"
              kicker="Rest days"
              title="Moon days"
              intro={<p>Full and new moon days are rest days: there is no class.</p>}
            />
          </div>
          <div className="lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Full and new moon rest days, July 2026 to February 2027</caption>
              <thead>
                <tr className="label text-ink-soft">
                  <th scope="col" className="pb-3 font-semibold">
                    Month
                  </th>
                  <th scope="col" className="pb-3 font-semibold">
                    Full moon
                  </th>
                  <th scope="col" className="pb-3 font-semibold">
                    New moon
                  </th>
                </tr>
              </thead>
              <tbody>
                {moonDays.map((m) => {
                  const cell = (iso: string, label: string) => {
                    const past = iso < today;
                    const next = nextMoon?.date === iso;
                    return (
                      <td className={`py-4 pr-2 align-top ${past ? "text-ink-soft" : ""}`}>
                        <span className={past ? "line-through decoration-1" : next ? "font-semibold" : ""}>{label}</span>
                        {past && <span className="sr-only"> (past)</span>}
                        {next && (
                          <span className="mt-1 block text-[0.75rem] font-semibold tracking-wide text-ochre uppercase">
                            Next rest day
                          </span>
                        )}
                      </td>
                    );
                  };
                  const monthPast = m.full < today && m.newMoon < today;
                  return (
                    <tr key={m.month} className="border-t border-line text-[0.9375rem] sm:text-[1.0625rem]">
                      <th scope="row" className={`py-4 pr-3 align-top font-semibold ${monthPast ? "text-ink-soft" : ""}`}>
                        {m.month}
                      </th>
                      {cell(m.full, m.fullLabel)}
                      {cell(m.newMoon, m.newLabel)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="tuition" aria-labelledby="tuition-title" className="section bg-paper-deep/60">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="tuition-title" kicker="Indonesian rupiah" title="Tuition" />
          </div>
          <div className="lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Mysore class tuition in Indonesian rupiah</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Fee</th>
                </tr>
              </thead>
              <tbody>
                {tuition.map((t) => (
                  <tr key={t.period} className="border-t border-line-strong last:border-b">
                    <th scope="row" className="py-5 pr-4 align-baseline font-sans text-[1rem] font-semibold sm:text-[1.0625rem]">
                      {t.period}
                      {"footnote" in t && <span aria-hidden="true">*</span>}
                    </th>
                    <td className="py-5 text-right align-baseline font-display text-[1.375rem] whitespace-nowrap sm:text-[1.875rem]">
                      {t.fee}
                      {"unit" in t && <span className="ml-2 font-sans text-small text-ink-soft">{t.unit}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="mt-8 space-y-3 text-ink-soft">
              {tuitionNotes.map((note, i) => (
                <li key={note} className="flex gap-3">
                  <span aria-hidden="true" className="text-ochre">
                    {i === 0 ? "*" : "–"}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="location" aria-labelledby="location-title" className="section">
        <div className="container-site grid gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6 lg:col-span-5">
            <SectionHeading id="location-title" kicker="Ubud, Bali" title="Location" />
            <address className="mt-8 font-display text-[1.5rem] leading-snug not-italic">
              Classes take place at {site.venue.name},
              <br />
              {site.venue.street},
              <br />
              {site.venue.locality}.
            </address>
            <div className="mt-8 flex flex-col items-start gap-1">
              <ArrowLink href={site.venue.mapsUrl}>Google Maps location of Gayatri</ArrowLink>
              <ArrowLink href="/morning-mysore-practice">Learn more about Mysore style</ArrowLink>
              <ArrowLink href="/iain-grysak#teachingstyle">Learn more about how Iain teaches</ArrowLink>
              <ArrowLink href="/resources#ubud">Arriving in Ubud: visas, transport, housing</ArrowLink>
            </div>
          </div>
          <Reveal className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
            <AnyLink href={site.venue.mapsUrl} className="block border border-line bg-white p-3 transition-colors hover:border-ink">
              <Photo
                src="2025/03/Gayatri-map-cropped.jpg"
                alt="Hand-drawn map: Gayatri sits on Jl. Monkey Forest, south of Ubud Market and Ubud Palace"
                sizes="(min-width: 768px) 30vw, 90vw"
              />
            </AnyLink>
            <p className="mt-3 text-small text-ink-soft">Map: Gayatri is on Jl. Monkey Forest, south of Ubud Market.</p>
          </Reveal>
        </div>
        <div className="container-site mt-20">
          <Gallery images={shalaPhotos} label="Photographs of the shala" layout="row" columns={3} />
        </div>
      </section>
    </>
  );
}
