import Link from "next/link";
import { Star } from "lucide-react";

/** Five tappable stars: each opens the review form with that rating already chosen. */
export default function RateUs() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
      <p className="font-semibold text-fg">Worked with us? Tap a star</p>
      {/* Reversed order lets hovering one star light up all the stars before it. */}
      <div className="flex flex-row-reverse">
        {[5, 4, 3, 2, 1].map((n) => (
          <Link key={n} href={`/review?stars=${n}`} aria-label={`Rate us ${n} out of 5`} className="peer p-1 text-white/30 transition hover:text-gold peer-hover:text-gold [&:hover>svg]:fill-gold peer-hover:[&>svg]:fill-gold">
            <Star className="h-8 w-8" aria-hidden />
          </Link>
        ))}
      </div>
    </div>
  );
}
