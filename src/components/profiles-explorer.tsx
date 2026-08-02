"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Profile } from "@/lib/data";
import ProfileCard from "@/components/profile-card";

type SortKey = "recent" | "rating" | "views";

export default function ProfilesExplorer({ profiles }: { profiles: Profile[] }) {
  const [query, setQuery] = useState("");
  const [badgeFilter, setBadgeFilter] = useState<"all" | "verified" | "vip">("all");
  const [sort, setSort] = useState<SortKey>("recent");

  const filtered = useMemo(() => {
    let result = profiles.filter((p) => {
      const matchesQuery =
        query.trim() === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase());

      const matchesBadge =
        badgeFilter === "all" ||
        (badgeFilter === "verified" && (p.badge === "verified" || p.badge === "vip")) ||
        (badgeFilter === "vip" && p.badge === "vip");

      return matchesQuery && matchesBadge;
    });

    result = [...result].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "views") return b.views - a.views;
      return Number(b.id) - Number(a.id) === 0 ? 0 : Number(a.id) - Number(b.id);
    });

    return result;
  }, [profiles, query, badgeFilter, sort]);

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-6 border-b border-border bg-canvas/95 px-6 py-4 backdrop-blur-sm sm:top-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search by name or location"
              className="w-full rounded-full border border-border bg-surface py-2.5 pl-9 pr-4 text-sm text-ink placeholder:text-ink-soft/70 focus:border-rose"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1 text-xs font-medium">
              {(["all", "verified", "vip"] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => setBadgeFilter(key)}
                  className={`rounded-full px-3 py-1.5 capitalize transition-colors ${
                    badgeFilter === key
                      ? "bg-rose text-white"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {key === "all" ? "All profiles" : key}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="bg-transparent text-ink outline-none"
              >
                <option value="recent">Newest</option>
                <option value="rating">Top rated</option>
                <option value="views">Most viewed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <p className="mb-6 text-sm text-ink-soft">
          {filtered.length} {filtered.length === 1 ? "profile" : "profiles"} found
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProfileCard key={p.id} profile={p} />
            ))}
          </div>
        ) : profiles.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-strong bg-surface py-20 text-center">
            <p className="font-display text-lg text-ink">No profiles yet</p>
            <p className="mt-2 text-sm text-ink-soft">
              Be the first to{" "}
              <Link href="/profiles/new" className="font-semibold text-rose hover:text-rose-deep">
                create a profile
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border-strong bg-surface py-20 text-center">
            <p className="font-display text-lg text-ink">No profiles match your filters</p>
            <p className="mt-2 text-sm text-ink-soft">
              Try a different name, location, or clear your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
