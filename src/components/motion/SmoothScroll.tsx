"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type Lenis from "lenis";
import { loadGsap, reducedMotion } from "./Motion";

/**
 * Inertial page scrolling (Lenis), driven from GSAP's ticker so every scrubbed
 * ScrollTrigger reads the same eased position on the same frame. Touch screens
 * keep their native scrolling. It pauses while the site menu holds the page
 * (the menu locks the root's overflow) and settles at once on navigation.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    Promise.all([loadGsap(), import("gsap/ScrollTrigger"), import("lenis")]).then(([gsap, { ScrollTrigger }, { default: Lenis }]) => {
      if (cancelled) return;
      const lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 0.9,
        anchors: { offset: -96 },
        autoRaf: false,
        prevent: (node) => !!node.closest("dialog"),
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // The menu sets overflow: hidden on <html>; hold the page still while it is open.
      const root = document.documentElement;
      const observer = new MutationObserver(() => (root.style.overflow === "hidden" ? lenis.stop() : lenis.start()));
      observer.observe(root, { attributes: true, attributeFilter: ["style"] });

      cleanup = () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  // A new page starts where the router put it, with no leftover momentum from the last one.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    requestAnimationFrame(() => {
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      lenis.resize();
    });
  }, [pathname]);

  return null;
}
