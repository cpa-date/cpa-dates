import Image from "next/image";
import Link from "next/link";
import { Eye, MessageCircleHeart, MapPin } from "lucide-react";
import type { Profile } from "@/lib/data";
import StatusBadge from "@/components/status-badge";
import RatingStars from "@/components/rating-stars";

export default function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <Link
      href={`/profiles/${profile.id}`}
      className="group block overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-[0_8px_28px_-12px_rgba(36,16,25,0.25)]"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-rose-tint">
        <Image
          src={profile.photo}
          alt={`Photo of ${profile.name}`}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        {profile.badge && (
          <div className="absolute left-3 top-3">
            <StatusBadge badge={profile.badge} />
          </div>
        )}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink/70 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <Eye className="h-3 w-3" />
          {profile.views.toLocaleString()}
        </div>
      </div>

      <div className="space-y-2 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg leading-tight text-ink">
            {profile.name.split(" ")[0]}, {profile.age}
          </h3>
          <RatingStars rating={profile.rating} />
        </div>

        <p className="flex items-center gap-1 text-xs text-ink-soft">
          <MapPin className="h-3.5 w-3.5" />
          {profile.location}
        </p>

        <p className="line-clamp-2 text-sm text-ink-soft">{profile.tagline}</p>

        <div className="flex items-center gap-1.5 pt-1 text-sm font-medium text-rose">
          <MessageCircleHeart className="h-4 w-4" />
          Message
        </div>
      </div>
    </Link>
  );
}
