import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Motion";
import { AnyLink } from "@/components/ui/links";
import { Jump, PageIntro, SectionTitle } from "@/components/ui/sections";
import { otherTopics, ubudGuide, type ResourceLink, type ResourceTopic } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resources & Ubud Guide",
  description:
    "Practical information for travelling to Ubud to practise: visas, getting from the airport, transport, accommodation and food. Plus recommended yoga, meditation and lifestyle resources.",
  alternates: { canonical: "/resources" },
};

function LinkItem({ link, as: H }: { link: ResourceLink; as: "h3" | "h4" }) {
  return (
    <li className="hairline border-b py-3">
      <H className="font-sans text-copy font-medium">
        {link.href ? (
          <AnyLink href={link.href} className="inline-flex min-h-11 items-center">
            <span className="link-line">{link.label}</span>
          </AnyLink>
        ) : (
          link.label
        )}
      </H>
      {link.text.map((t) => (
        <p key={t.slice(0, 24)} className="muted mt-2 max-w-[62ch]">
          {t}
        </p>
      ))}
    </li>
  );
}

/** Two short topics side by side, so a one-link topic doesn't fill a whole band. */
function TopicPair({ topics, divided }: { topics: ResourceTopic[]; divided?: boolean }) {
  return (
    <div className={divided ? "hairline border-t" : ""}>
      <div className="wrap block-y-sm grid gap-14 lg:grid-cols-2 lg:gap-8">
        {topics.map((topic) => (
          <Reveal as="section" key={topic.id} id={topic.id} aria-labelledby={`${topic.id}-title`} className="lg:pr-8">
            <SectionTitle id={`${topic.id}-title`} title={topic.title} intro={topic.intro && <p>{topic.intro}</p>} />
            <ul className="hairline mt-8 border-t">
              {topic.sections.flatMap((section) => section.links ?? []).map((l) => (
                <LinkItem key={l.label} link={l} as="h3" />
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Topic({ topic, divided }: { topic: ResourceTopic; divided?: boolean }) {
  return (
    <section id={topic.id} aria-labelledby={`${topic.id}-title`} className={divided ? "hairline border-t" : ""}>
      <div className="wrap block-y-sm grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <SectionTitle id={`${topic.id}-title`} title={topic.title} intro={topic.intro && <p>{topic.intro}</p>} />
            {/* Long guides get their own index so readers can jump straight to visas, taxis or housing. */}
            {topic.sections.length > 2 && (
              <nav aria-label={`${topic.title} sections`} className="mt-10 hidden lg:block">
                <ol className="hairline border-t">
                  {topic.sections.map((section, i) => (
                    <li key={section.title} className="hairline border-b">
                      <a href={`#${section.id}`} className="flex min-h-11 items-center gap-4 text-fine font-medium">
                        <span className="w-5 text-sindoor tabular-nums">{i + 1}</span>
                        <span className="link-line [--line-rest:transparent]">{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {topic.sections.map((section) => (
            <Reveal key={section.title} id={section.id} className="hairline border-t pt-10 pb-12 first:border-t-0 first:pt-0 last:pb-0">
              {topic.sections.length > 1 && <h3 className="text-t3 mb-6">{section.title}</h3>}
              {section.body && (
                <div className="muted copy">
                  {section.body.map((p) => (
                    <p key={p.slice(0, 32)} className={p.startsWith("“") ? "border-l border-sindoor pl-6 font-display text-[1.375rem] leading-snug text-ink" : ""}>
                      {p}
                    </p>
                  ))}
                </div>
              )}
              {section.links && (
                <ul className={`hairline border-t ${section.body ? "mt-8" : ""}`}>
                  {section.links.map((l) => (
                    <LinkItem key={l.label} link={l} as={topic.sections.length > 1 ? "h4" : "h3"} />
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ResourcesPage() {
  const topics = [ubudGuide, ...otherTopics];
  return (
    <>
      <PageIntro
        eyebrow="Resources"
        title="Resources & Ubud guide"
        lede="Helpful information for those planning to travel to Ubud for yoga practice, and the schools, teachers and tools Iain recommends."
      />
      <Jump items={topics.map((t) => ({ id: t.id, label: t.title }))} label="Topics" />
      <Topic topic={ubudGuide} />
      <TopicPair topics={otherTopics.filter((t) => t.id === "yoga" || t.id === "meditation")} divided />
      {otherTopics
        .filter((t) => t.id !== "yoga" && t.id !== "meditation")
        .map((t) => (
          <Topic key={t.id} topic={t} divided />
        ))}
      <div className="wrap">
        <p className="hairline muted border-t py-10 text-fine">
          External links were checked in October 2026; some older recommendations whose websites no longer exist are listed
          without a link.
        </p>
      </div>
    </>
  );
}
