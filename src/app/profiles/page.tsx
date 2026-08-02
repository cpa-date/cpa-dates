import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllProfiles } from "@/lib/data";
import ProfilesExplorer from "@/components/profiles-explorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Browse profiles — Amora",
  description: "Browse verified, rated profiles on Amora.",
};

export default function ProfilesPage() {
  const profiles = getAllProfiles();

  return (
    <div>
      <div className="mx-auto max-w-6xl px-6 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl text-ink sm:text-4xl">Browse profiles</h1>
            <p className="mt-2 max-w-xl text-sm text-ink-soft sm:text-base">
              Every profile here is written by a real member with real intentions —
              filter by verification status or sort by rating to find someone worth
              messaging.
            </p>
          </div>
          <Link
            href="/profiles/new"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rose px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
          >
            <Plus className="h-4 w-4" />
            Create profile
          </Link>
        </div>
      </div>
      <ProfilesExplorer profiles={profiles} />
    </div>
  );
}
