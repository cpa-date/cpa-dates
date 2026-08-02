import Link from "next/link";
import { HeartHandshake } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-rose" strokeWidth={2} />
          <span className="font-display text-xl tracking-tight text-ink">Amora</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-soft md:flex">
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <Link href="/profiles" className="transition-colors hover:text-ink">
            Browse profiles
          </Link>
          <Link href="/#how-it-works" className="transition-colors hover:text-ink">
            How it works
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/profiles"
            className="hidden rounded-full border border-border px-5 py-2 text-sm font-semibold text-ink transition-colors hover:border-border-strong sm:inline-flex"
          >
            Browse profiles
          </Link>
          <Link
            href="/profiles/new"
            className="rounded-full bg-rose px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
          >
            Create profile
          </Link>
        </div>
      </div>
    </header>
  );
}
