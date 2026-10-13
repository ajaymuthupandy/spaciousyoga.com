import type { Metadata } from "next";
import { VideoGrid } from "@/components/media/VideoGrid";
import { Reveal } from "@/components/motion/Motion";
import { CtaLink } from "@/components/ui/links";
import { Jump, PageIntro } from "@/components/ui/sections";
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
      <PageIntro
        eyebrow="Media"
        title="Practice Videos"
        lede="Clips from real practice sessions, shot in the early morning before teaching. Unedited and unrehearsed."
      >
        <div className="mt-8">
          <CtaLink href={site.youtubeChannel}>Subscribe to the YouTube channel</CtaLink>
        </div>
      </PageIntro>
      <Jump items={practiceCollections.map((c) => ({ id: slug(c.title), label: c.title }))} />

      {practiceCollections.map((collection, i) => (
        <section
          key={collection.title}
          id={slug(collection.title)}
          aria-labelledby={`${slug(collection.title)}-title`}
          className={i > 0 ? "hairline border-t" : ""}
        >
          <div className="wrap block-y grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
                <h2 id={`${slug(collection.title)}-title`} className="text-t2">
                  {collection.title}
                </h2>
                <div className="muted copy mt-6">
                  {collection.intro.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-20 lg:col-span-8">
              {collection.groups.map((group) => (
                <Reveal key={group.title}>
                  <h3 className="hairline mb-8 border-b pb-4 text-t3">{group.title}</h3>
                  <VideoGrid videos={group.videos} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
