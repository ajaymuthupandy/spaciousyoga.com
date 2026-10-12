"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "@/components/ui/icons";
import { contactLink, isGroup, primaryNav, type NavGroup } from "@/lib/site";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

function Dropdown({
  group,
  open,
  onToggle,
  onClose,
  pathname,
}: {
  group: NavGroup;
  open: boolean;
  onToggle: (open: boolean) => void;
  onClose: () => void;
  pathname: string;
}) {
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const active = group.items.some((item) => isActive(pathname, item.href));

  // Mouse users get hover-intent; keyboard and touch use the button.
  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => onToggle(true), 80);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(onClose, 160);
  };

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) onClose();
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => onToggle(!open)}
        className={`flex min-h-11 items-center gap-1 px-2.5 text-[0.9375rem] font-medium transition-colors duration-200 hover:text-forest ${
          active ? "text-forest" : "text-ink"
        }`}
      >
        <span className={active ? "underline decoration-ochre decoration-2 underline-offset-[0.6em]" : ""}>
          {group.label}
        </span>
        <ChevronDown size={15} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={id}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 w-[22rem] -translate-x-1/2 pt-3"
      >
        <ul className="border border-line bg-paper-raised p-2 shadow-[0_18px_50px_-20px_rgb(23_32_27/0.35)]">
          {group.items.map((item) => {
            const current = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  onClick={onClose}
                  className="block rounded-[2px] px-4 py-3 transition-colors duration-150 hover:bg-paper-deep/70 aria-[current=page]:bg-paper-deep"
                >
                  <span className="block font-semibold text-ink">{item.label}</span>
                  {item.description && (
                    <span className="mt-0.5 block text-small text-ink-soft">{item.description}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

export function DesktopNav() {
  const pathname = usePathname();
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close on route change, Escape, or a click outside.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenGroup(null);
  }
  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const button = navRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
      setOpenGroup(null);
      button?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [openGroup]);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center">
        {primaryNav.map((entry) =>
          isGroup(entry) ? (
            <Dropdown
              key={entry.label}
              group={entry}
              pathname={pathname}
              open={openGroup === entry.label}
              onToggle={(open) => setOpenGroup(open ? entry.label : null)}
              onClose={() => setOpenGroup((g) => (g === entry.label ? null : g))}
            />
          ) : (
            <li key={entry.href}>
              <Link
                href={entry.href}
                aria-current={isActive(pathname, entry.href) ? "page" : undefined}
                className="flex min-h-11 items-center px-2.5 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:text-forest aria-[current=page]:text-forest aria-[current=page]:underline aria-[current=page]:decoration-ochre aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[0.6em]"
              >
                {entry.label}
              </Link>
            </li>
          ),
        )}
        <li className="ml-4 xl:ml-6">
          <Link
            href={contactLink.href}
            aria-current={pathname === contactLink.href ? "page" : undefined}
            className="inline-flex min-h-11 items-center border border-forest px-5 text-[0.9375rem] font-semibold text-forest transition-colors duration-200 hover:bg-forest hover:text-on-forest aria-[current=page]:bg-forest aria-[current=page]:text-on-forest"
          >
            {contactLink.label}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
