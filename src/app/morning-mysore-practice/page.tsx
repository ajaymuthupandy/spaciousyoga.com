import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Gallery } from "@/components/media/Gallery";
import { Reveal, WordReveal } from "@/components/motion/Motion";
import { CtaLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { Closing, Jump, PageIntro, RuledRows, SectionTitle } from "@/components/ui/sections";
import { wpImage } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Morning Mysore Practice",
  description:
    "How Mysore style Ashtanga is taught at Spacious Yoga in Ubud: individual guidance in a silent room, led primary on Fridays, why daily practice matters, and practice guidelines.",
  alternates: { canonical: "/morning-mysore-practice" },
};

const classes = [
  {
    title: "Mysore-style",
    when: "Sunday – Thursday, from 6:30 am",
    photo: "2020/03/spacious-yoga-shala-teaching.jpg",
    alt: "Teaching in the Spacious Yoga shala: a student is assisted in a standing balance while others practise",
    body: "In this style of class each individual practices the Ashtanga sequence independently according to their own level and natural pace. The instructor monitors the room and gives each student one-on-one guidance in the form of physical adjustments in the postures to correct alignment or experience the posture more fully. New postures are taught when the teacher sees that student is ready. The room is generally silent, except for the sound of ujjayi breathing, however verbal instruction or advice may be given when needed. These classes are true “all level” classes where everyone from a complete beginner to very advanced receive support and instruction pertaining to their own level.",
  },
  {
    title: "Led Primary Series classes",
    when: "Friday, 6:30 am",
    photo: "2020/03/yogashala.jpg",
    alt: "A full shala folding forward together in a seated posture during a led class",
    body: "Led classes involve the teacher verbally guiding the entire class through the primary series as a group. Students who have not yet learned the entire primary series are encouraged to attend the class and simply practice as much of the sequence as they have been taught. It is also an “all level” class.",
  },
];

const guidelines = [
  {
    title: "Introduce yourself on your first day",
    body: "If it is your first class with me, please introduce yourself to me before you start. Let me know if you have any injuries or health conditions. You can also let me know where you are from, who you usually practice with and what your usual practice is. Let me know how long you will be practicing with me for.",
  },
  {
    title: "Primary Series only on day one",
    body: "If your usual practice is more than Primary Series, please practice Primary Series only on your first day with me. Then, move on in collaboration with me after that.",
  },
  {
    title: "If you haven’t learned all of Primary",
    body: "If you have not learned all of Primary Series from a qualified teacher, then let me know. I’ll work with you to see how far in the series you should be practicing.",
  },
  {
    title: "Keep to the sequence as taught in Mysore",
    body: "Please practice the series as it is currently being taught in Mysore by Sharath. Do not skip or add postures in the sequence. Stay with the standard vinyasa count. If you need to modify the sequence due to injury or other reasons, please collaborate with me on this.",
  },
  {
    title: "Come clean, without scents",
    body: "Please be sure you have bathed in the last 24 hours before coming to class. Also please avoid wearing any perfumes or strong scents (natural or otherwise). As the body heats up and detoxifies during practice, smells become amplified in the room. Your fellow practitioners will appreciate your cleanliness.",
  },
  {
    title: "Tell me about pain or strain",
    body: "If you continually experience pain in a particular area, develop chronic strain, fatigue, or any other kind of debilitating effects, please discuss this with me. It is possible that your practice may need to be modified or your alignment checked more closely. I am here to help!",
  },
  {
    title: "Rest during menstruation",
    body: "Female practitioners should always take the first 1-3 days of their menstrual cycle as a rest from regular practice. Gentle stretching and breathing can be done and practitioners are welcome to come to the Mysore room to do this. Otherwise staying home and resting is suggested.",
  },
];

const gallery = [
  { path: "2020/03/iain-with-rolf-naujokat.jpg", alt: "Black and white photo: Iain Grysak practising with Rolf Naujokat" },
  { path: "2020/03/mysore-style-in-goa.jpg", alt: "Black and white photo: a Mysore style room in Goa" },
  { path: "2020/03/bali-spirits.jpg", alt: "A moss-covered Balinese stone guardian carving" },
  { path: "2020/03/bali-spirits-2.jpg", alt: "Stone statue of a bearded sage with palms joined, at a Balinese shrine" },
].map((g) => ({ ...wpImage(g.path), alt: g.alt }));

const stickyTop = "lg:sticky lg:top-[calc(var(--header-h)+3rem)]";

