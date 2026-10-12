import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/headings";
import { MailIcon } from "@/components/ui/icons";
import { ArrowLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { upcomingOptions, type Course } from "@/content/courses";
import { mailto, site } from "@/lib/site";

export function CourseHero({
  course,
  today,
  image,
  children,
}: {
  course: Course;
  today: string;
  image: { src: string; alt: string; position?: string };
  children: ReactNode;
}) {
  const upcoming = upcomingOptions(course, today);
  return (
    <header className="container-site grid gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-12 lg:pt-24">
      <div className="lg:col-span-7">
        <p className="label mb-6 text-ochre">Special course · {course.length}</p>
        <h1 className="text-h1 max-w-[16ch] text-forest">{course.title}</h1>
        <p className="mt-5 font-display text-[1.375rem] leading-snug italic text-ink-soft">{course.subtitle}</p>
        <div className="prose-essay mt-10 max-w-[62ch]">{children}</div>
      </div>
      <aside aria-label="Course dates and registration" className="lg:col-span-4 lg:col-start-9">
        <Photo
          src={image.src}
          alt={image.alt}
          ratio="4 / 5"
          position={image.position}
          sizes="(min-width: 1024px) 30vw, 100vw"
          preload
          className="hidden lg:block"
        />
        <div className="border border-line-strong bg-paper-raised p-6 lg:-mt-16 lg:ml-8 lg:relative">
          <p className="label text-ink-soft">Next session and course dates</p>
          {upcoming.length ? (
            <ul className="mt-3 space-y-2">
              {upcoming.map((o) => (
                <li key={o.label}>
                  <span className="block font-display text-[1.375rem] leading-tight">{o.dates}</span>
                  <span className="text-small text-ink-soft">{o.label}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 font-display text-[1.375rem]">To be announced</p>
          )}
          <a
            href={mailto(site.email, `${course.title}: registration`)}
            className="mt-6 flex min-h-12 items-center justify-center gap-3 bg-forest px-5 font-semibold text-on-forest transition-colors hover:bg-forest-deep"
          >
            <MailIcon />
            Email Iain to register
          </a>
          <p className="mt-3 text-small text-ink-soft">
            Registration is by email: <span className="break-all">{site.email}</span>
          </p>
        </div>
      </aside>
    </header>
  );
}

export function SessionPair({ sessions }: { sessions: { title: string; meta: string; body: ReactNode }[] }) {
  return (
    <section aria-labelledby="sessions-title" className="section bg-paper-deep/60">
      <div className="container-site">
        <SectionHeading id="sessions-title" kicker="How the days run" title="Sessions" />
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          {sessions.map((s) => (
            <article key={s.title} className="border-t-2 border-forest pt-6">
              <h3 className="text-h3">{s.title}</h3>
              <p className="label mt-3 text-ochre">{s.meta}</p>
              <div className="mt-5 space-y-4 text-ink-soft">{s.body}</div>
            </article>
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
      <div className="grid gap-10 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="font-sans text-[1.0625rem] font-semibold">{g.title}</h3>
            <dl className="mt-4 border-t border-line">
              {g.rows.map((r) => (
                <div key={r.days + r.time} className="border-b border-line py-4">
                  <dt className="text-small text-ink-soft">{r.days}</dt>
                  <dd className="mt-1 font-display text-[1.25rem] leading-snug">{r.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      {footnote && <div className="mt-6 text-small text-ink-soft">{footnote}</div>}
    </div>
  );
}

export function FeeTable({ caption, rows }: { caption: string; rows: { label: string; fee: string; emphasis?: boolean }[] }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="pb-3 text-left font-sans text-[1.0625rem] font-semibold">{caption}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-t border-line last:border-b">
            <th scope="row" className="py-4 pr-4 align-baseline font-normal text-ink-soft">
              {r.label}
            </th>
            <td className={`py-4 text-right align-baseline font-display whitespace-nowrap ${r.emphasis ? "text-[1.5rem] text-forest" : "text-[1.25rem]"}`}>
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
    <div className="flex flex-wrap gap-x-8">
      <ArrowLink href={mailto(site.email, `${course.title}: registration`)}>Email Iain to register</ArrowLink>
      <ArrowLink href="/contact">Contact Iain with any questions</ArrowLink>
    </div>
  );
}
