import Link from "next/link";
import { HeartHandshake } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-xs space-y-3">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-rose" />
              <span className="font-display text-lg text-ink">Amora</span>
            </div>
            <p className="text-sm text-ink-soft">
              A profile-listing platform for people looking for something real —
              verified identities, honest ratings, direct conversations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div className="space-y-3">
              <p className="font-semibold text-ink">Explore</p>
              <ul className="space-y-2 text-ink-soft">
                <li>
                  <Link href="/profiles" className="hover:text-ink">
                    Browse profiles
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="hover:text-ink">
                    How it works
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-ink">Trust &amp; safety</p>
              <ul className="space-y-2 text-ink-soft">
                <li>Verified badges</li>
                <li>Community ratings</li>
                <li>Report a profile</li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-ink">Company</p>
              <ul className="space-y-2 text-ink-soft">
                <li>About</li>
                <li>Contact</li>
                <li>Privacy</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-ink-soft">
          © {new Date().getFullYear()} Amora. All profiles shown are for demonstration
          purposes.
        </div>
      </div>
    </footer>
  );
}
