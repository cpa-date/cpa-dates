import Image from "next/image";
import { Eye } from "lucide-react";
import type { Profile } from "@/lib/data";
import StatusBadge from "@/components/status-badge";
import RatingStars from "@/components/rating-stars";

function StackCard({
  profile,
  rotate,
  translateY,
  z,
}: {
  profile: Profile;
  rotate: string;
  translateY: string;
  z: number;
}) {
  return (
    <div
      className="absolute w-56 overflow-hidden rounded-xl border border-border bg-surface shadow-[0_20px_45px_-20px_rgba(36,16,25,0.35)] sm:w-64"
      style={{ transform: `rotate(${rotate}) translateY(${translateY})`, zIndex: z }}
    >
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={profile.photo}
          alt={`Photo of ${profile.name}`}
          fill
          sizes="256px"
          className="object-cover"
        />
        {profile.badge && (
          <div className="absolute left-2.5 top-2.5">
            <StatusBadge badge={profile.badge} />
          </div>
        )}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] font-medium text-white">
          <Eye className="h-3 w-3" />
          {profile.views.toLocaleString()}
        </div>
      </div>
      <div className="space-y-1.5 p-3">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-base text-ink">
            {profile.name.split(" ")[0]}, {profile.age}
          </p>
          <RatingStars rating={profile.rating} size={12} />
        </div>
        <p className="text-xs text-ink-soft">{profile.location}</p>
      </div>
    </div>
  );
}

export default function HeroStack({ featured }: { featured: Profile[] }) {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-md sm:h-[460px]">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-[380px] w-64 sm:h-[400px] sm:w-72">
          {featured[1] && (
            <StackCard profile={featured[1]} rotate="8deg" translateY="10px" z={10} />
          )}
          {featured[2] && (
            <StackCard profile={featured[2]} rotate="-9deg" translateY="18px" z={5} />
          )}
          {featured[0] && (
            <StackCard profile={featured[0]} rotate="-2deg" translateY="0px" z={20} />
          )}
        </div>
      </div>
    </div>
  );
}
