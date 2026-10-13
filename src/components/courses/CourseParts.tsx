import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Motion";
import { CtaLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { SectionTitle } from "@/components/ui/sections";
import { upcomingOptions, type Course } from "@/content/courses";
import { mailto, site } from "@/lib/site";

/** Course opening: full-bleed photograph, title, and the dates with the way to register. */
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
    <header className="split split-right split-intro">
      <div className="split-media">
        <Photo src={image.src} alt={image.alt} ratio="fill" position={image.position} motion="none" preload sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
      <div className="split-text">
        <h1 className="rise text-t2 max-w-[16ch]" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
          {course.title}
        </h1>
        <p className="rise muted mt-5 max-w-[42ch] text-intro" style={{ "--rise-delay": "180ms" } as React.CSSProperties}>
          {course.subtitle}
        </p>
        <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--rise-delay": "240ms" } as React.CSSProperties}>
          <a href={mailto(site.email, `${course.title}: registration`)} className="btn btn-solid max-sm:w-full">
            Email Iain to register
          </a>
          <span className="muted text-fine break-all">{site.email}</span>
        </div>

        <dl className="rise hairline mt-10 border-t" style={{ "--rise-delay": "300ms" } as React.CSSProperties}>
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
      </div>
    </header>
  );
}

/** The course description, set as a single centred reading column. */
export function CourseAbout({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="about-title" className="wrap block-y">
      <Reveal className="mx-auto max-w-[44rem]">
        <h2 id="about-title" className="text-t2 text-center">
          About the course
        </h2>
        <div className="rich mt-12 [&>p:first-child]:font-display [&>p:first-child]:text-t3 [&>p:first-child]:leading-snug">{children}</div>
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
