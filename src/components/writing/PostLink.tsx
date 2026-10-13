import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { formatDate, type Post } from "@/lib/posts";

function Meta({ post }: { post: Post }) {
  return (
    <p className="muted text-fine">
      <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
      <span aria-hidden="true" className="mx-2">
        /
      </span>
      {post.readingMinutes} min read
      {post.byline && post.byline !== "Iain Grysak" && <span> / by {post.byline}</span>}
    </p>
  );
}

/**
 * Essay entry.
 * - "card": photograph above, for grids of three.
 * - "lead": large photograph beside the text, for the newest essay.
 * - "row": an index line with a small square thumbnail.
 */
export function PostLink({
  post,
  variant = "row",
  headingLevel: H = "h3",
  sizes = "(min-width: 1024px) 30vw, 100vw",
}: {
  post: Post;
  variant?: "card" | "lead" | "row";
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const title = (
    <Link href={`/${post.slug}`} className="after:absolute after:inset-0">
      <span className="link-line [--line-rest:transparent]">{post.displayTitle}</span>
    </Link>
  );

  if (variant === "card") {
    return (
      <article data-tilt className="group relative flex h-full flex-col">
        <div data-tilt-media className="overflow-hidden">
          {post.featuredImage ? (
            <Photo src={post.featuredImage.src} alt={post.featuredImage.alt} ratio="4 / 3" sizes={sizes} className="transition-transform duration-[1200ms] ease-glide group-hover:scale-[1.04]" />
          ) : (
            <div className="bg-ink/5 aspect-[4/3]" />
          )}
        </div>
        <div className="mt-6">
          <Meta post={post} />
          <H className="mt-3 text-t3">{title}</H>
          <p className="muted mt-4 line-clamp-3">{post.excerpt}</p>
        </div>
      </article>
    );
  }

  if (variant === "lead") {
    return (
      <article className="group relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="overflow-hidden lg:col-span-6">
          {post.featuredImage && (
            <Photo src={post.featuredImage.src} alt={post.featuredImage.alt} ratio="3 / 2" sizes={sizes} className="transition-transform duration-[1200ms] ease-glide group-hover:scale-[1.03]" />
          )}
        </div>
        <div className="lg:col-span-6 lg:pl-8">
          <Meta post={post} />
          <H className="mt-4 text-t2 max-w-[18ch]">{title}</H>
          <p className="muted mt-6 line-clamp-4 text-intro">{post.excerpt}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="group hairline relative grid grid-cols-[1fr_5rem] items-center gap-6 border-b py-7 sm:grid-cols-[1fr_7rem] sm:gap-10">
      <div>
        <Meta post={post} />
        <H className="mt-2 text-t3">{title}</H>
        <p className="muted mt-3 line-clamp-2 max-w-[64ch] max-sm:hidden">{post.excerpt}</p>
      </div>
      {post.featuredImage ? (
        <Photo src={post.featuredImage.src} alt="" ratio="1 / 1" sizes="240px" motion="none" />
      ) : (
        <div className="bg-ink/5 aspect-square" />
      )}
    </article>
  );
}
