import Link from "next/link";
import type { Metadata } from "next";
import { CourseAbout, CourseIntro, FeeTable, RegisterLinks, SessionPair, WeeklyTimetable } from "@/components/courses/CourseParts";
import { Reveal } from "@/components/motion/Motion";
import { Closing, SectionTitle } from "@/components/ui/sections";
import { immersionCourse as course } from "@/content/courses";
import { mailto, site } from "@/lib/site";
import { getBaliToday } from "@/lib/today";

export const metadata: Metadata = {
  title: "Ashtanga Immersion Course",
  description:
    "A two or four week Ashtanga immersion in Ubud with Iain Grysak: daily Mysore practice, afternoon bandha and pranayama sessions, and discussion of yoga and Buddhist philosophy.",
  alternates: { canonical: "/ashtanga-immersion-course" },
};

export default async function ImmersionCoursePage() {
  const { iso: today } = await getBaliToday();

  return (
    <>
      <CourseIntro
        course={course}
        today={today}
        image={{ src: "2020/03/iain-with-students-2.jpg", alt: "Course participants seated on their mats facing the front of the shala", position: "50% 50%" }}
      />

      <CourseAbout>
        <p>
          This 2 or 4 week course is designed to deepen practitioners’ experiential understanding of the internal threads of
          sensation, breath and bandha and how this experience relates to yoga philosophy and our everyday lives.
        </p>
        <p>
          When practicing with awareness of these internal threads, a deeper layer of intuitive intelligence gradually
          awakens and guides the experience of a mature practitioner. This intuitive intelligence not only informs our
          practice, but also every experience of our lives. A deep immersion into daily morning and afternoon practice of
          asana and pranayama will help bring practitioners towards this experience.
        </p>
        <p>
          The theme of “authentic practice” will be used to draw together the asana, pranayama and philosophy into a unified
          process which deepens our relationship with ourselves and our practices through the field of felt experience and
          sensation.
        </p>
        <p>
          Those who have time are encouraged to register for the 4 week option, as this will give the deepest understanding
          and integration of the course material. Those who cannot commit to 4 weeks due to time constraints are welcome to
          register for the 2 week option.
        </p>
      </CourseAbout>

      <SessionPair
        sessions={[
          {
            title: "Morning sessions",
            meta: "Sunday – Thursday | 6 sessions per week",
            body: (
              <p>
                There will be six morning sessions per week consisting of traditional Mysore style practice on
                Sunday-Thursdays and a led primary series on Fridays.
              </p>
            ),
          },
          {
            title: "Afternoon sessions",
            meta: "Monday – Thursday | 4 sessions per week",
            body: (
              <>
                <p>
                  There will be 4 afternoon sessions per week on Monday-Thursdays. We will practice non strenuous exercises to
                  help deepen our understanding of the energetic movement of bandha which informs the movements of the breath
                  and the body from the inside. This will evolve into a structured pranayama practice over the duration of the
                  course. The afternoon sessions are structured to complement the morning Mysore practice.
                </p>
                <p>
                  Afternoon sessions will also include time for discussion where we will look more deeply at the links
                  between asana, pranayama, lifestyle, philosophy and the intentional state of self-observation to each
                  moment of our daily life. In order to facilitate this inquiry, we will examine the traditional teachings of
                  Patanjali, the Buddha and the modern Ashtanga Vinyasa system.
                </p>
                <p>
                  We will attempt to understand the core essence of these teachings, while removing the dross of
                  authoritarian dogma and ideology which can distract practitioners from the essence. We’ll move towards
                  practice becoming a continuous and contiguous process into the nature of ourselves and our relationship to
                  the world. This is the full immersion that a long term practitioner gradually integrates with their entire
                  life. Participants will be encouraged to submit questions or topics that they wish to delve into in these
                  sessions.
                </p>
              </>
            ),
          },
        ]}
      />

      <section aria-labelledby="schedule-title" className="wrap block-y">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <SectionTitle
            id="schedule-title"
            eyebrow="Schedule details"
            title="Weekly schedule"
            intro={<p>Next course dates to be announced.</p>}
            className="lg:col-span-4"
          />
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <WeeklyTimetable
              groups={[
                {
                  title: "Mornings",
                  rows: [
                    { days: "Sunday – Thursday", time: "6:30 – 9:30 am – Mysore style practice" },
                    { days: "Friday", time: "7 – 9 am – Led Primary Series" },
                  ],
                },
                {
                  title: "Afternoons",
                  rows: [{ days: "Monday – Thursday", time: "10:00 am – 12:30 pm: Discussion and Pranayama" }],
                },
              ]}
            />
            <p className="muted mt-10 border-l border-sindoor pl-6">
              The previous Immersion was held at The Seeds of Life Raw Food Cafe and Tonic Bar, Jalan Goutama, Ubud. Daily
              classes now take place at Gayatri. Please check the venue for the next course with Iain.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Who should join, accommodation and meals" className="wrap">
        <div className="hairline grid gap-12 border-t py-[var(--space-block-sm)] lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <h2 id="who-title" className="text-t3">
              Who should join
            </h2>
            <div className="muted copy mt-5">
              <p>
                This course is open to practitioners of all levels, including beginners. Everyone will gain insight and input
                into their own personal practice, no matter what stage they are currently at.
              </p>
              <p>
                The course requires a significant investment of time, awareness and energy. If you are interested, please
                consider whether you have the time and energy to commit to the intensive daily program.
              </p>
              <p>
                A basic understanding of how to practice Mysore style in the traditional Ashtanga Vinyasa system is
                recommended. Those with no experience in the Ashtanga system who are very keen to join, should contact Iain to
                discuss their options. As with all Ashtanga practice, individual guidance will be given to all levels, from
                beginner to very experienced.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
            <h2 className="text-t3">Accommodation and meals</h2>
            <div className="muted copy mt-5">
              <p>
                This is a non-residential course. Participants are responsible for finding their own accommodation in Ubud.
                There are a variety of options to suit all budgets and styles. See the{" "}
                <Link href="/resources#accommodation" className="text-ink">
                  Ubud accommodation notes
                </Link>
                .
              </p>
              <p>
                Participants are responsible for their own meals. There are plenty of restaurants serving healthy food in
                Ubud. Participants who rent a house with kitchen facilities can also self cater with the abundant fresh and
                organic locally grown food.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="tuition-title" className="hairline border-t">
        <div className="wrap block-y grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionTitle id="tuition-title" eyebrow="Indonesian rupiah" title="Tuition" intro={<p>Deposit with registration: rp 2 650 000</p>} />
            <p className="muted mt-6 text-fine">Prices as last published. Please confirm current tuition with Iain when you register.</p>
          </div>
          <Reveal className="grid gap-12 sm:grid-cols-2 sm:gap-8 lg:col-span-7 lg:col-start-6">
            <FeeTable
              caption="4 weeks"
              rows={[
                { label: "Full price", fee: "rp 14 550 000" },
                { label: "Early registration", fee: "rp 13 100 000" },
                { label: "Early registration, regular students*", fee: "rp 11 600 000", emphasis: true },
              ]}
            />
            <FeeTable
              caption="2 weeks"
              rows={[
                { label: "Full price", fee: "rp 9 700 000" },
                { label: "Early registration", fee: "rp 8 600 000" },
                { label: "Early registration, regular students*", fee: "rp 7 500 000", emphasis: true },
              ]}
            />
            <p className="muted text-fine sm:col-span-2">
              *Regular students must purchase at least two additional months of Mysore practice with Iain to qualify for the
              special price.
            </p>
            <div className="sm:col-span-2">
              <RegisterLinks course={course} />
            </div>
          </Reveal>
        </div>
      </section>

      <Closing
        title="Interested in the next Immersion?"
        primary={{ href: mailto(site.email, `${course.title}: next dates`), label: "Ask Iain about dates" }}
        secondary={{ href: "/ashtanga-pranayama-course", label: "Breath, Bandha & Pranayama" }}
      >
        <p>The newsletter carries Iain’s teaching schedule, or you can write to him directly.</p>
      </Closing>
    </>
  );
}
