/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { site } from "@/lib/content";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-turmeric/25 bg-leaf-deep/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-3 text-rice no-underline">
          <img
            src={site.logo}
            alt="Malgudi's Naati Style Hotel logo"
            className="h-11 w-11 flex-shrink-0 rounded-full border-2 border-turmeric bg-rice object-cover"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-[1.02rem] max-sm:max-w-[180px] max-sm:text-[0.92rem]">
              {site.name}
            </span>
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-turmeric">
              {site.branch}
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Main navigation">
          <Link href="/" className="nav-link max-lg:hidden">Home</Link>
          <Link href="/gallery" className="nav-link max-sm:hidden">Gallery</Link>
          <Link href="/about" className="nav-link max-sm:hidden">About</Link>
          <Link href="/#menu" className="nav-link max-lg:hidden">Menu</Link>
          <Link href="/#catering" className="nav-link max-md:hidden">Catering</Link>
          <Link href="/#contact" className="nav-link max-md:hidden">Contact</Link>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1.5 rounded-full bg-turmeric px-4 py-2 text-sm font-semibold text-leaf-deep no-underline transition hover:bg-rice"
          >
            Order Now
          </a>
        </nav>
      </div>
    </header>
  );
}
