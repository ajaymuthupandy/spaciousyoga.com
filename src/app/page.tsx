import type { Metadata } from "next";
import { YouTube } from "@/components/media/YouTube";
import { Reveal } from "@/components/motion/Reveal";
import { Newsletter } from "@/components/newsletter/Newsletter";
import { SectionHeading } from "@/components/ui/headings";
import { ArrowLink, ButtonLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { PostLink } from "@/components/writing/PostLink";
import { courses, upcomingOptions } from "@/content/courses";
import { getAllPosts } from "@/lib/posts";
import { mailto, site } from "@/lib/site";
import { getBaliToday } from "@/lib/today";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Mysore style Ashtanga in Ubud, Bali, with Iain Grysak` },
  description: site.description,
  alternates: { canonical: "/" },
};

const practiceFacts = [
  { term: "Sunday – Thursday", detail: "Mysore style practice begins at 6:30 am" },
  { term: "Friday", detail: "Led Primary Series at 6:30 am" },
  { term: "Saturday, full & new moon", detail: "Rest days" },
  { term: "Where", detail: "Gayatri, 41 Jl. Monkey Forest, Gg. Beji, Ubud" },
];

export default async function HomePage() {
  const { iso: today } = await getBaliToday();
  const [lead, ...recent] = getAllPosts().slice(0, 4);
  const postCount = getAllPosts().length;

  return (
    <>
      {/* Hero: the real tagline set large, with the panorama that gave the site its name */}
      <section aria-labelledby="hero-title">
        <div className="container-site grid gap-10 pt-12 pb-12 sm:pt-16 md:pb-16 lg:grid-cols-12 lg:items-end lg:pt-24">
          <div className="lg:col-span-8">
            <p className="label mb-6 text-ochre">Mysore style Ashtanga · Ubud, Bali</p>
            <h1 id="hero-title" className="text-display max-w-[14ch] text-forest">
              Ashtanga Yoga <em className="text-ochre">in Bali</em> with Iain Grysak
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[46ch] text-lede text-ink-soft">
              Iain practices and teaches Mysore style Ashtanga in accordance with the guidance and standards of his
              teacher, Sharath Jois. He is Authorized Level 2 by the Sharath Yoga Center in Mysore, India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/morning-class-schedule">Schedule & tuition</ButtonLink>
              <ArrowLink href="/morning-mysore-practice">What is Mysore style?</ArrowLink>
            </div>
          </div>
        </div>

        <Photo
          src="2015/02/home-3.jpg"
          alt="A sea of cloud filling the valleys below a volcano at first light"
          ratio="var(--hero-ratio)"
          position="38% 55%"
          sizes="100vw"
          quality={80}
          preload
          className="[--hero-ratio:4/3] sm:[--hero-ratio:16/9] lg:[--hero-ratio:1800/760]"
        />

        <div className="container-site">
          <dl className="grid grid-cols-1 border-b border-line sm:grid-cols-2 lg:grid-cols-4">
            {practiceFacts.map((f, i) => (
              <div
                key={f.term}
                className={`border-line py-6 sm:py-8 ${i > 0 ? "border-t sm:border-t-0" : ""} ${
                  i % 2 === 1 ? "sm:border-l sm:pl-8" : ""
                } ${i === 2 ? "sm:border-t lg:border-t-0 lg:border-l lg:pl-8" : ""} ${i === 3 ? "sm:border-t lg:border-t-0" : ""} lg:pr-6`}
              >
                <dt className="label text-ochre">{f.term}</dt>
                <dd className="mt-2 font-display text-[1.3125rem] leading-snug">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Current news: the move to Gayatri */}
      <section aria-labelledby="ongoing-title" className="section">
        <div className="container-site grid gap-12 md:grid-cols-12 md:items-center">
          <Reveal variant="image" className="md:col-span-6 lg:col-span-5">
            <Photo
              src="2020/03/yogashala.jpg"
              alt="A full Mysore room: students in seated forward bends on rows of mats in a teak-framed shala"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <SectionHeading
              id="ongoing-title"
              kicker="At Gayatri in Ubud, Bali"
              title="Ongoing Mysore classes"
              intro={
                <p>
                  As of April 1, 2025, we have relocated to our new shala at Gayatri in Ubud, Bali. Iain and Allen are
                  both currently teaching. All schedule, pricing and registration details are on the schedule page.
                </p>
              }
            />
            <div className="mt-8 flex flex-wrap gap-x-8">
              <ArrowLink href="/morning-class-schedule">Schedule, tuition & first day</ArrowLink>
              <ArrowLink href={site.venue.mapsUrl}>Find Gayatri</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Mysore room, in Iain's words */}
      <section aria-labelledby="mysore-title" className="on-forest bg-forest text-on-forest">
        <div className="container-site section grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <h2 id="mysore-title" className="label text-ochre-bright">
              The Mysore room
            </h2>
            <blockquote className="mt-8">
              <p className="font-display text-[clamp(1.75rem,1.2rem+2.4vw,3.25rem)] leading-[1.15] tracking-[-0.01em]">
                “Each individual practices the Ashtanga sequence independently according to their own level and natural
                pace. The room is generally silent, except for the sound of ujjayi breathing.”
              </p>
            </blockquote>
            <p className="mt-8 max-w-[56ch] text-on-forest-soft">
              The instructor monitors the room and gives each student one-on-one guidance. New postures are taught when
              the teacher sees that the student is ready. These classes are true “all level” classes, from a complete
              beginner to very advanced.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/morning-mysore-practice" variant="light">
                How Mysore style works
              </ButtonLink>
              <ButtonLink href="/morning-mysore-practice#guidelines" variant="ghost-light">
                Practice guidelines
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal variant="image" className="mx-auto w-full max-w-md lg:col-span-4 lg:col-start-9">
            <Photo
              src="2020/03/shala-1.jpg"
              alt="Morning practice in the shala, with students at different stages of the sequence"
              ratio="3 / 4"
              sizes="(min-width: 1024px) 30vw, 90vw"
            />
          </Reveal>
        </div>
      </section>

      {/* Teachers: asymmetric pair */}
      <section aria-labelledby="teachers-title" className="section">
        <div className="container-site">
          <SectionHeading id="teachers-title" kicker="Teachers" title="Two Level 2 Authorized teachers, one room" />
          <div className="mt-14 grid gap-16 md:grid-cols-12 md:gap-10">
            <Reveal as="article" className="md:col-span-7">
              <Photo
                src="2020/03/Natarajasana.jpg"
                alt="Iain Grysak balancing in Natarajasana on a rocky summit above the clouds"
                ratio="4 / 3"
                position="50% 40%"
                sizes="(min-width: 768px) 55vw, 100vw"
              />
              <p className="label mt-8 text-ochre">Sharath Yoga Center Level 2 Authorized</p>
              <h3 id="iain-title" className="mt-3 text-h2">
                Iain Grysak
              </h3>
              <p className="mt-5 max-w-[58ch] text-ink-soft">
                Iain has been a daily practitioner of Mysore style Ashtanga since 2003. He is a student of Sharath Jois
                and has been granted Level 2 Authorization by the Sharath Yoga Center. He also was a long term student of
                Rolf Naujokat and completed the 4th (Advanced B) series with Rolf in 2014. Iain has been teaching yoga
                since 1999.
              </p>
              <ArrowLink href="/iain-grysak" className="mt-6">
                More about Iain
              </ArrowLink>
            </Reveal>
            <Reveal as="article" className="md:col-span-5 md:pt-40">
              <Photo
                src="2020/05/Allen-Kukkutasana-b.jpg"
                alt="Allen Enrique smiling in Kukkutasana on a rock by the sea"
                ratio="4 / 5"
                position="45% 50%"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
              <p className="label mt-8 text-ochre">Level 2 Authorized, 2015</p>
              <h3 className="mt-3 text-h3">Allen Enrique</h3>
              <p className="mt-4 max-w-[52ch] text-ink-soft">
                Allen stumbled upon Ashtanga Yoga in 2005 after being an avid professional rock climber and member of the
                Philippine National Climbing team. She has practiced with Sharath Jois in Mysore six times.
              </p>
              <ArrowLink href="/allen-enrique" className="mt-6">
                More about Allen
              </ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Special courses */}
      <section aria-labelledby="courses-title" className="section bg-paper-deep/60">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <SectionHeading
                id="courses-title"
                kicker="Special courses"
                title="Go deeper for a week or a month"
                intro={<p>Both courses run alongside the daily Mysore practice and are open to all levels.</p>}
              />
              <Reveal variant="image" className="mt-10 hidden lg:block">
                <Photo
                  src="2020/03/special-courses-group.jpg"
                  alt="Course participants gathered for a group photo in front of a colourful mandala wall"
                  ratio="4 / 5"
                  sizes="30vw"
                />
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {courses.map((course, i) => {
              const upcoming = upcomingOptions(course, today);
              return (
                <Reveal
                  as="article"
                  key={course.slug}
                  className={`py-10 ${i > 0 ? "border-t border-line-strong" : "lg:pt-0"}`}
                >
                  <p className="label text-ochre">{course.length}</p>
                  <h3 className="mt-3 text-h2">{course.title}</h3>
                  <p className="mt-3 font-display text-[1.25rem] italic text-ink-soft">{course.subtitle}</p>

                  <div className="mt-7 border-l-2 border-ochre pl-5">
                    <p className="label text-ink-soft">Next course dates</p>
                    {upcoming.length ? (
                      <ul className="mt-2 space-y-1">
                        {upcoming.map((o) => (
                          <li key={o.label} className="text-[1.0625rem]">
                            <strong className="font-semibold">{o.dates}</strong>{" "}
                            <span className="text-ink-soft">({o.label.toLowerCase()})</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 font-semibold">To be announced</p>
                    )}
                  </div>

                  <p className="mt-7 max-w-[62ch] text-ink-soft">{course.summary}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
                    <ArrowLink href={`/${course.slug}`}>Course details</ArrowLink>
                    <ArrowLink href={mailto(site.email, `${course.title}: registration`)}>
                      Email Iain to register
                    </ArrowLink>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Writing */}
      <section aria-labelledby="writing-title" className="section">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="writing-title" kicker="Writing" title="Essays from the practice" />
            <ArrowLink href="/writing">All {postCount} essays</ArrowLink>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <PostLink post={lead} variant="feature" sizes="(min-width: 1024px) 55vw, 100vw" />
            </Reveal>
            <Reveal stagger className="lg:col-span-5">
              {recent.map((post) => (
                <div key={post.slug} data-reveal-item>
                  <PostLink post={post} variant="compact" />
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Practice video */}
      <section aria-labelledby="video-title" className="section-tight border-t border-line">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <SectionHeading
              id="video-title"
              kicker="Practice videos"
              title="Real practice, unedited"
              intro={
                <p>
                  Shot between 3 and 5 am, before teaching. Imperfections are not edited out, so they give an accurate
                  portrayal of what real, every day practice is actually like.
                </p>
              }
            />
            <ArrowLink href="/practice-videos" className="mt-6">
              Watch the practice videos
            </ArrowLink>
          </div>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <YouTube id="0z3bprtynTs" title="Surya Namaskar B with trini handstand (Bali 2016)" sizes="(min-width: 1024px) 55vw, 100vw" />
            <p className="mt-3 text-small text-ink-soft">Surya Namaskar B with trini handstand, Bali 2016</p>
          </Reveal>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
