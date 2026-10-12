import Link from "next/link";
import type { Metadata } from "next";
import { VideoGrid } from "@/components/media/VideoGrid";
import { CtaBand } from "@/components/ui/blocks";
import { PageHeader } from "@/components/ui/headings";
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
      <PageHeader kicker="Media" title="Instructional Videos" lede={instructionalIntro} />

      {!INSTRUCTIONAL_VIDEOS_AVAILABLE && (
        <div className="container-site">
          <div role="note" className="max-w-3xl border-l-2 border-ochre bg-paper-raised px-6 py-5">
            <p className="font-semibold">These videos are currently unavailable on YouTube.</p>
            <p className="mt-2 text-ink-soft">
              The recordings listed below have been removed from or made private on YouTube, so they can’t be played here
              at the moment. The{" "}
              <Link href="/practice-videos" className="link-quiet text-ink">
                practice videos
              </Link>{" "}
              are still available. If you’re looking for help with a particular posture,{" "}
              <a href={mailto(site.email, "Instructional videos")} className="link-quiet text-ink">
                write to Iain
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="container-site section-tight space-y-16">
        {instructionalGroups.map((group) => (
          <section key={group.title} aria-labelledby={`${group.title}-h`.replace(/\s+/g, "-")}>
            <h2 id={`${group.title}-h`.replace(/\s+/g, "-")} className="text-h3 border-b border-line pb-4">
              {group.title}
            </h2>
            {INSTRUCTIONAL_VIDEOS_AVAILABLE ? (
              <div className="mt-8">
                <VideoGrid videos={group.videos} headingLevel="h3" />
              </div>
            ) : (
              <ul className="mt-6 columns-1 gap-10 sm:columns-2 lg:columns-3">
                {group.videos.map((v) => (
                  <li key={v.id} className="break-inside-avoid border-b border-line py-3 text-ink-soft">
                    {v.title}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <CtaBand
        tone="paper"
        title="Learn postures in the Mysore room"
        primary={{ href: "/morning-mysore-practice", label: "Morning Mysore practice" }}
        secondary={{ href: "/practice-videos", label: "Practice videos" }}
      >
        <p>New postures are taught one at a time, when the teacher sees that you are ready.</p>
      </CtaBand>
    </>
  );
}
