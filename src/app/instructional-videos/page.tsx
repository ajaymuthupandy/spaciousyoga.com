import Link from "next/link";
import type { Metadata } from "next";
import { VideoGrid } from "@/components/media/VideoGrid";
import { Reveal } from "@/components/motion/Motion";
import { Closing, PageIntro } from "@/components/ui/sections";
import { INSTRUCTIONAL_VIDEOS_AVAILABLE, instructionalGroups, instructionalIntro } from "@/content/videos";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Instructional Videos",
  description:
    "Posture demonstrations and mini workshops from Iain Grysak, filmed with anatomy teacher Stu Girling: primary and intermediate series postures, jump throughs, forward bends and dropbacks.",
  alternates: { canonical: "/instructional-videos" },
};

export default function InstructionalVideosPage() {
  return (
    <>
      <PageIntro eyebrow="Media" title="Instructional Videos" lede={instructionalIntro} />

      {!INSTRUCTIONAL_VIDEOS_AVAILABLE && (
        <div className="wrap pt-[var(--space-block-sm)]">
          <div role="note" className="tone-stone mx-auto max-w-[48rem] border-l border-sindoor px-8 py-7">
            <p className="font-medium">These videos are currently unavailable on YouTube.</p>
            <p className="muted mt-2">
              The recordings listed below have been removed from or made private on YouTube, so they can’t be played here at
              the moment. The{" "}
              <Link href="/practice-videos" className="link-line text-ink">
                practice videos
              </Link>{" "}
              are still available. If you’re looking for help with a particular posture,{" "}
              <a href={mailto(site.email, "Instructional videos")} className="link-line text-ink">
                write to Iain
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="wrap block-y-sm space-y-20">
        {instructionalGroups.map((group) => {
          const id = `${group.title}-h`.replace(/\s+/g, "-");
          return (
            <Reveal as="section" key={group.title} aria-labelledby={id}>
              <h2 id={id} className="hairline border-b pb-5 text-t2">
                {group.title}
              </h2>
              {INSTRUCTIONAL_VIDEOS_AVAILABLE ? (
                <div className="mt-10">
                  <VideoGrid videos={group.videos} headingLevel="h3" />
                </div>
              ) : (
                <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                  {group.videos.map((v) => (
                    <li key={v.id} className="hairline muted border-b py-4">
                      {v.title}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          );
        })}
      </div>

      <Closing
        tone="stone"
        title="Learn postures in the Mysore room"
        primary={{ href: "/morning-mysore-practice", label: "Morning Mysore practice" }}
        secondary={{ href: "/practice-videos", label: "Practice videos" }}
      >
        <p>New postures are taught one at a time, when the teacher sees that you are ready.</p>
      </Closing>
    </>
  );
}
