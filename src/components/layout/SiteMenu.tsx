"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnyLink } from "@/components/ui/links";
import { wpImage } from "@/lib/images";
import { site, type NavGroup } from "@/lib/site";

// A photo not used elsewhere on the site, so the menu never repeats the page behind it.
const menuPhoto = wpImage("2020/03/special-courses-group.jpg");

/**
 * Full-screen site index built on <dialog>: focus is contained while open,
 * Escape closes it and focus returns to the Menu button. Closes on navigation.
 */
export function SiteMenu({
  open,
  onClose,
  groups,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  groups: NavGroup[];
  pathname: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastPath = useRef(pathname);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  let index = 0;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Site menu"
      onClose={onClose}
      className="tone-night site-menu m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto p-0 text-on-night backdrop:bg-transparent"
    >
      <div className="grid min-h-full lg:grid-cols-[1fr_minmax(0,34%)]">
        <div className="flex flex-col px-[var(--edge)] pb-12">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <span className="font-display text-[1.5rem] leading-none">{site.name}</span>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="group -mr-2 flex min-h-11 items-center gap-3 px-2 font-nav text-[1.1875rem] font-semibold tracking-[0.03em]"
            >
              <span>Close</span>
              <span aria-hidden="true" className="relative block size-5">
                <span className="absolute top-1/2 left-0 h-px w-5 rotate-45 bg-current transition-transform duration-300 group-hover:rotate-[135deg]" />
                <span className="absolute top-1/2 left-0 h-px w-5 -rotate-45 bg-current transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 pt-10 lg:pt-16">
            {/* CSS columns balance the five groups, so no grid cell is ever left empty. */}
            <div className="gap-x-12 sm:columns-2 2xl:columns-3">
              {groups.map((group) => (
                <div key={group.label} className="mb-12 break-inside-avoid">
                  <p className="muted mb-4 text-fine">{group.label}</p>
                  <ul>
                    {group.items.map((item) => {
                      const i = index++;
                      return (
                        <li key={item.href} className="site-menu-item" style={{ "--i": i } as React.CSSProperties}>
                          <Link
                            href={item.href}
                            onClick={onClose}
                            aria-current={pathname === item.href ? "page" : undefined}
                            className="block py-1.5 font-nav font-medium text-[1.625rem] leading-tight transition-colors duration-300 hover:text-sindoor-light aria-[current=page]:text-sindoor-light sm:text-[1.75rem]"
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <div className="hairline mt-4 grid gap-6 border-t pt-8 text-fine sm:grid-cols-2">
            <address className="muted not-italic">
              {site.venue.name}, {site.venue.street}
              <br />
              {site.venue.locality}, {site.venue.country}
            </address>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
              <li>
                <a href={`mailto:${site.email}`} className="link-line">
                  {site.email}
                </a>
              </li>
              {site.social.map((s) => (
                <li key={s.href}>
                  <AnyLink href={s.href} className="link-line">
                    {s.label}
                  </AnyLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <Image src={menuPhoto.src} alt="" fill sizes="34vw" className="object-cover" />
        </div>
      </div>
    </dialog>
  );
}
