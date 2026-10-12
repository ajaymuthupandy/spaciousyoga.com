import type { Metadata } from "next";
import { InPageNav } from "@/components/ui/blocks";
import { PageHeader, SectionHeading } from "@/components/ui/headings";
import { AnyLink } from "@/components/ui/links";
import { otherTopics, ubudGuide, type ResourceLink, type ResourceTopic } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resources & Ubud Guide",
  description:
    "Practical information for travelling to Ubud to practise: visas, getting from the airport, transport, accommodation and food. Plus recommended yoga, meditation and lifestyle resources.",
  alternates: { canonical: "/resources" },
};

function LinkItem({ link, as: H }: { link: ResourceLink; as: "h3" | "h4" }) {
  return (
    <li className="border-t border-line py-5">
      <H className="font-sans text-[1.0625rem] font-semibold">
        {link.href ? (
          <AnyLink href={link.href} className="link-quiet">
            {link.label}
          </AnyLink>
        ) : (
          link.label
        )}
      </H>
      {link.text.map((t) => (
        <p key={t.slice(0, 24)} className="mt-2 max-w-[62ch] text-ink-soft">
          {t}
        </p>
      ))}
    </li>
  );
}

function Topic({ topic, tinted }: { topic: ResourceTopic; tinted?: boolean }) {
  return (
    <section id={topic.id} aria-labelledby={`${topic.id}-title`} className={`section-tight ${tinted ? "bg-paper-deep/60" : ""}`}>
      <div className="container-site grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id={`${topic.id}-title`} title={topic.title} intro={topic.intro && <p>{topic.intro}</p>} />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {topic.sections.map((section) => (
            <div key={section.title} id={section.id} className="mb-12 last:mb-0">
              {topic.sections.length > 1 && <h3 className="text-h3 mb-5">{section.title}</h3>}
              {section.body && (
                <div className="space-y-4 text-ink-soft">
                  {section.body.map((p) => (
                    <p key={p.slice(0, 32)} className={p.startsWith("“") ? "border-l-2 border-ochre pl-5 font-display text-[1.25rem] italic text-ink" : ""}>
                      {p}
                    </p>
                  ))}
                </div>
              )}
              {section.links && (
                <ul className={section.body ? "mt-6" : ""}>
                  {section.links.map((l) => (
                    <LinkItem key={l.label} link={l} as={topic.sections.length > 1 ? "h4" : "h3"} />
                  ))}
                </ul>
              )}
            </div>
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
      <PageHeader
        kicker="Resources"
        title="Resources & Ubud guide"
        lede="Helpful information for those planning to travel to Ubud for yoga practice, and the schools, teachers and tools Iain recommends."
      />
      <InPageNav items={topics.map((t) => ({ id: t.id, label: t.title }))} label="Topics" />
      <Topic topic={ubudGuide} />
      {otherTopics.map((t, i) => (
        <Topic key={t.id} topic={t} tinted={i % 2 === 0} />
      ))}
      <div className="container-site py-10">
        <p className="max-w-[62ch] text-small text-ink-soft">
          External links were checked in October 2026; some older recommendations whose websites no longer exist are
          listed without a link.
        </p>
      </div>
    </>
  );
}