/** One part of the essay: its heading holds its place on the left while the text runs on the right. */
function EssayPart({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="hairline grid gap-6 border-t pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
      <div className="lg:col-span-5">
        <h3 className={`max-w-[16ch] font-display text-t3 ${stickyTop}`}>{title}</h3>
      </div>
      <Reveal className="rich max-w-[40rem] lg:col-span-7">{children}</Reveal>
    </div>
  );
}

export default function MorningMysorePracticePage() {
  return (
    <>
      <PageIntro
        title="Morning Mysore Practice"
        lede="Mysore-style yoga is the backbone and heart of Ashtanga practice."
        image={{
          src: "2020/03/shala-Tania-catching.jpg",
          alt: "A teacher supporting a student in a deep backbend while others practise around them",
          position: "50% 35%",
        }}
      />
      <Jump
        items={[
          { id: "classes", label: "Mysore & led classes" },
          { id: "benefits", label: "The benefits of learning Mysore-style" },
          { id: "guidelines", label: "Practice guidelines" },
        ]}
      />

      {/* The two classes as an even pair, like the teachers on the home page. Subgrid rows keep them level. */}
      <section id="classes" aria-labelledby="classes-title" className="wrap block-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionTitle id="classes-title" title="Mysore style and led classes" className="lg:col-span-5" />
          <p className="muted text-intro max-w-[40ch] lg:col-span-7">
            Every morning at {site.venue.name}, in Ubud. Both are open to every level.
          </p>
        </div>
        <Reveal stagger className="mt-stack grid gap-y-14 md:grid-cols-2 md:gap-x-8 md:gap-y-0">
          {classes.map((c) => (
            <article key={c.title} className="grid content-start md:row-span-3 md:grid-rows-subgrid">
              <Photo src={c.photo} alt={c.alt} ratio="4 / 3" sizes="(min-width: 1440px) 640px, (min-width: 768px) 46vw, 100vw" />
              <div className="mt-6">
                <p className="text-fine text-sindoor">{c.when}</p>
                <h3 className="mt-1 text-t2">{c.title}</h3>
              </div>
              <p className="muted mt-4 max-w-[60ch]">{c.body}</p>
            </article>
          ))}
        </Reveal>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-2">
          <CtaLink href="/morning-class-schedule">Schedule, tuition & first day</CtaLink>
          <CtaLink href={site.venue.mapsUrl}>Find {site.venue.name}</CtaLink>
        </div>
      </section>

      {/* The essay sits on the page grid: each heading on the left, its text on the right. */}
      <section id="benefits" aria-labelledby="benefits-title" className="wrap block-y">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionTitle id="benefits-title" title="The benefits of learning Mysore-style" className={stickyTop} />
          </div>
          <Reveal className="rich max-w-[40rem] lg:col-span-7">
            <p>
              In order to experience the maximum benefits of this practice, one should ideally commit to practicing the
              sequence that their teacher has prescribed to them five to six days per week, taking Saturdays and the New and
              Full Moon days as rest. While it is not an absolute requirement to attend class every day, it will provide the
              most benefit. As a minimum, one should try to commit to at least 3-4 days per week of practice in the
              beginning.
            </p>
            <p>
              On top of the prescription of daily or regular practice, new students are also sometimes daunted by the fact
              that the sequence practiced is the exact same every day and students are expected to learn how to remember and
              practice the sequence independently.
            </p>
            <p>
              Some wonder why they should come to class, when they could just practice the same thing independently every
              day at home for free.
            </p>
          </Reveal>
        </div>
        <div className="mt-stack">
          <EssayPart title="Why learn in a Mysore room">
            <p>
              There are numerous benefits to this form of learning, which have been lost in the modern trend of practicing
              yoga by attending various styles of verbally led classes at various times.
            </p>
            <p>
              The Ashtanga Vinyasa method is particularly deep and powerful, and the Mysore method is the safest and most
              sustainable way to learn and integrate it because it enables the student to learn one posture at a time on an
              individual basis. In this way each student can progress at their own pace, learning the particularities of the
              sequence and postures in a way that suits their own body and mind.
            </p>
            <p>
              An experienced teacher of this method will apply different teaching techniques to different students,
              depending on their individual nature. Each student receives maximum benefit from the system in this way.
              Students develop independence and self-reliance while at the same time also developing their own unique long
              term relationship with the guiding teacher. This style of learning is meant to be a long term commitment on the
              part of both teacher and student.
            </p>
          </EssayPart>
        </div>
      </section>

      {/* The essay's central line on a night band, beside the teacher watching over the room. */}
      <div className="tone-night">
        <div className="wrap block-y grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Photo
            src="2020/03/iain-b.jpg"
            alt="Iain Grysak seated on a window ledge, watching over the Mysore room"
            ratio="4 / 5"
            position="50% 40%"
            motion="parallax"
            sizes="(min-width: 1440px) 520px, (min-width: 1024px) 38vw, 100vw"
            className="lg:col-span-5"
          />
          {/* Repeats a line from the essay, so it is hidden from screen readers. */}
          <div aria-hidden="true" className="lg:col-span-6 lg:col-start-7">
            <WordReveal
              className="text-statement max-w-[24ch] font-display"
              text="“In this way, slowly but surely the Ashtanga sequence reshapes the student, one step at a time.”"
            />
            <Reveal className="mt-10">
              <span className="block h-px w-14 bg-sindoor-light" />
              <p className="muted mt-5 text-fine">Iain Grysak</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="wrap block-y space-y-16">
        <EssayPart title="How the sequence reshapes you">
          <p>
            The Ashtanga sequences are designed to restructure the body, nerves and mind in a systematic way. Each posture
            and vinyasa sequence has its own effect. When practiced every day, this sequence will effect a change on the
            very structure and framework of the body/mind. Over time, and when the practitioner does this daily, the new
            body/mind structure that emerges will stabilize.
          </p>
          <p>
            When the teacher sees that each student is ready to integrate a new posture, then a new posture is given. In
            this way, slowly but surely the Ashtanga sequence reshapes the student, one step at a time.
          </p>
          <p>
            It is important to have an experienced teacher monitor and direct this process. An over-eager student may try
            to bite off more than they can chew. Too many inputs all at once can overwhelm the body/mind and instead of
            shifting in a stable way, it can break down. Other students may be hesitant to try new things and will need the
            teacher to guide them forward to experience the benefits that they are ready for. A good teacher will be able to
            see the student’s current capacity to integrate, and will direct the process accordingly.
          </p>
        </EssayPart>
        <EssayPart title="Why daily practice">
          <p>
            Daily practice is ideal. The restructuring effects of the practice are competing against deeply ingrained
            negative habit patterns in the body/mind. Daily application is necessary for the new patterns to take root and
            eventually eradicate the old, unhealthy patterns.
          </p>
          <p>
            Daily practice of the same sequence independently and silently also has a very positive effect of
            concentrating and focusing the mind. Yoga practice then becomes a tool to help remove distraction from our
            lives, instead of increasing it – as the modern trend of spontaneous practice in different styles of
            creatively imagined sequences designed to entertain the student tends to do.
          </p>
          {/* Pull quote repeats the text above, so it is hidden from screen readers. */}
          <blockquote aria-hidden="true" className="my-12">
            Yoga practice then becomes a tool to help remove distraction from our lives, instead of increasing it.
          </blockquote>
          <p>
            This style of learning suits those who wish to truly undertake a deep and long-term exploration of the layers
            of body, breath and mind via commitment to systematic process and method. For the dedicated practitioner,
            Mysore style Ashtanga gradually reveals and transforms all the physical and mental tendencies lying below the
            surface of conscious awareness, rather than providing yet another form of distracted entertainment. This is
            deeply challenging, and even more deeply rewarding to one who undertakes the journey.
          </p>
          <p className="font-medium">Iain Grysak</p>
        </EssayPart>
      </div>

      <section id="guidelines" aria-labelledby="guidelines-title" className="wrap block-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionTitle id="guidelines-title" title="Practice guidelines" className="lg:col-span-5" />
          <p className="muted text-intro max-w-[40ch] lg:col-span-7">Please read these before your first morning in the shala.</p>
        </div>
        <div className="mt-stack">
          <RuledRows items={guidelines} numbered />
        </div>
      </section>

      <Gallery images={gallery} label="Photographs of practice in Goa and Bali" columns={4} ratio="475 / 600" />

      <Closing
        title="Ready for your first morning?"
        primary={{ href: "/morning-class-schedule", label: "Schedule, tuition & first day" }}
        secondary={{ href: "/iain-grysak#teachingstyle", label: "How Iain teaches" }}
      >
        <p>Email Iain 12 to 48 hours before you arrive, and he’ll let you know what time to come on your first day.</p>
      </Closing>
    </>
  );
}
