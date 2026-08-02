import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Eye, MapPin, Heart, ArrowLeft } from "lucide-react";
import { getAllProfiles, getProfile } from "@/lib/data";
import StatusBadge from "@/components/status-badge";
import RatingStars from "@/components/rating-stars";
import ProfileGallery from "@/components/profile-gallery";
import MessagePanel from "@/components/message-panel";
import CommentItem from "@/components/comment-item";
import ProfileCard from "@/components/profile-card";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return getAllProfiles().map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const profile = getProfile(id);
  if (!profile) return {};
  return {
    title: `${profile.name}, ${profile.age} — Amora`,
    description: profile.tagline,
  };
}

export default async function ProfileDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = getProfile(id);
  if (!profile) notFound();

  const firstName = profile.name.split(" ")[0];
  const similar = getAllProfiles()
    .filter((p) => p.id !== profile.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <Link
        href="/profiles"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all profiles
      </Link>

      <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
        {/* Left: gallery + key info, sticky on desktop */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProfileGallery images={profile.gallery} name={profile.name} />

          <div className="mt-6 space-y-4 rounded-xl border border-border bg-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl text-ink">
                  {profile.name}, {profile.age}
                </h1>
                <p className="mt-1 flex items-center gap-1 text-sm text-ink-soft">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </p>
              </div>
              <StatusBadge badge={profile.badge} size="md" />
            </div>

            <div className="flex items-center justify-between border-y border-border py-3 text-sm">
              <div className="flex items-center gap-1.5 text-ink-soft">
                <Eye className="h-4 w-4" />
                {profile.views.toLocaleString()} profile views
              </div>
              <div className="flex items-center gap-1.5">
                <RatingStars rating={profile.rating} />
                <span className="font-semibold text-ink">{profile.rating}</span>
                <span className="text-ink-soft">({profile.reviewCount})</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-sm text-ink-soft">
              <Heart className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
              Looking for: <span className="text-ink">{profile.looking_for}</span>
            </div>

            <MessagePanel firstName={firstName} />
          </div>
        </div>

        {/* Right: bio, interests, ratings & comments */}
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl text-ink">About {firstName}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {profile.bio}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-ink">Interests</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-ink-soft"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-ink">
                Ratings &amp; comments
              </h2>
              <div className="flex items-center gap-2">
                <RatingStars rating={profile.rating} />
                <span className="text-sm font-semibold text-ink">
                  {profile.rating} · {profile.reviewCount} reviews
                </span>
              </div>
            </div>
            <div className="mt-2">
              {profile.comments.map((comment) => (
                <CommentItem key={comment.id} comment={comment} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl text-ink">You might also like</h2>
            <div className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {similar.map((p) => (
                <ProfileCard key={p.id} profile={p} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
