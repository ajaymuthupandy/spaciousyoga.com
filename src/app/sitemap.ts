import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

const pages = [
  "",
  "/morning-mysore-practice",
  "/morning-class-schedule",
  "/iain-grysak",
  "/allen-enrique",
  "/ashtanga-pranayama-course",
  "/ashtanga-immersion-course",
  "/writing",
  "/practice-videos",
  "/instructional-videos",
  "/asanas-and-more",
  "/resources",
  "/contact",
  "/privacy-policy",
  "/site-notice",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...getAllPosts().map((p) => ({ url: `${site.url}/${p.slug}`, lastModified: p.modified })),
  ];
}
