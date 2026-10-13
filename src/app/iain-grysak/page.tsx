import type { Metadata } from "next";
import { Gallery, type GalleryImage } from "@/components/media/Gallery";
import { Reveal } from "@/components/motion/Motion";
import { Photo } from "@/components/ui/Photo";
import { Closing, PageIntro, SectionTitle } from "@/components/ui/sections";
import { wpImage } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Iain Grysak",
  description:
    "Iain Grysak has practised Mysore style Ashtanga daily since 2003 and taught yoga since 1999. Level 2 Authorized by the Sharath Yoga Center; long-term student of Rolf Naujokat.",
  alternates: { canonical: "/iain-grysak" },
};

type Milestone = {
  year: string;
  title: string;
  body: React.ReactNode[];
  image?: { path: string; alt: string };
};

const milestones: Milestone[] = [
  {
    year: "1998",
    title: "Iyengar Yoga & Vipassana in India",
    body: [
      "My initial yoga training in 1998 was in the Iyengar system with Sharat Arora of the Himalayan Iyengar Yoga centre in Dharamsala, India. After taking a few courses with Sharat, I knew that I had found exactly what I was looking for in life. I quickly became closely involved with my teacher by helping him with the initial stages of a book on yoga he wanted to write. From there I became his apprentice and basically lived a full time life of yoga with many hours daily of practice, assisting, and working on his book. This situation continued for 2 years, and by the end of this period he had trained me as a teacher in the Iyengar system of yoga, and in 2000 I began to teach courses at his yoga school in Dharamsala. I feel extremely fortunate for the depth of this initial experience and immersion in yoga.",
      "After that, I pursued further studies in the Iyengar system of yoga from other senior teachers in India such as Dharmavirsingh Mahida in Pune and Father Joe Periera in Mumbai. I continued to teach on an occasional basis around India, and also in Europe. I also began to seriously practice Vipassana meditation in the tradition of SN Goenka during this time period.",
    ],
    image: { path: "2020/03/hanumanasana-1.jpg", alt: "Iain Grysak in Hanumanasana in a mountain meadow, palms joined" },
  },
  {
    year: "2003",
    title: "Ashtanga Yoga in Canada",
    body: [
      "I returned to Canada in 2003 after living most of the 5 year period from 1998-2003 in India. At this time I shifted to the Ashtanga system of yoga when I was taken to a Mysore style class with Mark Darby in Montreal. After practicing with Darby for three days in a row, I decided to move to Montreal, and completely switched my personal practice to the Ashtanga method. I spent the next six months immersed in Mysore style Ashtanga practice and learned the primary and intermediate series from Darby. I was also teaching yoga full time in Montreal and my teaching style slowly followed the change in my personal practice. I have maintained a six day per week Ashtanga practice since that time.",
    ],
    image: { path: "2020/03/Marichyasana-A.jpg", alt: "Marichyasana A, a bound forward fold, practised on a wooden deck with mountains behind" },
  },
  {
    year: "2004",
    title: "Ashtanga Yoga Yukon Shala",
    body: [
      // ashtangayogayukon.com no longer resolves (checked Oct 2026), so it is not linked.
      "In late 2004 I relocated to Whitehorse, Yukon in Northern Canada. Here I began experimenting with the third series of Ashtanga on my own. I also founded my own yoga school there, Ashtanga Yoga Yukon, which I ran from 2004-2013.",
    ],
    image: { path: "2020/03/Yukon_Mountainscape.jpg", alt: "Snow-capped Yukon mountains above a forested valley" },
  },
  {
    year: "2006",
    title: "Training with Richard Freeman",
    body: [
      "During the years 2006 – 2008 I traveled to Boulder, CO several times to study with Richard Freeman. I completed Richard’s teacher intensive as well as two of his advanced intensives. Richard also helped me to fine tune my third series practice.",
    ],
  },
  {
    year: "2007",
    title: "Studying with Rolf in Goa",
    body: [
      "From 2007 to 2014, I traveled to Goa, India each winter to spend three to five months each year practicing with Rolf and Marci Naujokat. Rolf re-taught me the third (Advanced A) series in the traditional way over three years, and then taught me the fourth (Advanced B) series, which I completed in 2014.",
    ],
    image: { path: "2020/03/yoga-with-rolf-naujokat.jpg", alt: "An assisted backbend during practice with Rolf Naujokat in Goa" },
  },
  {
    year: "2013",
    title: "Spacious Yoga Shala in Bali",
    body: [
      "In 2013, after leaving Whitehorse, YT as my home base, I founded “Spacious Yoga” as a new concept to represent my Ashtanga practice and teaching, wherever it may travel in the world. I am currently based in Ubud, Bali, and have run a Mysore style Ashtanga shala there since April 2014.",
    ],
    image: { path: "2020/03/spacious-yoga-shala-teaching.jpg", alt: "Teaching in the Spacious Yoga shala in Ubud: a student is assisted in a standing balance" },
  },
  {
    year: "2014",
    title: "Studying with Sharath in Mysore",
    body: [
      "In late 2014, after 11 years of daily Ashtanga practice and completing the 4th series with Rolf, I went to the KPJAYI in Mysore for the first time and practiced for three months with Sharath Jois. I have returned to practice with Sharath for three months each year since then, and I now consider him to be my teacher.",
    ],
  },
  {
    year: "2016",
    title: "Authorization Level 2 for Ashtanga Yoga",
    body: ["In October 2016, on my third trip to practice with Sharath, I was granted level 2 authorization from the KPJAYI."],
    image: { path: "2020/03/level-2-authorization.jpg", alt: "Level 2 authorization certificate from the K Pattabhi Jois Ashtanga Yoga Institute, Mysore" },
  },
];

