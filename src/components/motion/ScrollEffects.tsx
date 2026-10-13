"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { inView, loadGsap, reducedMotion } from "./Motion";

/**
 * Site-wide scroll choreography, re-run on every route:
 * - a thin bronze bar at the top of the screen tracks reading progress,
 * - section headings rise line by line from behind a mask,
 * - eyebrow rules draw across as they enter.
 * Headings that are already on screen at load are left as rendered.
 */
export function ScrollEffects() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    Promise.all([loadGsap(), import("gsap/ScrollTrigger"), import("gsap/SplitText")]).then(
      ([gsap, { ScrollTrigger }, { SplitText }]) => {
        if (cancelled) return;
        gsap.registerPlugin(SplitText);
        const main = document.getElementById("main");
        if (!main) return;
        const splits: InstanceType<typeof SplitText>[] = [];
        const marked: HTMLElement[] = [];

        const ctx = gsap.context(() => {
          if (bar.current) {
            gsap.fromTo(
              bar.current,
              { scaleX: 0 },
              { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
            );
          }

          main.querySelectorAll<HTMLElement>("h2.text-t1, h2.text-t2, h2.text-statement").forEach((heading) => {
            if (heading.querySelector("a") || inView(heading)) return;
            splits.push(
              SplitText.create(heading, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                onSplit: (self) =>
                  gsap.from(self.lines, {
                    yPercent: 110,
                    duration: 1.2,
                    ease: "expo.out",
                    stagger: 0.09,
                    scrollTrigger: { trigger: heading, start: "top 88%", once: true },
                  }),
              }),
            );
          });

          main.querySelectorAll<HTMLElement>(".eyebrow").forEach((eyebrow) => {
            if (inView(eyebrow)) return;
            eyebrow.classList.add("fx-eyebrow");
            marked.push(eyebrow);
            ScrollTrigger.create({
              trigger: eyebrow,
              start: "top 90%",
              once: true,
              onEnter: () => eyebrow.classList.add("is-in"),
            });
          });
        });
        ScrollTrigger.refresh();

        cleanup = () => {
          ctx.revert();
          splits.forEach((s) => s.revert());
          marked.forEach((el) => el.classList.remove("fx-eyebrow", "is-in"));
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return <div ref={bar} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-sindoor" style={{ transform: "scaleX(0)" }} />;
}
