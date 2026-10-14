"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menuGroups, site } from "@/lib/site";
import { DesktopNav } from "./DesktopNav";
import { SiteMenu } from "./SiteMenu";

/**
 * Fixed three-column bar: menu on the left, wordmark exactly centred, contact on
 * the right. Over a page's dark opening (any element marked data-hero: the home
 * photograph, the interior night bands) it is transparent with light type;
 * everywhere else it is solid. The light state is set in CSS with :has(), so it
 * is right on the first paint, before hydration. It tucks away while reading down the page and
 * returns as soon as the visitor scrolls back up.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrollY(y);
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      setPastHero(hero ? y > hero.offsetTop + hero.offsetHeight - 80 : true);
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
  }, [pathname]);

  const tucked = hidden && !menuOpen;

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 transition-[transform,background-color,color,border-color] duration-500 ease-glide ${
        tucked ? "-translate-y-full" : "translate-y-0"
      } ${pastHero ? "is-past-hero" : ""} border-b bg-canvas text-ink ${scrollY > 8 ? "border-rule" : "border-transparent"}`}
    >
      <div className="wrap grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center">
        <div className="flex items-center gap-8">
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
            <span className="max-sm:sr-only min-[80rem]:sr-only">Menu</span>
          </button>
          {/* Contact already sits on the right, so the "Visit" group stays in the full menu. */}
          <DesktopNav groups={menuGroups.filter((g) => g.label !== "Visit")} pathname={pathname} />
        </div>

        <Link href="/" className="flex min-h-11 items-center gap-3 px-1" aria-label={`${site.name}, home`}>
          <Image
            src="/brand/lotus.png"
            alt=""
            width={188}
            height={134}
            preload
            className="site-logo h-7 w-auto brightness-0 transition-[filter] duration-500"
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
            className="site-contact hidden min-h-11 items-center border border-ink px-5 font-nav text-[1.0625rem] font-semibold sm:text-[1.1875rem] tracking-[0.03em] transition-colors duration-300 hover:bg-ink hover:text-canvas sm:inline-flex"
          >
            Contact
          </Link>
        </div>
      </div>

      <SiteMenu open={menuOpen} onClose={() => setMenuOpen(false)} groups={menuGroups} pathname={pathname} />
    </header>
  );
}
