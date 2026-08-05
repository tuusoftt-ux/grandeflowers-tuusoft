import { Quote } from "lucide-react";
import StarRating from "./StarRating";
import type { Review } from "@/lib/types";

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex w-[320px] shrink-0 flex-col gap-3 rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:w-[380px]">
      <div className="flex items-center justify-between">
        <StarRating rating={review.rating} size={15} />
        <Quote size={22} className="text-red/25" />
      </div>
      <p className="text-sm leading-relaxed text-navy/80">{review.text}</p>
      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="font-heading text-sm font-bold text-navy">{review.name}</span>
        <span className="text-xs text-navy/40">{review.date}</span>
      </div>
    </div>
  );
}

export default function ReviewsMarquee({ reviews }: { reviews: Review[] }) {
  const tripled = [...reviews, ...reviews, ...reviews];

  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      <div className="flex w-max animate-marquee gap-5 group-hover:[animation-play-state:paused]">
        {tripled.map((review, i) => (
          <ReviewCard key={`${review.name}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}
