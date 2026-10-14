import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/app/contact/ContactForm";
import { YouTube } from "@/components/media/YouTube";
import { Frame, HeroContent, HeroDrift, Reveal, ScrollMarquee, ScrubScale, WordReveal } from "@/components/motion/Motion";
import { Newsletter } from "@/components/newsletter/Newsletter";
import { Button, CtaLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { SectionTitle } from "@/components/ui/sections";
import { PostLink } from "@/components/writing/PostLink";
import { courses, upcomingOptions } from "@/content/courses";
import { wpImage } from "@/lib/images";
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
];

/** Published facts only: from Iain's and Allen's pages and the schedule. */
const credentials = [
  { value: "Level 2", label: "Authorized by the Sharath Yoga Center, Mysore" },
  { value: "Since 1999", label: "Iain has been teaching yoga" },
  { value: "Since 2003", label: "Daily Mysore style practice" },
  { value: "6 mornings", label: "A week, from 6:30 am at Gayatri, Ubud" },
];

const firstSteps = [
  {
    title: "Write 12 to 48 hours ahead",
    body: "Tell Iain your starting date, how long you plan to practise with us, and your usual practice (which posture or series).",
  },
  { title: "Iain replies", body: "He will let you know what time to arrive on your first morning." },
  {
    title: "Practise at Gayatri",
    body: "Tuition is paid in cash, in Indonesian Rupiah, at the beginning of your first class.",
  },
];

const heroImage = wpImage("2015/02/home-3.jpg");

const teachers = [
  {
    name: "Iain Grysak",
    href: "/iain-grysak",
    label: "Sharath Yoga Center Level 2 Authorized",
    photo: "2020/03/Natarajasana.jpg",
    alt: "Iain Grysak balancing in Natarajasana on a rocky summit above the clouds",
    bio: "Iain has been a daily practitioner of Mysore style Ashtanga since 2003. He is a student of Sharath Jois and has been granted Level 2 Authorization by the Sharath Yoga Center. He also was a long term student of Rolf Naujokat and completed the 4th (Advanced B) series with Rolf in 2014. Iain has been teaching yoga since 1999.",
  },
  {
    name: "Allen Enrique",
    href: "/allen-enrique",
    label: "Level 2 Authorized, 2015",
    photo: "2020/05/Allen-Kukkutasana-b.jpg",
    alt: "Allen Enrique smiling in Kukkutasana on a rock by the sea",
    bio: "Allen stumbled upon Ashtanga Yoga in 2005 after being an avid professional rock climber and member of the Philippine National Climbing team. She has practiced with Sharath Jois in Mysore six times.",
  },
];

const courseImages: Record<string, { src: string; alt: string; position?: string }> = {
  "ashtanga-pranayama-course": {
    src: "2020/03/pranayama.jpg",
    alt: "A practitioner seated in lotus for pranayama beside an open window",
    position: "50% 0%",
  },
  "ashtanga-immersion-course": {
    src: "2020/03/iain-with-students-2.jpg",
    alt: "Course participants seated on their mats facing the front of the shala",
    position: "50% 35%",
  },
};

