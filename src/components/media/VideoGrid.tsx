import type { Video } from "@/content/videos";
import { YouTube } from "./YouTube";

export function VideoGrid({ videos, headingLevel: H = "h4" }: { videos: Video[]; headingLevel?: "h3" | "h4" }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {videos.map((v) => (
        <li key={v.id}>
          <YouTube id={v.id} title={v.title} sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw" />
          <H className="mt-3 font-sans text-[1rem] leading-snug font-semibold">{v.title}</H>
        </li>
      ))}
    </ul>
  );
}
