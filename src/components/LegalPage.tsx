import legal from "@/content/legal.json";
import { PageIntro } from "@/components/ui/sections";
import { formatDate, type ContentBlock } from "@/lib/posts";

type LegalDoc = { title: string; modified: string; blocks: ContentBlock[] };

export function LegalPage({ slug }: { slug: "privacy-policy" | "site-notice" }) {
  const doc = (legal as Record<string, LegalDoc>)[slug];
  return (
    <>
      <PageIntro eyebrow="Legal" title={doc.title} lede={<p className="text-fine">Last updated {formatDate(doc.modified)}</p>} />
      <div className="wrap block-y-sm">
        <div className="rich mx-auto max-w-[44rem]">
          {doc.blocks.map((b, i) =>
            b.type === "html" ? (
              <div
                key={i}
                className="rich"
                // The privacy policy used h4 for its numbered sections; promote them so headings don't skip a level.
                dangerouslySetInnerHTML={{ __html: slug === "privacy-policy" ? b.html.replace(/<(\/?)h4>/g, "<$1h2>") : b.html }}
              />
            ) : null,
          )}
        </div>
      </div>
    </>
  );
}
