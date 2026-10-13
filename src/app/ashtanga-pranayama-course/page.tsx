import type { Metadata } from "next";
import { CourseAbout, CourseIntro, FeeTable, RegisterLinks, SessionPair, WeeklyTimetable } from "@/components/courses/CourseParts";
import { Reveal } from "@/components/motion/Motion";
import { AnyLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { Closing, SectionTitle } from "@/components/ui/sections";
import { pranayamaCourse as course, upcomingOptions } from "@/content/courses";
import { mailto, site } from "@/lib/site";
import { getBaliToday } from "@/lib/today";

export const metadata: Metadata = {
  title: "Breath, Bandha & Pranayama Course",
  description:
    "A one or two week course in Ubud with Iain Grysak: daily Mysore practice plus workshops in ujjayi and viloma breathing, bandha, and the Ashtanga pranayama sequences.",
  alternates: { canonical: "/ashtanga-pranayama-course" },
};

export default async function PranayamaCoursePage() {
  const { iso: today } = await getBaliToday();
  const datesAnnounced = upcomingOptions(course, today).length > 0;

  return (
    <>
      <CourseIntro
        course={course}
        today={today}
        image={{ src: "2020/03/pranayama.jpg", alt: "A practitioner seated in lotus for pranayama beside an open window", position: "50% 40%" }}
      />

      <CourseAbout>
        <p>
          The vinyasa system of Ashtanga Yoga practice involves a flowing sequence of coordinated movements of body and
          breath. As one’s practice deepens and matures, the primacy of the breath work in this system begins to emerge.
        </p>
        <p>
          An advanced practitioner, floating with grace and seeming ease through advanced and strenuous asanas and vinyasas
          will often cite the breath as the key to his or her mastery of the practice. At this stage, the practice truly
          becomes a moving meditation, with breath and internal form as the main object of meditation.
        </p>
        <p>
          Yet, few practitioners are able to harness the potential of the breath in their practice. Even fewer practitioners
          develop a pranayama practice. This is partly due to a lack of opportunity for in-depth instruction and practice.
          There are very few teachers who have the level of experience required to teach breathing and pranayama in an
          effective way.
        </p>
        <p>
          This course is a unique opportunity to receive instruction and guided practice in ujjayi and viloma breathing and
          the Ashtanga pranayama sequences that Sri K Pattabhi Jois taught to his students in the 1990s. Participants will
          learn how the energetic pattern of bandha, the movement of breath and the movement of the body inform one another
          reciprocally in the core alignment of the Ashtanga practice. By the end of the course, participants will also have
          a separate pranayama practice that they can take away and continue with on a long-term basis.
        </p>
      </CourseAbout>

      <SessionPair
        sessions={[
          {
            title: "Morning sessions",
            meta: "Sunday – Friday | 6 sessions per week",
            body: (
              <p>
                There will be six morning sessions per week consisting of traditional Mysore style practice on
                Sunday-Thursday and a led primary series on Friday. These sessions begin at 6:30 am.
              </p>
            ),
          },
          {
            title: "Workshop sessions",
            meta: "Monday – Thursday | 4 sessions per week",
            body: (
              <>
                <p>
                  These sessions will involve non strenuous exercises to help deepen our understanding of the energetic
                  movement of bandha, which informs the movements of the breath and the body from the inside. This will evolve
                  into a structured pranayama practice over the duration of the course.
                </p>
                <p>
                  <strong className="text-on-night">Week one</strong> will focus on learning how to cultivate full and deep
                  breathing, which is uninhibited and free flowing. This is an absolute prerequisite to attempting to practice
                  stronger pranayama exercises involving kumbhaka (holding the breath internally or externally). If one
                  attempts to practice kumbhaka before mastering deep and free breathing, the result will be ineffective and
                  tension inducing. We will also examine the connection between the shape of the breath within the body and
                  the shape of the energetic pattern of bandha. The first week is open to anyone who wishes to deepen their
                  understanding of the internal form and energetic dynamics of bandha and breath within the Ashtanga practice.
                </p>
                <p>
                  <strong className="text-on-night">Week two</strong> will introduce some of the pranayama sequences that Sri
                  K Pattabhi Jois taught to practitioners during the 1990s. I learned these pranayama sequences from my late
                  teacher Rolf Naujokat and they have constituted my daily pranayama practice since the year 2008. These
                  pranayama sequences are challenging and some of them may not be suitable for inexperienced practitioners.
                  Anyone who has completed the first week is welcome to continue with the second week. Even if one is not
                  ready to practice all of the sequences at present, they can be learned now and put aside until one has
                  developed the capacity to attempt them in the future.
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
            intro={<p>Daily morning Mysore style practice is required for the duration of the pranayama course.</p>}
            className="lg:col-span-4"
          />
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <WeeklyTimetable
              groups={[
                {
                  title: "Mysore style Ashtanga practice",
                  rows: [
                    { days: "Sunday – Thursday", time: "6:30 am – Mysore style practice" },
                    { days: "Friday", time: "6:30 am – Led Primary Series" },
                  ],
                },
                {
                  title: "Workshop instruction and practice",
                  rows: [
                    { days: "Monday, Tuesday, Wednesday, Thursday", time: "8:30 – 10 am (week one)" },
                    { days: "Sunday, Tuesday, Wednesday, Thursday", time: "8:30 – 9:30 am (week two)*" },
                  ],
                },
              ]}
              footnote={
                datesAnnounced && (
                  <p>*Monday, November 9 is a moon day, so the workshop session will be held on Sunday, November 8 for week two.</p>
                )
              }
            />
            <p className="mt-10">
              All classes are held at the yoga shala at{" "}
              <AnyLink href={site.venue.mapsUrl} className="link-line">
                Gayatri, Ubud, Bali
              </AnyLink>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Who should join and accommodation" className="wrap">
        <div className="hairline grid gap-12 border-t py-[var(--space-block-sm)] lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <h2 className="text-t3">Who should join</h2>
            <div className="muted copy mt-5">
              <p>This course is open to all levels of practitioner, including beginners.</p>
              <p>Daily Mysore style Ashtanga practice for the duration of the course is required.</p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
            <h2 className="text-t3">Accommodation</h2>
            <p className="muted mt-5">
              This is a non-residential course. Participants are responsible for finding their own accommodation in Ubud.
              There are a variety of options to suit all budgets and styles.{" "}
              <AnyLink href={site.venue.website} className="link-line text-ink">
                Gayatri
              </AnyLink>
              , where our yoga shala is located, provides a peaceful and convenient option and is highly recommended. Booking
              of rooms at Gayatri should be made directly with the hotel itself.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="tuition-title" className="split split-left hairline border-t">
        <div className="split-media">
          <Photo
            src="2020/03/ashtanga-pranayama-courses.jpg"
            alt="A full shala of students sitting in meditation at the start of a course session"
            ratio="fill"
            motion="parallax"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="lg:sticky lg:top-0 lg:max-h-svh"
          />
        </div>
        <Reveal className="split-text">
          <div className="max-w-[34rem]">
            <SectionTitle id="tuition-title" eyebrow="Indonesian rupiah" title="Tuition" intro={<p>A deposit of rp 1 000 000 is required with registration.</p>} />
            <div className="mt-12 space-y-12">
              <div>
                <h3 className="text-t3">Morning Mysore pass holders</h3>
                <p className="muted mt-2 mb-6 text-fine">Workshop sessions for those who already hold a Mysore class pass.</p>
                <FeeTable
                  caption="Workshop sessions"
                  rows={[
                    { label: "2 weeks", fee: "rp 5 500 000", emphasis: true },
                    { label: "1 week", fee: "rp 3 000 000", emphasis: true },
                  ]}
                />
              </div>
              <div>
                <h3 className="text-t3">Non Mysore pass holders</h3>
                <p className="muted mt-2 mb-6 text-fine">For those who don’t already have a morning Mysore pass.</p>
                <FeeTable
                  caption="Morning Mysore + workshop sessions"
                  rows={[
                    { label: "2 weeks", fee: "rp 7 000 000", emphasis: true },
                    { label: "1 week", fee: "rp 4 000 000", emphasis: true },
                  ]}
                />
              </div>
              <RegisterLinks course={course} />
            </div>
          </div>
        </Reveal>
      </section>

      <Closing
        title="Register by email"
        primary={{ href: mailto(site.email, `${course.title}: registration`), label: "Email Iain to register" }}
        secondary={{ href: "/ashtanga-immersion-course", label: "See the Immersion course" }}
      >
        <p>Write to {site.email} with the option you’d like (one or two weeks) and whether you hold a Mysore pass.</p>
      </Closing>
    </>
  );
}
