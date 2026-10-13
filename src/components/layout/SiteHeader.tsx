"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menuGroups, site } from "@/lib/site";
import { SiteMenu } from "./SiteMenu";

/**
 * Fixed three-column bar: menu on the left, wordmark exactly centred, contact on
 * the right. Over the home page photograph it is transparent with light type;
 * everywhere else it is solid. It tucks away while reading down the page and
 * returns as soon as the visitor scrolls back up.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [viewportH, setViewportH] = useState(800);
  const last = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrollY(y);
      setViewportH(window.innerHeight);
      setHidden(y > 240 && y > last.current + 4 ? true : y < last.current - 4 ? false : (h) => h);
      last.current = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const overHero = pathname === "/" && scrollY < viewportH - 80;
  const tucked = hidden && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,color,border-color] duration-500 ease-glide ${
        tucked ? "-translate-y-full" : "translate-y-0"
      } ${
        overHero
          ? "border-b border-transparent bg-transparent text-white"
          : `border-b bg-canvas text-ink ${scrollY > 8 ? "border-rule" : "border-transparent"}`
      }`}
    >
      <div className="wrap grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center">
        <div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="group -ml-2 flex min-h-11 items-center gap-3 px-2 font-nav text-[1.0625rem] font-semibold sm:text-[1.1875rem] tracking-[0.03em]"
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-[7px]">
              <span className="h-px w-6 bg-current transition-[width] duration-300 ease-glide" />
              <span className="h-px w-4 bg-current transition-[width] duration-300 ease-glide group-hover:w-6" />
            </span>
            <span className="max-sm:sr-only">Menu</span>
          </button>
        </div>

        <Link href="/" className="flex min-h-11 items-center gap-3 px-1" aria-label={`${site.name}, home`}>
          <Image
            src="/brand/lotus.png"
            alt=""
            width={188}
            height={134}
            preload
            className={`h-7 w-auto brightness-0 transition-[filter] duration-500 ${overHero ? "invert" : ""}`}
          />
          <span className="font-display text-[1.25rem] leading-none font-medium sm:text-[1.5rem]">Spacious Yoga</span>
        </Link>

        <div className="flex items-center justify-end gap-8">
          <Link
            href="/morning-class-schedule"
            className="flex min-h-11 items-center font-nav text-[1.0625rem] font-semibold sm:text-[1.1875rem] tracking-[0.03em] sm:hidden lg:flex"
            aria-current={pathname === "/morning-class-schedule" ? "page" : undefined}
          >
            <span className="link-line [--line-rest:transparent]">Schedule</span>
          </Link>
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`hidden min-h-11 items-center border px-5 font-nav text-[1.0625rem] font-semibold sm:text-[1.1875rem] tracking-[0.03em] transition-colors duration-300 sm:inline-flex ${
              overHero
                ? "border-white/60 hover:border-white hover:bg-white hover:text-ink"
                : "border-ink hover:bg-ink hover:text-canvas"
            }`}
          >
            Contact
          </Link>
        </div>
      </div>

      <SiteMenu open={menuOpen} onClose={() => setMenuOpen(false)} groups={menuGroups} pathname={pathname} />
    </header>
  );
}
