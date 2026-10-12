import legal from "@/content/legal.json";
import { PageHeader } from "@/components/ui/headings";
import { formatDate, type ContentBlock } from "@/lib/posts";

type LegalDoc = { title: string; modified: string; blocks: ContentBlock[] };

export function LegalPage({ slug }: { slug: "privacy-policy" | "site-notice" }) {
  const doc = (legal as Record<string, LegalDoc>)[slug];
  return (
    <>
      <PageHeader kicker="Legal" title={doc.title} lede={<p className="text-small">Last updated {formatDate(doc.modified)}</p>} />
      <div className="container-site pb-24">
        <div className="prose-essay max-w-[68ch] text-[1.0625rem] lg:ml-[16.666%]">
          {doc.blocks.map((b, i) =>
            b.type === "html" ? (
              <div
                key={i}
                className="prose-essay"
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
