import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/ui/blocks";
import { ArrowLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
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
      <header className="container-site grid gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-12 lg:items-center lg:pt-24">
        <div className="lg:col-span-6">
          <p className="label mb-6 text-ochre">Teacher · Level 2 Authorized</p>
          <h1 className="text-display text-forest">Allen Enrique</h1>
          <p className="mt-8 max-w-[48ch] text-lede text-ink-soft">
            Allen enjoys guiding students into a fully absorbed and embodied experience from the moment they step on the
            mat and she helps each individual practitioner realize their full potential to move in a safe and empowered
            way.
          </p>
          <dl className="mt-10 grid grid-cols-3 border-t border-line">
            {facts.map((f) => (
              <div key={f.term} className="border-r border-line py-5 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
                <dt className="text-[0.8125rem] leading-snug text-ink-soft">{f.term}</dt>
                <dd className="mt-1 font-display text-[2rem] leading-none">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6">
          <Photo
            src="2020/05/Allen-Kukkutasana-b.jpg"
            alt="Allen Enrique smiling in Kukkutasana on a rock by the sea"
            sizes="(min-width: 1024px) 48vw, 100vw"
            preload
          />
        </div>
      </header>

      <section aria-labelledby="teaching-title" className="section-tight border-t border-line">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="teaching-title" className="label text-ochre lg:col-span-3">
            Teaching
          </h2>
          <div className="space-y-5 lg:col-span-7 lg:col-start-5">
            <p className="font-display text-[1.5rem] leading-snug">
              Allen is currently teaching Mysore style practice alongside Iain at Gayatri in Ubud.
            </p>
            <p className="text-ink-soft">
              Allen also teaches ongoing online classes at 6:30 am Bali time, on Tuesday, Thursday, Friday and Saturday
              each week. She is also available for private and small group sessions at other times. Please contact her at{" "}
              <a href={mailto(site.allenEmail)} className="link-quiet text-ink">
                {site.allenEmail}
              </a>{" "}
              to make arrangements.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-title" className="section bg-paper-deep/60">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 id="story-title" className="text-h2 lg:col-span-4">
            From the climbing wall to the Mysore room
          </h2>
          <Reveal className="prose-essay max-w-[64ch] lg:col-span-7 lg:col-start-6">
            <p>
              Allen stumbled upon Ashtanga Yoga in 2005 after being an avid professional rock climber and member of the
              Philippine National Climbing team since 2003. She found Ashtanga to be effective as a tool to relieve her
              finger & shoulder injuries. The portability of the Mysore practice suited her perfectly for travelling
              during climbing competitions. Yoga practice helped her with focus, mindfulness and handling fears in
              competitions and rock climbs.
            </p>
            <p>
              Allen helped to cultivate a dedicated Ashtanga community in the Philippines. She started teaching at
              different yoga studios in Manila in 2009 and facilitated workshops in other locations around the country. In
              2010 she took her first trip to Mysore, India and began studying directly under the guidance of R. Sharath
              Jois. After practicing with Sharathji in Mysore on three occasions, she received Level 2 Authorization in
              2015 and she assisted Sharathji in the KPJAYI shala in October 2016. She has now practiced with Sharathji in
              Mysore 6 times and has begun working on Advanced A series with him.
            </p>
            <p>
              Allen taught a daily Mysore program for over 2 years in Jakarta, Indonesia and has led Mysore style programs
              in Manila, Cebu and El Nido in the Philippines and Shanghai, China.
            </p>
            <p>
              In other disciplines, she was one of the teachers who started Antigravity Aerial Yoga in the Philippines and
              she is a trained barre teacher of the Physique57 method.
            </p>
          </Reveal>
        </div>
        <div className="container-site mt-12 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-7 lg:col-start-6">
            <ArrowLink href="/iain-grysak">Meet Iain Grysak</ArrowLink>
          </div>
        </div>
      </section>

      <CtaBand
        title="Practice with Allen and Iain"
        primary={{ href: "/morning-class-schedule", label: "Schedule & tuition" }}
        secondary={{ href: mailto(site.allenEmail, "Private session"), label: "Email Allen" }}
      />
    </>
  );
}
