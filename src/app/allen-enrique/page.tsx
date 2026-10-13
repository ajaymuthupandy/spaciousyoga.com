import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Motion";
import { CtaLink } from "@/components/ui/links";
import { Closing, PageIntro } from "@/components/ui/sections";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Allen Enrique",
  description:
    "Allen Enrique has practised Ashtanga since 2005 and received Level 2 Authorization from Sharath Jois in 2015. She teaches Mysore style at Spacious Yoga in Ubud, Bali.",
  alternates: { canonical: "/allen-enrique" },
};

const facts = [
  { term: "Practising Ashtanga since", detail: "2005" },
  { term: "Level 2 Authorization", detail: "2015" },
  { term: "Practice trips to Mysore", detail: "6" },
];

export default function AllenEnriquePage() {
  return (
    <>
      <PageIntro
        eyebrow="Teacher, Level 2 Authorized"
        title="Allen Enrique"
        lede={
          <p>
            Allen enjoys guiding students into a fully absorbed and embodied experience from the moment they step on the mat
            and she helps each individual practitioner realize their full potential to move in a safe and empowered way.
          </p>
        }
        image={{ src: "2020/05/Allen-Kukkutasana-b.jpg", alt: "Allen Enrique smiling in Kukkutasana on a rock by the sea", mode: "inset" }}
      />

      {/* Three facts share 1px rules drawn by the grid gap */}
      <section aria-label="At a glance" className="wrap">
        <Reveal as="dl" stagger className="hairline grid grid-cols-3 border-b">
          {facts.map((f, i) => (
            <div key={f.term} className={`hairline flex flex-col-reverse py-10 text-center sm:py-14 ${i > 0 ? "border-l" : ""}`}>
              <dt className="muted mt-3 px-2 text-fine">{f.term}</dt>
              <dd className="font-display text-t1">{f.detail}</dd>
            </div>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="teaching-title" className="wrap block-y text-center">
        <Reveal>
          <h2 id="teaching-title" className="eyebrow mb-10 justify-center font-sans">
            Teaching
          </h2>
          <p className="text-statement mx-auto max-w-[24ch] font-display">
            Allen is currently teaching Mysore style practice alongside Iain at Gayatri in Ubud.
          </p>
          <p className="muted mx-auto mt-10 max-w-[56ch]">
            Allen also teaches ongoing online classes at 6:30 am Bali time, on Tuesday, Thursday, Friday and Saturday each
            week. She is also available for private and small group sessions at other times. Please contact her at{" "}
            <a href={mailto(site.allenEmail)} className="link-line text-ink">
              {site.allenEmail}
            </a>{" "}
            to make arrangements.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="story-title" className="hairline border-t">
        <div className="wrap block-y grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="story-title" className="text-t2 max-w-[14ch] lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              From the climbing wall to the Mysore room
            </h2>
          </div>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <div className="rich">
              <p>
                Allen stumbled upon Ashtanga Yoga in 2005 after being an avid professional rock climber and member of the
                Philippine National Climbing team since 2003. She found Ashtanga to be effective as a tool to relieve her
                finger & shoulder injuries. The portability of the Mysore practice suited her perfectly for travelling during
                climbing competitions. Yoga practice helped her with focus, mindfulness and handling fears in competitions
                and rock climbs.
              </p>
              <p>
                Allen helped to cultivate a dedicated Ashtanga community in the Philippines. She started teaching at
                different yoga studios in Manila in 2009 and facilitated workshops in other locations around the country. In
                2010 she took her first trip to Mysore, India and began studying directly under the guidance of R. Sharath
                Jois. After practicing with Sharathji in Mysore on three occasions, she received Level 2 Authorization in 2015
                and she assisted Sharathji in the KPJAYI shala in October 2016. She has now practiced with Sharathji in Mysore
                6 times and has begun working on Advanced A series with him.
              </p>
              <p>
                Allen taught a daily Mysore program for over 2 years in Jakarta, Indonesia and has led Mysore style programs
                in Manila, Cebu and El Nido in the Philippines and Shanghai, China.
              </p>
              <p>
                In other disciplines, she was one of the teachers who started Antigravity Aerial Yoga in the Philippines and
                she is a trained barre teacher of the Physique57 method.
              </p>
            </div>
            <CtaLink href="/iain-grysak" className="mt-10">
              Meet Iain Grysak
            </CtaLink>
          </Reveal>
        </div>
      </section>

      <Closing
        title="Practice with Allen and Iain"
        primary={{ href: "/morning-class-schedule", label: "Schedule & tuition" }}
        secondary={{ href: mailto(site.allenEmail, "Private session"), label: "Email Allen" }}
      />
    </>
  );
}
