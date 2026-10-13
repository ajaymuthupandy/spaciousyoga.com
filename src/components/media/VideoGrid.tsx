import { Reveal } from "@/components/motion/Motion";
import type { Video } from "@/content/videos";
import { YouTube } from "./YouTube";

export function VideoGrid({ videos, headingLevel: H = "h4" }: { videos: Video[]; headingLevel?: "h3" | "h4" }) {
  // An odd final video spans both columns, so a group never ends with an empty slot.
  return (
    <Reveal as="ul" stagger className="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:[&>li:nth-child(odd):last-child]:col-span-2">
      {videos.map((v) => (
        <li key={v.id}>
          <YouTube id={v.id} title={v.title} sizes="(min-width: 1024px) 56vw, (min-width: 640px) 92vw, 100vw" />
          <H className="mt-4 font-sans text-copy font-medium">{v.title}</H>
        </li>
      ))}
    </Reveal>
  );
}
