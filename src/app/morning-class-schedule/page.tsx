import type { Metadata } from "next";
import { Gallery } from "@/components/media/Gallery";
import { Reveal } from "@/components/motion/Motion";
import { AnyLink, Button, CtaLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { Jump, PageIntro, SectionTitle } from "@/components/ui/sections";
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
      <PageIntro
        eyebrow="Schedule & tuition"
        title="Morning Class Schedule"
        lede="As of April 1, 2025, we have relocated to our new shala at Gayatri in Ubud. Iain and Allen are both currently teaching and we are open for daily Mysore style practice."
        image={{ src: "2020/03/iain-b.jpg", alt: "Iain Grysak standing in a doorway at the shala", position: "50% 30%" }}
      />
      <Jump
        items={[
          { id: "schedule", label: "Teaching schedule" },
          { id: "first-practice", label: "Your first practice" },
          { id: "moon-days", label: "Moon days" },
          { id: "tuition", label: "Tuition" },
          { id: "location", label: "Location" },
        ]}
      />

      <section id="schedule" aria-labelledby="schedule-title" className="wrap block-y">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <SectionTitle id="schedule-title" eyebrow="Every week" title="Current teaching schedule" className="lg:col-span-4" />
          <Reveal className="lg:col-span-8">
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
                  <tr key={row.days} className="hairline border-t last:border-b">
                    <th scope="row" className="w-[38%] py-7 pr-6 align-top text-copy font-medium">
                      {row.days}
                    </th>
                    <td className={`py-7 align-top text-[1.1875rem] leading-snug font-medium ${row.detail === "Rest" ? "muted font-normal" : ""}`}>
                      {row.detail}
                      {"note" in row && (
                        <a href="#first-practice" className="mt-2 flex min-h-11 items-center font-sans text-fine text-sindoor">
                          <span className="link-line">First time? Email Iain 12–48 hours ahead</span>
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {nextMoon && (
              <p className="muted mt-6">
                Next moon day rest: <strong className="font-medium text-ink">{nextMoon.label}</strong> ({nextMoon.kind.toLowerCase()}).
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <section id="first-practice" aria-labelledby="first-title" className="tone-night">
        <div className="wrap block-y grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-6">Before you arrive</p>
            <h2 id="first-title" className="text-t2">
              Arranging your first practice
            </h2>
            <p className="muted mt-6 max-w-[46ch]">
              Please email Iain at {site.email} 12 to 48 hours before you arrive for your first practice. He will reply and
              let you know what time to arrive on your first day.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <p className="text-fine font-medium">When you write, please include</p>
            <ol className="hairline mt-4 border-t">
              {firstPracticeChecklist.map((item, i) => (
                <li key={item} className="hairline flex gap-5 border-b py-4 font-display text-[1.375rem] leading-snug">
                  <span aria-hidden="true" className="w-5 shrink-0 text-sindoor-light">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <p className="muted mt-8">
              Those who do not already have an established, daily Mysore style Ashtanga practice must commit to a minimum
              of one week of daily practice.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={firstEmail} className="btn btn-light max-sm:w-full">
                Write to Iain
              </a>
              <Button href="/contact" variant="outline-light" className="max-sm:w-full">
                Use the contact form
              </Button>
            </div>
            <p className="muted mt-4 text-fine">“Write to Iain” opens your email app with these three questions already filled in.</p>
          </Reveal>
        </div>
      </section>

      <section id="moon-days" aria-labelledby="moon-title" className="wrap block-y">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <SectionTitle
            id="moon-title"
            eyebrow="Rest days"
            title="Moon days"
            intro={<p>Full and new moon days are rest days: there is no class.</p>}
            className="lg:col-span-4"
          />
          <Reveal className="lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Full and new moon rest days, July 2026 to February 2027</caption>
              <thead>
                <tr className="muted text-fine">
                  <th scope="col" className="pb-4 font-normal">
                    Month
                  </th>
                  <th scope="col" className="pb-4 font-normal">
                    Full moon
                  </th>
                  <th scope="col" className="pb-4 font-normal">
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
                      <td className={`py-4 pr-3 align-top ${past ? "muted" : ""}`}>
                        <span className={past ? "line-through decoration-1" : next ? "font-medium text-sindoor" : ""}>{label}</span>
                        {past && <span className="sr-only"> (past)</span>}
                        {next && <span className="mt-1 block text-fine font-medium text-sindoor">Next rest day</span>}
                      </td>
                    );
                  };
                  const monthPast = m.full < today && m.newMoon < today;
                  return (
                    <tr key={m.month} className="hairline border-t text-[0.9375rem] last:border-b sm:text-copy">
                      <th scope="row" className={`py-4 pr-3 align-top font-medium ${monthPast ? "muted" : ""}`}>
                        {m.month}
                      </th>
                      {cell(m.full, m.fullLabel)}
                      {cell(m.newMoon, m.newLabel)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section id="tuition" aria-labelledby="tuition-title" className="hairline border-t">
        <div className="wrap block-y">
          <SectionTitle id="tuition-title" eyebrow="Indonesian rupiah" title="Tuition" align="center" />
          {/* Cells share 1px rules drawn by the grid gap, so the price grid has no loose edges. */}
          <Reveal stagger className="mt-16 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {tuition.map((t) => (
              <div key={t.period} className="flex flex-col justify-between gap-10 bg-canvas p-8 lg:min-h-[15rem]">
                <p className="font-medium">
                  {t.period}
                  {"footnote" in t && <span aria-hidden="true">*</span>}
                </p>
                <p>
                  <span className="block text-[1.75rem] leading-tight font-medium whitespace-nowrap tabular-nums">{t.fee}</span>
                  <span className="muted mt-1 block text-fine">{"unit" in t ? t.unit : " "}</span>
                </p>
              </div>
            ))}
          </Reveal>
          <ul className="muted mx-auto mt-12 grid max-w-[60rem] gap-x-10 gap-y-3 md:grid-cols-2">
            {tuitionNotes.map((note, i) => (
              <li key={note} className="flex gap-3">
                <span aria-hidden="true" className="w-3 shrink-0 text-sindoor">
                  {i === 0 ? "*" : "–"}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="location" aria-labelledby="location-title" className="split split-left hairline border-t">
        <div className="split-media flex items-center justify-center bg-canvas p-[var(--edge)] max-lg:aspect-auto">
          <AnyLink href={site.venue.mapsUrl} className="block w-full max-w-[23rem] transition-opacity duration-300 hover:opacity-85">
            <Photo
              src="2025/03/Gayatri-map-cropped.jpg"
              alt="Hand-drawn map: Gayatri sits on Jl. Monkey Forest, south of Ubud Market and Ubud Palace"
              sizes="368px"
            />
          </AnyLink>
        </div>
        <Reveal className="split-text">
          <div className="max-w-[34rem]">
            <SectionTitle id="location-title" eyebrow="Ubud, Bali" title="Location" />
            <address className="mt-8 font-display text-t3 not-italic">
              Classes take place at {site.venue.name}, {site.venue.street}, {site.venue.locality}.
            </address>
            <ul className="mt-8">
              <li>
                <CtaLink href={site.venue.mapsUrl}>Google Maps location of Gayatri</CtaLink>
              </li>
              <li>
                <CtaLink href="/morning-mysore-practice">Learn more about Mysore style</CtaLink>
              </li>
              <li>
                <CtaLink href="/iain-grysak#teachingstyle">Learn more about how Iain teaches</CtaLink>
              </li>
              <li>
                <CtaLink href="/resources#ubud">Arriving in Ubud: visas, transport, housing</CtaLink>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <Gallery images={shalaPhotos} label="Photographs of the shala" columns={3} ratio="3 / 4" />
    </>
  );
}
