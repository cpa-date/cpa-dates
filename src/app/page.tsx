import Link from "next/link";
import { ArrowRight, ShieldCheck, Star, MessageCircleHeart, BadgeCheck, Plus } from "lucide-react";
import { getAllProfiles } from "@/lib/data";
import ProfileCard from "@/components/profile-card";
import HeroStack from "@/components/hero-stack";

export const dynamic = "force-dynamic";

export default function Home() {
  const allProfiles = getAllProfiles();
  const featured = allProfiles.slice(0, 3);
  const gridFeatured = allProfiles.slice(0, 8);
  const hasProfiles = allProfiles.length > 0;

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-rose">
              Profile-first, not swipe-first
            </span>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
              Meet people who are actually looking for something real.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              Amora replaces endless swiping with honest, detailed profiles — verified
              identities, community ratings, and a direct way to message someone you
              actually want to know.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/profiles"
                className="inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
              >
                Browse profiles
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-border-strong"
              >
                How it works
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <dt className="text-xs text-ink-soft">Verified profiles</dt>
                <dd className="mt-1 font-display text-2xl text-ink">12,400+</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-soft">Avg. rating</dt>
                <dd className="mt-1 font-display text-2xl text-ink">4.8 / 5</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-soft">Reply within a day</dt>
                <dd className="mt-1 font-display text-2xl text-ink">92%</dd>
              </div>
            </dl>
          </div>

          {hasProfiles ? (
            <HeroStack featured={featured} />
          ) : (
            <div className="mx-auto flex h-[320px] w-full max-w-md flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border-strong bg-surface px-8 text-center sm:h-[380px]">
              <p className="font-display text-lg text-ink">No profiles yet</p>
              <p className="text-sm text-ink-soft">
                Be the first to create one and it'll show up here.
              </p>
              <Link
                href="/profiles/new"
                className="inline-flex items-center gap-1.5 rounded-full bg-rose px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
              >
                <Plus className="h-4 w-4" />
                Create profile
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">
            Built around trust, not just looks.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-verified-tint text-verified">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-ink">Verified identities</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Verified profiles carry a visible badge, so you know who you're
                actually talking to before you say hello.
              </p>
            </div>
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-tint text-gold">
                <Star className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-ink">Honest ratings</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Every profile carries real feedback from people who've talked with
                them — not just a photo and a bio.
              </p>
            </div>
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-tint text-rose">
                <MessageCircleHeart className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-ink">Direct conversations</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                No games, no point systems to unlock a chat — message the people
                you're genuinely interested in, directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured profiles */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              Recently active profiles
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              A small sample of verified members looking for a real connection.
            </p>
          </div>
          <Link
            href="/profiles"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-rose hover:text-rose-deep sm:inline-flex"
          >
            View all profiles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {hasProfiles ? (
          <>
            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {gridFeatured.map((p) => (
                <ProfileCard key={p.id} profile={p} />
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Link
                href="/profiles"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose"
              >
                View all profiles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-border-strong bg-surface py-16 text-center">
            <p className="font-display text-lg text-ink">No profiles yet</p>
            <p className="mt-2 text-sm text-ink-soft">
              Be the first to{" "}
              <Link href="/profiles/new" className="font-semibold text-rose hover:text-rose-deep">
                create a profile
              </Link>
              .
            </p>
          </div>
        )}
      </section>

      {/* CTA band */}
      <section className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-16 text-center sm:py-20">
          <BadgeCheck className="h-8 w-8 text-gold" />
          <h2 className="max-w-lg font-display text-2xl text-white sm:text-3xl">
            Your profile deserves more than a swipe.
          </h2>
          <p className="max-w-md text-sm text-white/70">
            Browse verified, detailed profiles built by people who are serious about
            finding someone.
          </p>
          <Link
            href="/profiles"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
          >
            Browse profiles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
