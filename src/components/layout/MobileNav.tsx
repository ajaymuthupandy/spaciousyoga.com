"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { contactLink, isGroup, primaryNav, site } from "@/lib/site";

/**
 * Full-screen menu for small and medium screens, built on <dialog> so focus is
 * contained while open, Escape closes it and focus returns to the menu button.
 */
export function MobileNav() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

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

  const linkClass =
    "block py-2.5 font-display text-[1.625rem] leading-tight text-on-forest transition-colors hover:text-ochre-bright aria-[current=page]:text-ochre-bright";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="-mr-2 flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-semibold"
      >
        <span>Menu</span>
        <MenuIcon size={22} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        className="on-forest m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-forest-deep p-0 text-on-forest backdrop:bg-transparent"
      >
        <div className="container-site flex min-h-full flex-col pb-10">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <span className="font-display text-xl">{site.name}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-semibold"
              autoFocus
            >
              <span>Close</span>
              <CloseIcon size={22} />
            </button>
          </div>

          <nav aria-label="Main" className="mt-6 flex-1">
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {primaryNav.map((entry) =>
                isGroup(entry) ? (
                  <li key={entry.label}>
                    <p className="label mb-2 text-on-forest-soft">{entry.label}</p>
                    <ul>
                      {entry.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={linkClass}
                            aria-current={pathname === item.href ? "page" : undefined}
                            onClick={() => setOpen(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={entry.href}>
                    <Link
                      href={entry.href}
                      className={linkClass}
                      aria-current={pathname === entry.href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {entry.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="mt-12 border-t border-line-forest pt-8">
            <Link
              href={contactLink.href}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center bg-on-forest px-6 font-semibold text-forest-deep"
            >
              Contact Iain
            </Link>
            <p className="mt-6 text-small text-on-forest-soft">
              Daily Mysore practice at {site.venue.name}, {site.venue.locality}
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
