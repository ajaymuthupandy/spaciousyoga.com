"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Gsap = typeof import("gsap").gsap;

/** GSAP + ScrollTrigger load on demand so they stay out of the hydration bundle. */
let gsapPromise: Promise<Gsap> | undefined;
export function loadGsap() {
  gsapPromise ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    // Late-loading fonts and images can shift trigger positions; recalculate once settled.
    if (document.readyState !== "complete") window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return gsap;
  });
  return gsapPromise;
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs a GSAP setup scoped to an element with gsap.context(), reverted on unmount.
 * Content is always rendered visible on the server; animation only starts once
 * GSAP has loaded, so nothing is lost if scripts fail or motion is reduced.
 */
function useGsap<T extends HTMLElement>(setup: (gsap: Gsap, el: T) => void | (() => void), deps: unknown[] = []) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let revert: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then((gsap) => {
      if (cancelled || !ref.current) return;
      let teardown: void | (() => void);
      const ctx = gsap.context(() => {
        teardown = setup(gsap, el);
      }, el);
      revert = () => {
        teardown?.();
        ctx.revert();
      };
    });
    return () => {
      cancelled = true;
      revert?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/** True when the element is already on screen at load: those are never hidden. */
export const inView = (el: HTMLElement) => el.getBoundingClientRect().top < window.innerHeight * 0.9;

/** Fade and rise into place as the block scrolls into view. `stagger` animates direct children in turn. */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  stagger = false,
  delay = 0,
  id,
  style,
  ...aria
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  stagger?: boolean;
  delay?: number;
  id?: string;
  style?: CSSProperties;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}) {
  const ref = useGsap<HTMLElement>(
    (gsap, el) => {
      if (inView(el)) return;
      const targets = stagger ? Array.from(el.children) : [el];
      gsap.from(targets, {
        autoAlpha: 0,
        y: 28,
        duration: 1.1,
        delay,
        ease: "expo.out",
        stagger: stagger ? 0.1 : 0,
        clearProps: "transform,opacity,visibility",
        // Starts just as the block enters, so content is never left as an empty band on screen.
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      });
    },
    [stagger, delay],
  );
  return (
    <Tag ref={ref} className={className} id={id} style={style} {...aria}>
      {children}
    </Tag>
  );
}

/**
 * Frame for a photograph. "reveal" uncovers the frame from the bottom while the
 * image settles from a slight zoom; "parallax" drifts the image inside a fixed
 * frame as the page scrolls. The image layer overscans the frame by 12% on each
 * side in parallax mode, so its edges never show.
 */
export function Frame({
  children,
  motion = "reveal",
  className = "",
  style,
}: {
  children: ReactNode;
  motion?: "reveal" | "parallax" | "none";
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useGsap<HTMLDivElement>(
    (gsap, el) => {
      const layer = el.firstElementChild as HTMLElement | null;
      if (!layer) return;
      if (motion === "parallax") {
        gsap.fromTo(
          layer,
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
        if (!inView(el)) {
          gsap.from(el, {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.6,
            ease: "expo.out",
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        }
        return;
      }
      if (motion === "reveal" && !inView(el)) {
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } })
          .from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, ease: "expo.out", clearProps: "clipPath" })
          .from(layer, { scale: 1.2, duration: 1.8, ease: "expo.out", clearProps: "transform" }, 0);
      }
    },
    [motion],
  );
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={style}>
      <div className={motion === "parallax" ? "absolute inset-x-0 -top-[12%] -bottom-[12%]" : "absolute inset-0"}>{children}</div>
    </div>
  );
}

/** Statement text whose words brighten one after another as it scrolls through the viewport. */
export function WordReveal({ text, as: Tag = "p", className }: { text: string; as?: ElementType; className?: string }) {
  const ref = useGsap<HTMLElement>((gsap, el) => {
    gsap.fromTo(
      el.querySelectorAll("[data-word]"),
      { opacity: 0.18 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: 0.6 },
      },
    );
  });
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-word>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/**
 * A full-screen hero image that sinks and slowly enlarges as the page scrolls
 * past it, and drifts a little after the pointer. It starts at rest (matching
 * the server render); the inner layer overscans by 5% so its edges never show,
 * and the exposed top edge always stays above the viewport, so no gap shows.
 */
