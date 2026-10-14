"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavGroup } from "@/lib/site";

/**
 * Inline navigation for wide screens: each menu group is a button that opens a
 * small panel of its pages on hover or click. Escape or a click elsewhere
 * closes it; the full-screen menu stays available for every screen size.
 */
export function DesktopNav({ groups, pathname }: { groups: NavGroup[]; pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number>(0);
  const [lastPath, setLastPath] = useState(pathname);

  // Close after navigating.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      navRef.current?.querySelector<HTMLButtonElement>(`[data-group="${open}"]`)?.focus();
      setOpen(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    // The header tucks away on scroll; the panel goes with it.
    const onScroll = () => setOpen(null);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const enter = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  return (
    <nav ref={navRef} aria-label="Main" className="hidden min-[80rem]:block">
      <ul className="flex items-center gap-6">
        {groups.map((group) => {
          const id = `nav-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
          const isOpen = open === group.label;
          const current = group.items.some((item) => item.href === pathname);
          return (
            <li
              key={group.label}
              className="relative"
              onPointerEnter={(e) => e.pointerType === "mouse" && enter(group.label)}
              onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
            >
              <button
                type="button"
                data-group={group.label}
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : group.label)}
                className="flex min-h-11 items-center gap-1.5 font-nav text-[1.0625rem] font-semibold tracking-[0.03em] whitespace-nowrap"
              >
                <span className={`link-line ${current ? "" : "[--line-rest:transparent]"}`}>{group.label}</span>
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden
                  className={`h-3 w-3 transition-transform duration-300 ease-glide ${isOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
                </svg>
              </button>
              {/* The padding bridges the gap to the button so the pointer can travel into the panel. */}
              <div id={id} hidden={!isOpen} className="absolute top-full left-0 -ml-5 pt-2">
                <ul className="hairline min-w-[17rem] border bg-canvas py-2 text-ink shadow-[0_24px_48px_-24px_rgb(27_36_31/0.35)]">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={item.href === pathname ? "page" : undefined}
                        onClick={() => setOpen(null)}
                        className="flex min-h-11 items-center px-5 text-[1rem] whitespace-nowrap transition-colors duration-300 hover:text-sindoor aria-[current=page]:text-sindoor"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
