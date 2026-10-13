import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Motion";
import { Button, CtaLink } from "@/components/ui/links";
import { PageIntro, SectionTitle } from "@/components/ui/sections";
import { upcomingOptions, type Course } from "@/content/courses";
import { mailto, site } from "@/lib/site";

/** Course opening: the shared night-band intro, with the dates and the way to register. */
export function CourseIntro({
  course,
  today,
  image,
}: {
  course: Course;
  today: string;
  image: { src: string; alt: string; position?: string };
}) {
  const upcoming = upcomingOptions(course, today);
  return (
    <PageIntro title={course.title} lede={<p>{course.subtitle}</p>} image={image}>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button href={mailto(site.email, `${course.title}: registration`)} variant="light" className="max-sm:w-full">
          Email Iain to register
        </Button>
        <span className="muted text-fine break-all">{site.email}</span>
      </div>

      <dl className="hairline mt-10 border-t">
        <div className="hairline grid gap-1 border-b py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="muted text-fine sm:pt-0.5">Length</dt>
          <dd className="font-medium">{course.length}</dd>
        </div>
        <div className="hairline grid gap-1 border-b py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="muted text-fine sm:pt-0.5">Next course dates</dt>
          <dd>
            {upcoming.length ? (
              <ul className="space-y-1">
                {upcoming.map((o) => (
                  <li key={o.label} className="tabular-nums">
                    <span className="font-medium">{o.dates}</span> <span className="muted">({o.label.toLowerCase()})</span>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="font-medium">To be announced</span>
            )}
          </dd>
        </div>
      </dl>
    </PageIntro>
  );
}

/** The course description: heading on the left, reading column on the right, as across the site. */
export function CourseAbout({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="about-title" className="wrap block-y grid gap-y-stack lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-4">
        <SectionTitle id="about-title" title="About the course" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]" />
      </div>
      <Reveal className="rich max-w-[44rem] lg:col-span-7 lg:col-start-6 [&>p:first-child]:font-display [&>p:first-child]:text-t3 [&>p:first-child]:leading-snug">
        {children}
      </Reveal>
    </section>
  );
}

export function SessionPair({ sessions }: { sessions: { title: string; meta: string; body: ReactNode }[] }) {
  return (
    <section aria-labelledby="sessions-title" className="tone-night">
      <div className="wrap block-y">
        <SectionTitle id="sessions-title" title="How the days run" />
        <div className="mt-stack grid gap-14 md:grid-cols-2 md:gap-8">
          {sessions.map((s) => (
            <Reveal as="article" key={s.title} className="hairline border-t pt-8 md:pr-8">
              <h3 className="text-t3">{s.title}</h3>
              <p className="mt-3 text-fine text-sindoor-light">{s.meta}</p>
              <div className="muted copy mt-6">{s.body}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WeeklyTimetable({
  groups,
  footnote,
}: {
  groups: { title: string; rows: { days: string; time: string }[] }[];
  footnote?: ReactNode;
}) {
  return (
    <div>
      <div className="grid gap-12 sm:grid-cols-2 sm:gap-8">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="font-sans text-copy font-medium">{g.title}</h3>
            <dl className="hairline mt-4 border-t">
              {g.rows.map((r) => (
                <div key={r.days + r.time} className="hairline border-b py-5">
                  <dt className="muted text-fine">{r.days}</dt>
                  <dd className="mt-1 text-[1.125rem] leading-snug font-medium tabular-nums">{r.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      {footnote && <div className="muted mt-6 text-fine">{footnote}</div>}
    </div>
  );
}

export function FeeTable({ caption, rows }: { caption: string; rows: { label: string; fee: string; emphasis?: boolean }[] }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="pb-4 text-left font-sans text-copy font-medium">{caption}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="hairline border-t last:border-b">
            <th scope="row" className="muted py-5 pr-4 align-baseline font-normal">
              {r.label}
            </th>
            <td className={`py-5 text-right align-baseline text-[1.125rem] whitespace-nowrap tabular-nums ${r.emphasis ? "font-semibold text-sindoor" : "font-medium"}`}>
              {r.fee}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RegisterLinks({ course }: { course: Course }) {
  return (
    <div className="flex flex-wrap gap-x-10">
      <CtaLink href={mailto(site.email, `${course.title}: registration`)}>Email Iain to register</CtaLink>
      <CtaLink href="/contact">Contact Iain with any questions</CtaLink>
    </div>
  );
}
