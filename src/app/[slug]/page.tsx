import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { YouTube } from "@/components/media/YouTube";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { ArrowLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { hasImage } from "@/lib/images";
import { formatDate, getAdjacentPosts, getAllPosts, getPost, type ContentBlock } from "@/lib/posts";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.displayTitle,
    description: post.excerpt,
    alternates: { canonical: `/${post.slug}` },
    authors: [{ name: post.byline ?? "Iain Grysak" }],
    openGraph: {
      type: "article",
      title: post.displayTitle,
      description: post.excerpt,
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: post.featuredImage ? [{ url: post.featuredImage.src }] : undefined,
    },
  };
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "html":
      // Post HTML was reduced to a small tag whitelist by scripts/import-wordpress.py.
      return <div className="prose-essay" dangerouslySetInnerHTML={{ __html: block.html }} />;
    case "youtube":
      return (
        <figure className="my-10 lg:-mr-24">
          <YouTube id={block.id} title={block.title && block.title !== "YouTube video player" ? block.title : "Video"} sizes="(min-width: 1024px) 760px, 100vw" />
        </figure>
      );
    case "image":
      if (!hasImage(block.src)) return null;
      return (
        <figure className="my-10">
          <Photo src={block.src} alt={block.alt || block.caption || ""} sizes="(min-width: 768px) 720px, 100vw" className="mx-auto max-h-[80vh] w-auto object-contain" />
          {block.caption && <figcaption className="mt-3 text-small text-ink-soft">{block.caption}</figcaption>}
        </figure>
      );
  }
}

/**
 * Every essay is prerendered by generateStaticParams. Params are awaited at the top
 * (not inside Suspense) so unknown slugs return a real 404 status rather than a
 * streamed "soft" 404; navigation to listed essays is served from the static output.
 */
export const instant = false;

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { newer, older } = getAdjacentPosts(post.slug);
  const author = post.byline ?? "Iain Grysak";

  // Skip the featured image at the top when the body already opens with the same photo.
  const firstImage = post.blocks.find((b) => b.type === "image");
  const showFeatured =
    post.featuredImage && hasImage(post.featuredImage.src) && (!firstImage || firstImage.type !== "image" || firstImage.src !== post.featuredImage.src);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.displayTitle,
    datePublished: post.date,
    dateModified: post.modified,
    author: { "@type": "Person", name: author },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/${post.slug}`,
    ...(post.featuredImage ? { image: `${site.url}${post.featuredImage.src}` } : {}),
  };

  return (
    <article>
      <header className="container-site pt-12 sm:pt-16 lg:pt-24">
        <nav aria-label="Breadcrumb" className="mb-10">
          <Link href="/writing" className="inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink-soft hover:text-ink">
            <ArrowLeft size={16} /> Writing
          </Link>
        </nav>
        <div className="max-w-5xl">
          <p className="label text-ochre">
            {post.categories.filter((c) => c !== "Iain Grysak").slice(0, 2).join(" · ") || "Essay"}
          </p>
          <h1 className="mt-5 text-h1 text-forest">{post.displayTitle}</h1>
          <p className="mt-8 text-ink-soft">
            {post.byline ? <span className="font-semibold text-ink">By {author}</span> : null}
            {post.byline && <span aria-hidden="true"> · </span>}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>
            {post.readingMinutes} min read
          </p>
        </div>
      </header>

      {showFeatured && post.featuredImage && (
        <div className="container-site mt-12">
          <Photo
            src={post.featuredImage.src}
            alt={post.featuredImage.alt}
            sizes="(min-width: 1408px) 1300px, 100vw"
            preload
            className="mx-auto max-h-[78vh] w-auto object-contain"
          />
        </div>
      )}

      <div className="container-site">
        <div className="mx-auto max-w-[68ch] py-14 md:py-20 lg:ml-[16.666%]">
          {post.blocks.map((block, i) => (
            <div key={i} className={i > 0 && block.type === "html" ? "mt-6" : ""}>
              <Block block={block} />
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-line bg-paper-deep/60">
        <div className="container-site section-tight grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-ochre">Practice with Iain</p>
            <p className="mt-4 font-display text-[1.625rem] leading-snug">
              Daily Mysore style practice and special courses in Ubud, Bali.
            </p>
            <div className="mt-6 flex flex-col items-start">
              <ArrowLink href="/morning-class-schedule">Schedule & tuition</ArrowLink>
              <ArrowLink href="/ashtanga-pranayama-course">Breath, Bandha & Pranayama course</ArrowLink>
            </div>
          </div>
          <nav aria-label="More essays" className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {older && (
              <Link href={`/${older.slug}`} className="group block border-t border-line-strong pt-5">
                <span className="flex items-center gap-2 text-small font-semibold text-ink-soft">
                  <ArrowLeft size={16} /> Earlier essay
                </span>
                <span className="mt-2 block font-display text-[1.25rem] leading-snug group-hover:underline group-hover:underline-offset-4">
                  {older.displayTitle}
                </span>
              </Link>
            )}
            {newer && (
              <Link href={`/${newer.slug}`} className="group block border-t border-line-strong pt-5 sm:col-start-2 sm:text-right">
                <span className="flex items-center gap-2 text-small font-semibold text-ink-soft sm:justify-end">
                  Later essay <ArrowRight size={16} />
                </span>
                <span className="mt-2 block font-display text-[1.25rem] leading-snug group-hover:underline group-hover:underline-offset-4">
                  {newer.displayTitle}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
    </article>
  );
}
