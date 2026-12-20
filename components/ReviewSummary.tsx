import Link from "next/link";
import type { ReviewStats } from "@/lib/reviews";
import Stars from "./Stars";

/** The headline score and the share of each star rating. Each bar opens the reviews with that rating. */
export default function ReviewSummary({ stats, active, className = "" }: { stats: ReviewStats; active?: number; className?: string }) {
  return (
    <div className={`card flex flex-wrap items-center gap-x-8 gap-y-5 p-6 ${className}`}>
      <div>
        <p className="font-display text-5xl font-bold text-fg">{stats.average.toFixed(1)}</p>
        <Stars rating={stats.average} className="mt-2 h-5 w-5" />
        <p className="mt-1.5 text-sm text-dim">{stats.count.toLocaleString("en-US")} {stats.count === 1 ? "review" : "reviews"}</p>
      </div>
      <ul className="min-w-52 flex-1">
        {stats.byStar.map(({ stars, count }) => (
          <li key={stars}>
            <Link href={`/reviews?stars=${stars}`} aria-current={active === stars ? "true" : undefined} aria-label={`${count} reviews with ${stars} stars`}
              className="flex items-center gap-3 rounded-md px-2 py-1 text-xs hover:bg-white/5 aria-[current]:bg-white/10">
              <span className="w-12 shrink-0 text-muted">{stars} {stars === 1 ? "star" : "stars"}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-gold" style={{ width: `${(count / stats.count) * 100}%` }} /></span>
              <span className="w-12 shrink-0 text-right text-dim tabular-nums">{count.toLocaleString("en-US")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
