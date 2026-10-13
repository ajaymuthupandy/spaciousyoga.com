import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { YouTube } from "@/components/media/YouTube";
import { CtaLink } from "@/components/ui/links";
import { hasImage, wpImage } from "@/lib/images";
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

/** Photograph shown whole at its own proportions, never taller than most of the screen. */
function EssayImage({ src, alt, sizes, preload = false }: { src: string; alt: string; sizes: string; preload?: boolean }) {
  const img = wpImage(src);
  return (
    <Image
      src={img.src}
      alt={alt}
      width={img.width}
      height={img.height}
      sizes={sizes}
      preload={preload}
      className="mx-auto block h-auto max-h-[80vh] w-auto max-w-full bg-ink/5"
    />
  );
}

function Block({ block, promote }: { block: ContentBlock; promote: boolean }) {
  switch (block.type) {
    case "html":
      // Post HTML was reduced to a small tag whitelist by scripts/import-wordpress.py.
      // Essays without any h2 use h3 for their sections; promote them so headings don't skip a level.
      return <div className="rich" dangerouslySetInnerHTML={{ __html: promote ? block.html.replace(/<(\/?)h3([ >])/g, "<$1h2$2") : block.html }} />;
    case "youtube":
      return (
        <figure className="my-12">
          <YouTube id={block.id} title={block.title && block.title !== "YouTube video player" ? block.title : "Video"} sizes="(min-width: 768px) 704px, 100vw" />
        </figure>
      );
    case "image":
      if (!hasImage(block.src)) return null;
      return (
        <figure className="my-12">
          <EssayImage src={block.src} alt={block.alt || block.caption || ""} sizes="(min-width: 768px) 704px, 100vw" />
          {block.caption && <figcaption className="muted mt-3 text-center text-fine">{block.caption}</figcaption>}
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

  const promoteHeadings = !post.blocks.some((b) => b.type === "html" && /<h2[ >]/.test(b.html));
  const category = post.categories.filter((c) => c !== "Iain Grysak").slice(0, 2).join(", ") || "Essay";

  return (
    <article>
      <header className="wrap pt-[var(--space-block-sm)] text-center">
        <nav aria-label="Breadcrumb" className="rise">
          <Link href="/writing" className="muted inline-flex min-h-11 items-center text-fine font-medium">
            <span className="link-line">Writing</span>
            <span aria-hidden="true" className="mx-3">
              /
            </span>
            <span>{category}</span>
          </Link>
        </nav>
        <h1 className="rise text-t1 mx-auto mt-8 max-w-[20ch]" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
          {post.displayTitle}
        </h1>
        <p className="rise muted mt-8 text-fine" style={{ "--rise-delay": "180ms" } as React.CSSProperties}>
          {post.byline ? <span className="font-medium text-ink">By {author}</span> : null}
          {post.byline && (
            <span aria-hidden="true" className="mx-2">
              /
            </span>
          )}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          {post.readingMinutes} min read
        </p>
      </header>

      {showFeatured && post.featuredImage && (
        <div className="wrap mt-[var(--space-block-sm)]">
          <EssayImage src={post.featuredImage.src} alt={post.featuredImage.alt} sizes="(min-width: 1440px) 1300px, 100vw" preload />
        </div>
      )}

      <div className="wrap">
        <div className="mx-auto max-w-[44rem] py-[var(--space-block-sm)]">
          {post.blocks.map((block, i) => (
            <div key={i} className={i > 0 && block.type === "html" ? "mt-6" : ""}>
              <Block block={block} promote={promoteHeadings} />
            </div>
          ))}
        </div>
      </div>

      <footer>
        <nav aria-label="More essays" className="hairline grid border-t md:grid-cols-2">
          {older ? (
            <Link href={`/${older.slug}`} className="group hairline block border-b px-[var(--edge)] py-12 transition-colors duration-500 hover:bg-ink hover:text-canvas md:border-r md:border-b-0 md:py-16">
              <span className="muted block text-fine transition-colors group-hover:text-canvas/70">Earlier essay</span>
              <span className="mt-3 block max-w-[24ch] font-display text-t3">{older.displayTitle}</span>
            </Link>
          ) : (
            <Link href="/writing" className="group hairline block border-b px-[var(--edge)] py-12 transition-colors duration-500 hover:bg-ink hover:text-canvas md:border-r md:border-b-0 md:py-16">
              <span className="muted block text-fine transition-colors group-hover:text-canvas/70">Back to the index</span>
              <span className="mt-3 block max-w-[24ch] font-display text-t3">All essays</span>
            </Link>
          )}
          {newer ? (
            <Link href={`/${newer.slug}`} className="group block px-[var(--edge)] py-12 transition-colors duration-500 hover:bg-ink hover:text-canvas md:py-16 md:text-right">
              <span className="muted block text-fine transition-colors group-hover:text-canvas/70">Later essay</span>
              <span className="mt-3 block max-w-[24ch] font-display text-t3 md:ml-auto">{newer.displayTitle}</span>
            </Link>
          ) : (
            <Link href="/writing" className="group block px-[var(--edge)] py-12 transition-colors duration-500 hover:bg-ink hover:text-canvas md:py-16 md:text-right">
              <span className="muted block text-fine transition-colors group-hover:text-canvas/70">Back to the index</span>
              <span className="mt-3 block max-w-[24ch] font-display text-t3 md:ml-auto">All essays</span>
            </Link>
          )}
        </nav>
        <div className="wrap block-y-sm text-center">
          <p className="font-display text-t2 mx-auto max-w-[22ch]">Daily Mysore style practice and special courses in Ubud, Bali.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-x-10">
            <CtaLink href="/morning-class-schedule">Schedule & tuition</CtaLink>
            <CtaLink href="/ashtanga-pranayama-course">Breath, Bandha & Pranayama course</CtaLink>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
    </article>
  );
}