export default async function HomePage() {
  const { iso: today } = await getBaliToday();
  const posts = getAllPosts();
  const latest = posts.slice(0, 3);

  return (
    <>
      {/* Hero: the panorama that gave the site its name, full screen beneath the header */}
      <section data-hero aria-labelledby="hero-title" className="tone-night relative -mt-[var(--header-h)] h-[100svh] min-h-[38rem] overflow-hidden">
        <HeroDrift>
          <Image
            src={heroImage.src}
            alt="A sea of cloud filling the valleys below a volcano at first light"
            fill
            preload
            quality={80}
            // On portrait screens the photo is drawn much wider than the viewport; ask for a file that wide.
            sizes="(max-aspect-ratio: 1/1) 220vh, 100vw"
            className="object-cover object-[20%_50%] sm:object-[38%_55%]"
          />
        </HeroDrift>
        <div className="absolute inset-0 bg-night/45" />
        <HeroContent className="wrap relative flex h-full flex-col justify-end pb-[clamp(2.5rem,6vw,5rem)]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h1 id="hero-title" className="rise text-hero text-white lg:col-span-7" style={{ "--rise-delay": "150ms" } as React.CSSProperties}>
              Ashtanga Yoga in Bali with Iain Grysak
            </h1>
            <div className="rise lg:col-span-5 lg:pb-3" style={{ "--rise-delay": "350ms" } as React.CSSProperties}>
              <p className="max-w-[40ch] text-white/85">
                Mysore style practice every morning at {site.venue.name}, in the heart of Ubud.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/morning-class-schedule" variant="light" className="max-sm:w-full">
                  Schedule & tuition
                </Button>
                <Button href="#plan" variant="outline-light" className="max-sm:w-full">
                  Plan your first practice
                </Button>
              </div>
            </div>
          </div>
          <span aria-hidden="true" className="scroll-cue absolute bottom-0 left-1/2 hidden h-12 w-px overflow-hidden bg-white/25 text-white/90 lg:block" />
        </HeroContent>
      </section>

      {/* Credentials at a glance, straight under the hero */}
      <section aria-label="At a glance" className="hairline border-b">
        <Reveal as="dl" stagger className="wrap grid grid-cols-2 lg:grid-cols-4">
          {credentials.map((c, i) => (
            <div
              key={c.label}
              className={`hairline flex flex-col-reverse justify-end gap-2 py-8 lg:py-10 ${i % 2 ? "border-l pl-6 lg:pl-8" : "pr-6 lg:pr-8"} ${
                i > 1 ? "max-lg:border-t" : ""
              } ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <dt className="muted text-fine">{c.label}</dt>
              <dd className="font-display text-t3">{c.value}</dd>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Statement, set against a sunlit wall and garden that fades into the canvas */}
      <section aria-label="About Iain’s teaching" className="relative overflow-hidden">
        <div className="wrap block-y relative z-10 max-lg:pb-0 lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <WordReveal
              className="text-statement max-w-[36ch] font-display"
              text="Iain practices and teaches Mysore style Ashtanga in accordance with the guidance and standards of his teacher, Sharath Jois. He is Authorized Level 2 by the Sharath Yoga Center in Mysore, India."
            />
            <Reveal className="mt-10">
              <span aria-hidden="true" className="block h-px w-14 bg-rule-strong" />
              <div className="mt-5 flex flex-wrap gap-x-10 gap-y-1">
                <CtaLink href="/iain-grysak">About Iain</CtaLink>
                <CtaLink href="/allen-enrique">About Allen</CtaLink>
              </div>
            </Reveal>
          </div>
        </div>
        <Frame motion="parallax" className="statement-media aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[54%]">
          <Image
            src="/images/home/garden-wall.jpg"
            alt=""
            fill
            quality={80}
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-[55%_50%]"
          />
        </Frame>
      </section>

      {/* Current news: classes at Gayatri. Photo and text sit inside the page grid, like the sections around them. */}
      <section aria-labelledby="ongoing-title" className="wrap block-y">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Photo
            src="2020/03/shala-2.jpg"
            alt="Students in seated postures during Mysore practice in the shala"
            ratio="4 / 3"
            motion="parallax"
            sizes="(min-width: 1440px) 740px, (min-width: 1024px) 52vw, 100vw"
            className="lg:col-span-7"
          />
          <Reveal className="lg:col-span-5 lg:pl-8">
            <h2 id="ongoing-title" className="text-t2">
              Ongoing Mysore classes
            </h2>
            <p className="muted mt-5">
              As of April 1, 2025, we have relocated to our new shala at Gayatri in Ubud, Bali. Iain and Allen are both
              currently teaching. All schedule, pricing and registration details are on the schedule page.
            </p>
            <Reveal as="dl" stagger delay={0.15} className="hairline mt-8 border-t">
              {practiceFacts.map((f) => (
                <div key={f.term} className="hairline grid gap-1 border-b py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="text-fine font-medium">{f.term}</dt>
                  <dd className="muted">{f.detail}</dd>
                </div>
              ))}
            </Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/morning-class-schedule">Schedule, tuition & first day</Button>
              <CtaLink href={site.venue.mapsUrl}>Find Gayatri</CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Mysore room, in Iain's words, beside the room itself, on its own night band */}
      <section aria-labelledby="mysore-title" className="tone-night">
        <div className="wrap block-y grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-5 lg:pr-8">
            <h2 id="mysore-title" className="text-t2 mb-8">
              The Mysore room
            </h2>
            <blockquote>
              <p className="font-display text-t3">
                “Each individual practices the Ashtanga sequence independently according to their own level and natural
                pace. The room is generally silent, except for the sound of ujjayi breathing.”
              </p>
            </blockquote>
            <p className="muted mt-6">
              The instructor monitors the room and gives each student one-on-one guidance. New postures are taught when
              the teacher sees that the student is ready. These classes are true “all level” classes, from a complete
              beginner to very advanced.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/morning-mysore-practice" variant="light">
                How Mysore style works
              </Button>
              <Button href="/morning-mysore-practice#guidelines" variant="outline-light">
                Practice guidelines
              </Button>
            </div>
          </Reveal>
          <Photo
            src="2020/03/shala-1.jpg"
            alt="Rows of students practising in the shala in the morning light"
            ratio="4 / 3"
            position="50% 40%"
            motion="parallax"
            sizes="(min-width: 1440px) 740px, (min-width: 1024px) 52vw, 100vw"
            className="lg:col-span-7 max-lg:order-first"
          />
        </div>
      </section>

      <ScrollMarquee
        words={["Mysore style", "Ashtanga Yoga", "Ubud, Bali", "Every morning at 6:30", "Breath, posture, gaze"]}
        className="hairline border-y py-5 font-display text-t1 text-ink/85"
      />

      {/* Teachers: an even pair. Subgrid rows keep photo, name, bio and link level across both. */}
      <section aria-labelledby="teachers-title" className="wrap block-y">
        <SectionTitle id="teachers-title" title="Two Level 2 Authorized teachers, one room" />
        <Reveal stagger className="mt-stack grid gap-y-14 md:grid-cols-2 md:gap-x-8 md:gap-y-0">
          {teachers.map((t) => (
            <article key={t.href} data-tilt className="group grid content-start md:row-span-4 md:grid-rows-subgrid">
              <div data-tilt-media className="overflow-hidden">
                <Photo src={t.photo} alt={t.alt} ratio="4 / 3" sizes="(min-width: 1440px) 640px, (min-width: 768px) 46vw, 100vw" className="zoom-on-hover" />
              </div>
              <div className="mt-6">
                <p className="muted text-fine">{t.label}</p>
                <h3 className="mt-1 text-t2">{t.name}</h3>
              </div>
              <p className="muted mt-4 max-w-[56ch]">{t.bio}</p>
              <CtaLink href={t.href} className="mt-4 self-end justify-self-start">
                More about {t.name.split(" ")[0]}
              </CtaLink>
            </article>
          ))}
        </Reveal>
      </section>

      {/* Special courses: subgrid rows line up titles, dates, summaries and actions across both cards. */}
      <section aria-labelledby="courses-title" className="tone-night">
        <div className="wrap block-y">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <SectionTitle id="courses-title" title="Go deeper for a week or a month" className="lg:col-span-7" />
            <p className="muted text-intro max-w-[40ch] lg:col-span-5">
              Both courses run alongside the daily Mysore practice and are open to all levels.
            </p>
          </div>
          <Reveal stagger className="mt-stack grid gap-y-16 md:grid-cols-2 md:gap-x-8 md:gap-y-0">
            {courses.map((course) => {
              const upcoming = upcomingOptions(course, today);
              const img = courseImages[course.slug];
              return (
                <article key={course.slug} data-tilt className="group grid content-start md:row-span-5 md:grid-rows-subgrid">
                  <div data-tilt-media className="overflow-hidden">
                    <Photo src={img.src} alt={img.alt} ratio="4 / 3" position={img.position} sizes="(min-width: 1440px) 640px, (min-width: 768px) 46vw, 100vw" className="zoom-on-hover" />
                  </div>
                  <div className="mt-6">
                    <p className="text-fine text-sindoor-light">{course.length}</p>
                    <h3 className="mt-1 text-t2">{course.title}</h3>
                    <p className="muted mt-2">{course.subtitle}</p>
                  </div>
                  <div className="hairline mt-6 border-y py-4">
                    <p className="muted text-fine">Next course dates</p>
                    {upcoming.length ? (
                      <ul className="mt-1 space-y-0.5">
                        {upcoming.map((o) => (
                          <li key={o.label}>
                            <span className="font-medium">{o.dates}</span>{" "}
                            <span className="muted">({o.label.toLowerCase()})</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 font-medium">To be announced</p>
                    )}
                  </div>
                  <p className="muted mt-6 max-w-[60ch]">{course.summary}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-1 self-end">
                    <CtaLink href={`/${course.slug}`}>Course details</CtaLink>
                    <CtaLink href={mailto(site.email, `${course.title}: registration`)}>Email Iain to register</CtaLink>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Writing */}
      <section aria-labelledby="writing-title" className="wrap block-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle id="writing-title" title="Essays from the practice" />
          <CtaLink href="/writing">All {posts.length} essays</CtaLink>
        </div>
        <Reveal stagger className="mt-stack grid gap-12 md:grid-cols-3 md:gap-8">
          {latest.map((post) => (
            <PostLink key={post.slug} post={post} variant="card" sizes="(min-width: 1440px) 560px, (min-width: 768px) 40vw, 100vw" />
          ))}
        </Reveal>
      </section>

      {/* Practice video */}
      {/* Follows the essays on the same canvas, so it shares their gap rather than adding its own. */}
      <section aria-labelledby="video-title" className="wrap block-y pb-[var(--space-block-sm)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-5 lg:pr-8">
            <SectionTitle
              id="video-title"
              title="Real practice, unedited"
              intro={
                <p>
                  Shot between 3 and 5 am, before teaching. Imperfections are not edited out, so they give an accurate
                  portrayal of what real, every day practice is actually like.
                </p>
              }
            />
            <CtaLink href="/practice-videos" className="mt-6">
              Watch the practice videos
            </CtaLink>
          </Reveal>
          <ScrubScale className="origin-center lg:col-span-7">
            <YouTube id="0z3bprtynTs" title="Surya Namaskar B with trini handstand (Bali 2016)" sizes="(min-width: 1440px) 780px, (min-width: 1024px) 55vw, 100vw" />
            <p className="muted mt-3 text-fine">Surya Namaskar B with trini handstand, Bali 2016</p>
          </ScrubScale>
        </div>
      </section>

      {/* First practice: the steps and the shala beside a message form, so a visit can be arranged without leaving the page. */}
      <section id="plan" aria-labelledby="plan-title" className="wrap block-y">
        <div className="hairline grid gap-14 border-t pt-[var(--space-block-sm)] lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5 lg:pr-8">
            <SectionTitle
              id="plan-title"
              title="Plan your first practice"
              intro={<p>New to the room, or returning after a while? Send a short note and Iain will reply personally.</p>}
            />
            <ol className="hairline mt-10 border-t">
              {firstSteps.map((step, i) => (
                <li key={step.title} className="hairline grid grid-cols-[2.5rem_1fr] border-b py-5">
                  <span aria-hidden="true" className="font-display text-t3 text-sindoor">
                    {i + 1}.
                  </span>
                  <div>
                    <h3 className="font-display text-t3">{step.title}</h3>
                    <p className="muted mt-1">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <p className="muted text-fine">The shala</p>
              <address className="mt-2 not-italic">
                {site.venue.name}, {site.venue.street}
                <br />
                {site.venue.locality}, {site.venue.country}
              </address>
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
                <CtaLink href={site.venue.mapsUrl}>Directions</CtaLink>
                <CtaLink href="/morning-class-schedule">Schedule & tuition</CtaLink>
                <CtaLink href="/resources">Ubud guide</CtaLink>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <ContactForm
              subject="First practice"
              messagePlaceholder="My starting date, how long I plan to practise, and my usual practice (posture or series)."
            />
          </Reveal>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
