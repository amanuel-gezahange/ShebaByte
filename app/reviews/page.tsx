import type { Metadata } from "next";
import Link from "next/link";
import ReviewCard from "@/components/ReviewCard";
import ReviewSummary from "@/components/ReviewSummary";
import { getReviews, getReviewStats } from "@/lib/reviews";

const title = "Client Reviews";
const description = "Star ratings and reviews of ShebaByte from the businesses we have worked with.";
const PER_PAGE = 12;

type Props = { searchParams: Promise<{ stars?: string; page?: string }> };

export async function generateMetadata(): Promise<Metadata> {
  const { count } = await getReviewStats();
  return {
    title, description, alternates: { canonical: "/reviews" },
    openGraph: { title: `${title} · ShebaByte`, description, type: "website", url: "/reviews", images: ["/opengraph-image"] },
    // An empty page is not worth listing in search results.
    ...(count ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function ReviewsPage({ searchParams }: Props) {
  const query = await searchParams;
  const stats = await getReviewStats();
  const stars = [1, 2, 3, 4, 5].find((n) => String(n) === query.stars);
  const total = stars ? stats.byStar.find((s) => s.stars === stars)!.count : stats.count;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(query.page)) || 1));
  const shown = total ? await getReviews({ page, perPage: PER_PAGE, stars }) : [];
  const href = (p: number) => `/reviews?${new URLSearchParams({ ...(stars ? { stars: String(stars) } : {}), page: String(p) })}`;

  return (
    <main id="main" className="hero-bg min-h-screen pt-32 pb-24">
      <div className="relative mx-auto max-w-6xl px-5">
        <nav aria-label="Breadcrumb" className="text-sm text-dim"><Link href="/" className="hover:text-fg">ShebaByte</Link> <span aria-hidden>/</span> <span className="text-fg">Reviews</span></nav>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-fg sm:text-5xl">{title}</h1>
            <p className="mt-5 text-lg leading-relaxed">{description}</p>
            <Link href="/review" className="btn mt-7">Write a review</Link>
          </div>
          {stats.count > 0 && <ReviewSummary stats={stats} active={stars} />}
        </div>

        {stars && <p className="mt-10">Showing {total.toLocaleString("en-US")} {stars}-star {total === 1 ? "review" : "reviews"}. <Link href="/reviews" className="link">Show all</Link></p>}
        {shown.length ? (
          <div className="mt-10 gap-5 md:columns-2 lg:columns-3">{shown.map((r) => <ReviewCard key={r.id} r={r} />)}</div>
        ) : (
          <p className="mt-10 text-lg">No reviews here yet.</p>
        )}

        {pages > 1 && (
          <nav aria-label="Review pages" className="mt-8 flex items-center justify-center gap-4">
            {page > 1 ? <Link href={href(page - 1)} className="btn btn-outline">Newer</Link> : <span className="btn btn-outline opacity-40" aria-disabled>Newer</span>}
            <span className="text-sm text-dim tabular-nums">Page {page} of {pages}</span>
            {page < pages ? <Link href={href(page + 1)} className="btn btn-outline">Older</Link> : <span className="btn btn-outline opacity-40" aria-disabled>Older</span>}
          </nav>
        )}
      </div>
    </main>
  );
}
