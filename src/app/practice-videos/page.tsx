import type { Metadata } from "next";
import { VideoGrid } from "@/components/media/VideoGrid";
import { InPageNav } from "@/components/ui/blocks";
import { PageHeader } from "@/components/ui/headings";
import { ArrowLink } from "@/components/ui/links";
import { practiceCollections } from "@/content/videos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Practice Videos",
  description:
    "Unedited clips from Iain Grysak’s early morning Ashtanga practice in Bali (2016) and Istanbul (2013): intermediate, third and fourth series.",
  alternates: { canonical: "/practice-videos" },
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function PracticeVideosPage() {
  return (
    <>
      <PageHeader
        kicker="Media"
        title="Practice Videos"
        lede="Clips from real practice sessions, shot in the early morning before teaching. Unedited and unrehearsed."
      >
        <div className="mt-8">
          <ArrowLink href={site.youtubeChannel}>Subscribe to the YouTube channel</ArrowLink>
        </div>
      </PageHeader>
      <InPageNav items={practiceCollections.map((c) => ({ id: slug(c.title), label: c.title }))} />

      {practiceCollections.map((collection, i) => (
        <section
          key={collection.title}
          id={slug(collection.title)}
          aria-labelledby={`${slug(collection.title)}-title`}
          className={`section ${i % 2 ? "bg-paper-deep/60" : ""}`}
        >
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
                <h2 id={`${slug(collection.title)}-title`} className="text-h2">
                  {collection.title}
                </h2>
                <div className="mt-6 space-y-4 text-ink-soft">
                  {collection.intro.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-16 lg:col-span-8">
              {collection.groups.map((group) => (
                <div key={group.title}>
                  <h3 className="label mb-6 border-b border-line pb-3 text-ochre">{group.title}</h3>
                  <VideoGrid videos={group.videos} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
