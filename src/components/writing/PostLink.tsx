import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { formatDate, type Post } from "@/lib/posts";

/** Essay entry. "feature" leads a list with its photograph; "row" is a quiet index line. */
export function PostLink({
  post,
  variant = "row",
  headingLevel: H = "h3",
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: {
  post: Post;
  variant?: "feature" | "row" | "compact";
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const meta = (
    <p className="text-small text-ink-soft">
      <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
      <span aria-hidden="true"> · </span>
      {post.readingMinutes} min read
      {post.byline && post.byline !== "Iain Grysak" && <span> · by {post.byline}</span>}
    </p>
  );

  if (variant === "feature") {
    return (
      <article className="group relative">
        {post.featuredImage && (
          <Photo
            src={post.featuredImage.src}
            alt={post.featuredImage.alt}
            ratio="3 / 2"
            sizes={sizes}
            imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
          />
        )}
        <div className="mt-6">
          {meta}
          <H className="mt-3 text-h3 max-w-[28ch]">
            <Link href={`/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
              {post.displayTitle}
            </Link>
          </H>
          <p className="mt-4 line-clamp-3 max-w-[60ch] text-ink-soft">{post.excerpt}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative grid grid-cols-[1fr_auto] items-start gap-5 border-t border-line py-6 sm:gap-8">
      <div>
        {meta}
        <H className={`mt-2 ${variant === "compact" ? "text-[1.3125rem] leading-snug" : "text-h3"} max-w-[34ch]`}>
          <Link href={`/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {post.displayTitle}
          </Link>
        </H>
        {variant === "row" && <p className="mt-3 line-clamp-2 max-w-[62ch] text-ink-soft">{post.excerpt}</p>}
      </div>
      {post.featuredImage && (
        <Photo
          src={post.featuredImage.src}
          alt=""
          ratio="1 / 1"
          sizes="128px"
          className={variant === "compact" ? "w-20 sm:w-24" : "w-20 sm:w-32"}
        />
      )}
    </article>
  );
}