export function HeroDrift({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useGsap<HTMLDivElement>((gsap, el) => {
    gsap.fromTo(
      el,
      { scale: 1, yPercent: 0 },
      {
        scale: 1.08,
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true },
      },
    );
    const layer = el.firstElementChild as HTMLElement | null;
    const section = el.parentElement;
    if (!layer || !section || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const x = gsap.quickTo(layer, "xPercent", { duration: 1.6, ease: "power3.out" });
    const y = gsap.quickTo(layer, "yPercent", { duration: 1.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      x(((e.clientX - r.left) / r.width - 0.5) * -3);
      y(((e.clientY - r.top) / r.height - 0.5) * -3);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  });
  return (
    <div ref={ref} className={`absolute inset-0 origin-top ${className}`}>
      <div className="absolute inset-0 scale-[1.05]">{children}</div>
    </div>
  );
}

/** Hero copy that lifts away and fades as the visitor scrolls past the opening photograph. */
export function HeroContent({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useGsap<HTMLDivElement>((gsap, el) => {
    gsap.to(el, {
      yPercent: -18,
      autoAlpha: 0,
      ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top top", end: "70% top", scrub: true },
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * A band of words that drifts sideways on its own, races ahead with a quick
 * scroll and turns round when the visitor scrolls back up. Hovering slows it
 * to a crawl. Decorative, so it is hidden from assistive technology.
 */
export function ScrollMarquee({ words, className = "" }: { words: string[]; className?: string }) {
  const ref = useGsap<HTMLDivElement>((gsap, el) => {
    const track = el.firstElementChild as HTMLElement | null;
    if (!track) return;
    // The track holds four identical runs, so shifting it by a quarter loops seamlessly.
    const wrap = gsap.utils.wrap(-25, 0);
    let pos = 0;
    let dir = -1;
    let boost = 0;
    let hover = 1;
    let visible = false;
    const setX = gsap.quickSetter(track, "xPercent");
    const tick = (_t: number, dt: number) => {
      if (!visible) return;
      boost *= 0.92;
      pos = wrap(pos + dir * (0.01 + boost) * hover * dt * 0.06);
      setX(pos);
    };
    gsap.ticker.add(tick);
    // An empty tween carries the trigger, so the context reverts it on unmount.
    gsap.to(
      {},
      {
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (visible = self.isActive),
          onUpdate: (self) => {
            dir = self.direction === 1 ? -1 : 1;
            boost = Math.min(Math.abs(self.getVelocity()) / 30000, 0.08);
          },
        },
      },
    );
    const slow = () => gsap.to({ v: hover }, { v: 0.2, duration: 0.6, onUpdate() { hover = this.targets()[0].v; } });
    const resume = () => gsap.to({ v: hover }, { v: 1, duration: 0.6, onUpdate() { hover = this.targets()[0].v; } });
    el.addEventListener("pointerenter", slow);
    el.addEventListener("pointerleave", resume);
    return () => {
      gsap.ticker.remove(tick);
      el.removeEventListener("pointerenter", slow);
      el.removeEventListener("pointerleave", resume);
    };
  });
  const run = [...words, ...words, ...words, ...words];
  return (
    <div ref={ref} aria-hidden="true" className={`overflow-hidden ${className}`}>
      <div className="flex w-max items-center whitespace-nowrap will-change-transform">
        {run.map((w, i) => (
          <span key={i} className="flex items-center">
            <span>{w}</span>
            <span className="mx-[0.6em] inline-block size-[0.18em] rotate-45 bg-sindoor" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Media that grows from slightly inset to full size as it scrolls up to the
 * middle of the screen, so it arrives rather than simply appearing.
 */
export function ScrubScale({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useGsap<HTMLDivElement>((gsap, el) => {
    gsap.fromTo(
      el,
      { scale: 0.86, autoAlpha: 0.4 },
      { scale: 1, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center 60%", scrub: 0.5 } },
    );
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
