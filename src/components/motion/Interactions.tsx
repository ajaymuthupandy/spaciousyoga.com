"use client";

import { useEffect } from "react";
import { loadGsap, reducedMotion } from "./Motion";

type Gsap = Awaited<ReturnType<typeof loadGsap>>;
type QuickTo = ReturnType<Gsap["quickTo"]>;

/**
 * Pointer-driven touches for mouse and trackpad users only, wired once for the
 * whole site by event delegation:
 * - buttons lean a little toward the pointer and spring back when it leaves,
 * - cards marked data-tilt tip their photograph toward the pointer.
 */
export function Interactions() {
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    loadGsap().then((gsap) => {
      if (cancelled) return;
      const movers = new WeakMap<HTMLElement, { x: QuickTo; y: QuickTo; rx?: QuickTo; ry?: QuickTo }>();
      let magnet: HTMLElement | null = null;
      let tilt: HTMLElement | null = null;

      const movesFor = (el: HTMLElement, rotate: boolean) => {
        let m = movers.get(el);
        if (!m) {
          const opts = { duration: 0.6, ease: "power3.out" };
          if (rotate) gsap.set(el, { transformPerspective: 1100 });
          m = {
            x: gsap.quickTo(el, "x", opts),
            y: gsap.quickTo(el, "y", opts),
            ...(rotate && { rx: gsap.quickTo(el, "rotationX", opts), ry: gsap.quickTo(el, "rotationY", opts) }),
          };
          movers.set(el, m);
        }
        return m;
      };

      const release = (el: HTMLElement | null) => {
        if (!el) return;
        gsap.to(el, { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 0.9, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
      };

      const onMove = (e: PointerEvent) => {
        const target = e.target as Element | null;

        const btn = target?.closest<HTMLElement>(".btn") ?? null;
        if (btn !== magnet) {
          release(magnet);
          magnet = btn;
        }
        if (btn) {
          const r = btn.getBoundingClientRect();
          const m = movesFor(btn, false);
          m.x((e.clientX - (r.left + r.width / 2)) * 0.22);
          m.y((e.clientY - (r.top + r.height / 2)) * 0.32);
        }

        const card = target?.closest<HTMLElement>("[data-tilt]") ?? null;
        const media = card?.querySelector<HTMLElement>("[data-tilt-media]") ?? null;
        if (media !== tilt) {
          release(tilt);
          tilt = media;
        }
        if (card && media) {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          const m = movesFor(media, true);
          m.ry!(px * 5);
          m.rx!(py * -4);
          m.x(px * 10);
          m.y(py * 8);
        }
      };

      const onLeave = () => {
        release(magnet);
        release(tilt);
        magnet = tilt = null;
      };

      document.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      cleanup = () => {
        document.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
