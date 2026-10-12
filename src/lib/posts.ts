import rawPosts from "@/content/posts.json";

export type HtmlBlock = { type: "html"; html: string };
export type ImageBlock = { type: "image"; src: string; alt: string; caption?: string };
export type YouTubeBlock = { type: "youtube"; id: string; title: string };
export type ContentBlock = HtmlBlock | ImageBlock | YouTubeBlock;

export type Post = {
  slug: string;
  title: string;
  /** Title split on the "– by Iain Grysak" style suffix the old site appended. */
  displayTitle: string;
  byline?: string;
  date: string;
  modified: string;
  excerpt: string;
  categories: string[];
  featuredImage: { src: string; alt: string } | null;
  blocks: ContentBlock[];
  readingMinutes: number;
};

type RawPost = Omit<Post, "displayTitle" | "byline" | "readingMinutes" | "blocks"> & {
  blocks: { type: string; [key: string]: unknown }[];
};

const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&[a-z]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function splitByline(title: string) {
  const m = title.match(/^(.*?)\s*[–—-]\s*((?:by\s+)?(?:Video and Discussion by\s+)?(?:Iain Grysak|Andy Davis))$/i);
  if (!m) return { displayTitle: title };
  const who = m[2].replace(/^(Video and Discussion\s+)?by\s+/i, "");
  return { displayTitle: m[1].replace(/[–—-]\s*$/, "").trim(), byline: who };
}

function excerptFrom(blocks: ContentBlock[], max = 220) {
  const text = blocks
    .filter((b): b is HtmlBlock => b.type === "html")
    .map((b) => stripTags(b.html))
    .join(" ");
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const posts: Post[] = (rawPosts as RawPost[])
  .map((p) => {
    const blocks = p.blocks.map((b) =>
      b.type === "html"
        ? { ...b, html: String(b.html).replace(/<(em|strong)>\s*<\/\1>/g, "") }
        : b,
    ) as ContentBlock[];
    const words = blocks
      .filter((b): b is HtmlBlock => b.type === "html")
      .reduce((n, b) => n + stripTags(b.html).split(" ").length, 0);
    return {
      ...p,
      ...splitByline(p.title),
      blocks,
      excerpt: p.excerpt || excerptFrom(blocks),
      readingMinutes: Math.max(1, Math.round(words / 230)),
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export function getAllPosts(): Post[] {
  return posts;
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAdjacentPosts(slug: string) {
  const i = posts.findIndex((p) => p.slug === slug);
  return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined };
}

export function formatDate(iso: string, style: "long" | "short" = "long") {
  return new Intl.DateTimeFormat("en-GB", {
    day: style === "long" ? "numeric" : undefined,
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}Z`));
}
