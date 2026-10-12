"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children marked [data-reveal-item] in sequence instead of the whole block. */
  stagger?: boolean;
  /** Clip-reveal for a photograph: the frame opens upward while the image settles. */
  variant?: "fade" | "image";
  id?: string;
};

/** GSAP + ScrollTrigger are loaded on demand so they stay out of the hydration bundle. */
const loadGsap = () =>
  Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    return gsap;
  });

/**
 * Gentle entrance on scroll. Content is rendered visible on the server; GSAP only
 * hides elements still below the fold after it has loaded, so nothing is lost if
 * scripts fail, and nothing animates when the user prefers reduced motion.
 * Animations are scoped with gsap.context() and reverted on unmount.
 */
export function Reveal({ children, as: Tag = "div", className, stagger = false, variant = "fade", id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Skip anything already in view, so above-the-fold content never flickers.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    loadGsap().then((gsap) => {
      if (cancelled || !ref.current) return;
      const ctx = gsap.context(() => {
        if (variant === "image") {
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } })
            .from(el, { clipPath: "inset(12% 0 0 0)", duration: 1.1, ease: "power3.out", clearProps: "clipPath" })
            .from(el.querySelector("img"), { scale: 1.06, duration: 1.4, ease: "power2.out", clearProps: "transform" }, 0);
          return;
        }
        const targets = stagger ? el.querySelectorAll<HTMLElement>("[data-reveal-item]") : [el];
        gsap.from(targets, {
          autoAlpha: 0,
          y: 22,
          duration: 0.7,
          ease: "power2.out",
          stagger: stagger ? 0.08 : 0,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }, el);
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [stagger, variant]);

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
