import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getReviews, getReviewStats } from "@/lib/reviews";
import { dbConfigured } from "@/lib/supabase";
import RateUs from "./RateUs";
import ReviewCard from "./ReviewCard";
import Stars from "./Stars";

// The home page shows only the latest few; the rest are on /reviews.
const ON_HOME = 6;

/** Client reviews on the home page. Until one is published, only a slim "rate us" strip. */
export default async function Reviews() {
  const stats = await getReviewStats();
  if (!dbConfigured) return null;
  if (!stats.count) {
    return <section id="reviews" className="scroll-mt-16 border-b border-white/10 bg-surface px-5 py-7"><RateUs /></section>;
  }
  const [first, ...rest] = await getReviews({ perPage: ON_HOME });
  if (!first) return null;
  return (
    <section id="reviews" className="scroll-mt-16 border-b border-white/10 bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Client reviews</p>
            <h2 className="text-3xl font-bold tracking-tight text-fg md:text-[2.6rem] md:leading-[1.1]">In our clients&rsquo; own words</h2>
            <p className="mt-4 text-lg leading-relaxed">Ratings and honest feedback from the businesses we have worked with.</p>
          </div>
          {/* The headline number: the average of every published review. */}
          <div className="card flex items-center gap-5 px-6 py-5">
            <span className="font-display text-5xl font-bold text-fg">{stats.average.toFixed(1)}</span>
            <span>
              <Stars rating={stats.average} className="h-5 w-5" />
              <span className="mt-1 block text-sm text-dim">out of 5 · {stats.count.toLocaleString("en-US")} {stats.count === 1 ? "review" : "reviews"}</span>
            </span>
          </div>
        </div>
        {/* One review stands alone; more flow into a wall of uneven columns, with the newest highlighted. */}
        <div className={`mt-12 sm:mt-14 ${rest.length > 1 ? "gap-5 md:columns-2 lg:columns-3" : rest.length ? "max-w-4xl gap-5 md:columns-2" : "max-w-2xl"}`}>
          <ReviewCard r={first} featured />
          {rest.map((r) => <ReviewCard key={r.id} r={r} />)}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p>Worked with us? <Link href="/review" className="link">Leave your review <ArrowRight className="inline h-4 w-4" aria-hidden /></Link></p>
          {stats.count > ON_HOME && <Link href="/reviews" className="btn btn-outline">Read all {stats.count.toLocaleString("en-US")} reviews <ArrowRight className="h-4 w-4" aria-hidden /></Link>}
        </div>
      </div>
    </section>
  );
}
