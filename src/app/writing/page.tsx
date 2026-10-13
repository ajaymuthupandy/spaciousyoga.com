import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Motion";
import { CtaLink } from "@/components/ui/links";
import { PageIntro } from "@/components/ui/sections";
import { PostLink } from "@/components/writing/PostLink";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Essays by Iain Grysak on Mysore style Ashtanga, bandha and breath, embodiment, animism and systems thinking, and reflections from practice with Sharath Jois in Mysore.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  const posts = getAllPosts();
  const [lead, ...rest] = posts;
  const byYear = rest.reduce<Record<string, typeof rest>>((acc, post) => {
    const year = post.date.slice(0, 4);
    (acc[year] ??= []).push(post);
    return acc;
  }, {});
  const years = Object.keys(byYear).sort((a, b) => b.localeCompare(a));

  return (
    <>
      <PageIntro
        eyebrow={`${posts.length} essays, 2014 – ${lead.date.slice(0, 4)}`}
        title="Writing"
        lede="Reflections on practice, bandha and breath, embodiment and the non-human world, and trips to Mysore."
      >
        <div className="mt-8">
          <CtaLink href="/feed">Subscribe via RSS</CtaLink>
        </div>
      </PageIntro>

      <section aria-label="Latest essay" className="wrap block-y-sm">
        <Reveal>
          <PostLink post={lead} variant="lead" headingLevel="h2" sizes="(min-width: 1440px) 780px, (min-width: 1024px) 55vw, 100vw" />
        </Reveal>
      </section>

      <section aria-label="All essays by year" className="hairline border-t">
        <div className="wrap block-y-sm">
          {years.map((year) => (
            <div key={year} className="grid gap-2 pb-12 last:pb-0 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-3">
                <h2 className="font-display text-t1 text-sindoor lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:pt-6">{year}</h2>
              </div>
              <Reveal stagger className="lg:col-span-9">
                {byYear[year].map((post) => (
                  <PostLink key={post.slug} post={post} variant="row" />
                ))}
              </Reveal>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
