import manifest from "@/content/images.json";

export type ImageAsset = { src: string; width: number; height: number };

const dims = manifest as Record<string, { w: number; h: number }>;

/**
 * Look up a migrated upload by its WordPress path (e.g. "2020/03/iain-1.jpg").
 * Dimensions come from the import manifest so every image reserves its space.
 */
export function wpImage(path: string): ImageAsset {
  const src = path.startsWith("/") ? path : `/images/wp/${path}`;
  const d = dims[src];
  if (!d) throw new Error(`Unknown image: ${src}. Re-run scripts/import-wordpress.py`);
  return { src, width: d.w, height: d.h };
}

export function hasImage(src: string) {
  return src in dims;
}
