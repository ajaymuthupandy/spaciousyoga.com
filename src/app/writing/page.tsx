import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/headings";
import { ArrowLink } from "@/components/ui/links";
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
      <PageHeader
        kicker={`${posts.length} essays · 2014 – ${lead.date.slice(0, 4)}`}
        title="Writing"
        lede="Reflections on practice, bandha and breath, embodiment and the non-human world, and trips to Mysore."
      >
        <div className="mt-8">
          <ArrowLink href="/feed">Subscribe via RSS</ArrowLink>
        </div>
      </PageHeader>

      <section aria-label="Latest essay" className="container-site pb-20">
        <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
          <p className="label text-ochre lg:col-span-2">Latest</p>
          <div className="lg:col-span-10">
            <PostLink post={lead} variant="feature" headingLevel="h2" sizes="(min-width: 1024px) 75vw, 100vw" />
          </div>
        </div>
      </section>

      <section aria-label="All essays by year" className="bg-paper-deep/60">
        <div className="container-site section-tight">
          {years.map((year) => (
            <div key={year} className="grid gap-4 py-6 lg:grid-cols-12 lg:gap-10">
              <h2 className="font-display text-[2.5rem] leading-none text-ochre lg:col-span-2 lg:pt-6">{year}</h2>
              <Reveal stagger className="lg:col-span-10">
                {byYear[year].map((post) => (
                  <div key={post.slug} data-reveal-item>
                    <PostLink post={post} variant="row" />
                  </div>
                ))}
              </Reveal>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
