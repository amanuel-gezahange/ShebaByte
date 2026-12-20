import { Star } from "lucide-react";

/** A row of five stars with `rating` of them filled. */
export default function Stars({ rating, className = "h-4 w-4" }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`${className} ${n <= Math.round(rating) ? "fill-gold text-gold" : "text-white/20"}`} aria-hidden />)}
    </span>
  );
}
