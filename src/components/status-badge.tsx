import { BadgeCheck, Crown } from "lucide-react";
import type { Badge } from "@/lib/data";

export default function StatusBadge({
  badge,
  size = "sm",
}: {
  badge: Badge;
  size?: "sm" | "md";
}) {
  if (!badge) return null;

  const isVip = badge === "vip";
  const label = isVip ? "VIP" : "Verified";
  const Icon = isVip ? Crown : BadgeCheck;

  const sizeClasses =
    size === "md" ? "text-xs px-2.5 py-1 gap-1.5" : "text-[11px] px-2 py-0.5 gap-1";

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold tracking-wide ${sizeClasses} ${
        isVip
          ? "bg-gold-tint text-gold border border-gold/30"
          : "bg-verified-tint text-verified border border-verified/30"
      }`}
    >
      <Icon className={size === "md" ? "h-3.5 w-3.5" : "h-3 w-3"} strokeWidth={2.5} />
      {label}
    </span>
  );
}
