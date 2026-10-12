import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-md supports-[backdrop-filter]:bg-paper/85">
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="group -ml-1 flex min-h-11 shrink-0 items-center gap-3 px-1" aria-label={`${site.name}, home`}>
          <Image src="/brand/lotus.png" alt="" width={188} height={134} className="h-8 w-auto" preload />
          <span className="font-display text-[1.375rem] leading-none tracking-[-0.01em] text-forest">
            Spacious <span className="italic text-ochre">Yoga</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 xl:gap-4">
          <DesktopNav />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