/** Mosaic order: features and tall tiles are placed so the 4-column grid closes with no holes. */
const asanas: GalleryImage[] = (
  [
    ["2020/03/Koundinyasana.jpg", "Koundinyasana", "feature"],
    ["2020/05/Sayanasana.jpg", "Sayanasana", "tall"],
    ["2020/03/Upward-Dog.jpg", "Urdhva Mukha Svanasana (upward dog)"],
    ["2020/03/Mayurasana.jpg", "Mayurasana"],
    ["2020/05/Purna-Matsyendrasana.jpg", "Purna Matsyendrasana"],
    ["2020/03/Tittibhasana.jpg", "Tittibhasana", "tall"],
    ["2020/03/Yukon_Valley.jpg", "A Yukon valley", "feature"],
    ["2020/03/Kapilasana.jpg", "Kapilasana"],
  ] as [string, string, GalleryImage["span"]?][]
).map(([path, alt, span]) => ({ ...wpImage(path), alt, span }));

export default function IainGrysakPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sharath Yoga Center Level 2 Authorized"
        title="Iain Grysak"
        lede={
          <p>
            It’s difficult to pinpoint where my true yoga journey began, but to choose an arbitrary place to begin
            describing my yoga experiences; I am a 44 year old Canadian who has been practicing asana based yoga for 21
            years and teaching for 20 years.
          </p>
        }
        image={{ src: "2020/03/Padmasana-inhlae.jpg", alt: "Iain Grysak seated in Padmasana, inhaling", position: "50% 45%" }}
      />

      <section aria-labelledby="approach-title" className="wrap block-y">
        <Reveal className="mx-auto max-w-[44rem]">
          <h2 id="approach-title" className="text-t2 text-center">
            Practice & teaching
          </h2>
          <div className="rich mt-12 [&>p:first-child]:font-display [&>p:first-child]:text-t3 [&>p:first-child]:leading-snug">
            <p>
              My present yoga teaching mirrors my practice of the traditional Ashtanga method. I teach the Mysore style
              method, because my own experience is that this is what really works.
            </p>
            <p>
              Long term Mysore style practice is the only way to truly experience the unfolding of this method in the body,
              mind and nervous system in a sustainable and fully integrated way. I do also enjoy verbally teaching the
              subtleties of the practice in guided classes and workshops and I do offer these types of classes and courses
              which are intended to supplement a long term Mysore style practice.
            </p>
            <p>
              My approach is one that emphasizes alignment, meditative focus and self-exploration via the Ashtanga
              sequences. Because the Ashtanga system is so powerful, I tend to move students through it slowly and in a
              stable way. I teach a very grounded practice which can be fully integrated into one’s being and life in a
              sustainable way. For me, yoga is about using the body and breath as a tool to access and transform deeper
              layers of the self. This can only be done when one truly engages deeply and fully with each posture and
              movement.
            </p>
            <p>
              I am also a long-term meditator in the Vipassana technique. I have sat over 20 meditation retreats and
              annually sit a longer retreat of 30-60 days. Although I don’t give formal meditation instruction in my yoga
              courses, the deeper process of penetration into the nature of reality via self-observation encompasses
              everything I do in life, including the practice and teaching of yoga asana and breathing. For me, yoga is just
              another tool in this process. Yoga is about truly and honestly encountering oneself with the intention of
              self-understanding and self-evolution.
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="journey-title" className="hairline border-t">
        <div className="wrap block-y">
          <SectionTitle id="journey-title" eyebrow="1998 – 2016" title="A path through practice" />
          <ol className="hairline mt-16 border-t">
            {milestones.map((m) => (
              <li key={m.year} className="hairline grid gap-8 border-b py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
                <Reveal className="lg:col-span-2">
                  <p className="font-display text-t1 text-sindoor">
                    <span className="sr-only">Year </span>
                    {m.year}
                  </p>
                </Reveal>
                <Reveal className={m.image ? "lg:col-span-5" : "lg:col-span-7"} delay={0.05}>
                  <h3 className="text-t3">{m.title}</h3>
                  <div className="muted mt-5 space-y-4">
                    {m.body.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                </Reveal>
                {m.image && (
                  <div className="lg:col-span-4 lg:col-start-9">
                    <Photo src={m.image.path} alt={m.image.alt} sizes="(min-width: 1440px) 420px, (min-width: 1024px) 30vw, 100vw" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="teachingstyle" aria-labelledby="teaching-title" className="tone-night">
        <div className="wrap block-y grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <SectionTitle id="teaching-title" eyebrow="How Iain teaches" title="About Ashtanga Yoga as I practice and teach it" />
            </div>
          </div>
          <Reveal className="rich muted lg:col-span-7 lg:col-start-6">
            <p>
              The Sanskrit term Ashtanga means eight (ashto) limbs (anga) and is claimed to have been codified by the ancient
              sage Patanjali around 2,500 years ago in the classic text, The Yoga Sutras. Here, Patanjali outlined the eight
              limbs of yogic practice: Yama (ethical principles), Niyama (spiritual attitudes), Asana (postures), Pranayama
              (breath expansion and harnessing), Pratyahara (inward gazing), Dharana (concentration), Dhyana (meditation)
              and Samadhi (meditative absorption). Each of these practices, when used as tools to encounter and develop
              relationship with one’s own accumulated patterns of reactive habits, can be a great aid on the path to inner
              freedom.
            </p>
            <p>
              Ashtanga Yoga, as taught by Sri K Pattabhi Jois of Mysore, India for 70 years, is an asana-based practice that
              coordinates deep breathing with flowing movements into and out of bodily postures in a particular sequence.
              When body, breath and mind are all aligned correctly in these movements, bandha (a dynamic balance of opposing
              forces) and meditative focus are experienced, and a very deep internal transformation occurs. There are six
              sequences or series in the Ashtanga system which gradually take one on a progressive journey of restructuring
              of the body, nervous system and mind.
            </p>
            <p>
              With long term practice, strength and flexibility are developed and internal blockages, which contribute to
              chronic physical and mental tensions, are gradually removed. One becomes more centered, aligned and balanced at
              all levels of being and one’s relationship with oneself and the world becomes much deeper, authentic and
              functional.
            </p>
            <p>
              I teach the sequences of Ashtanga in accordance with the standard being taught by Sharath Jois in Mysore,
              India. I am dedicated to the traditional system, but also careful to place the well being of the individual
              above the physical dogma and ideology of the system. I have years of experience in working with practitioners
              who have various types of injuries, health conditions, or start the practice later in life and I make this
              practice accessible to people of all ages and states of health.
            </p>
          </Reveal>
        </div>
      </section>

      <Gallery images={asanas} label="Photographs of Iain’s practice" mosaic />

      <Closing
        tone="canvas"
        title="Practice with Iain in Ubud"
        primary={{ href: "/morning-class-schedule", label: "Schedule & tuition" }}
        secondary={{ href: `mailto:${site.email}`, label: "Email Iain" }}
      >
        <p>Daily Mysore style practice at Gayatri, Sunday to Thursday, with led primary on Fridays.</p>
      </Closing>
    </>
  );
}
