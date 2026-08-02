import type { Comment } from "@/lib/data";
import RatingStars from "@/components/rating-stars";

export default function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="border-b border-border py-5 last:border-0">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink">{comment.author}</p>
        <span className="text-xs text-ink-soft">{comment.date}</span>
      </div>
      <div className="mt-1.5">
        <RatingStars rating={comment.rating} size={13} />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{comment.text}</p>
    </div>
  );
}
