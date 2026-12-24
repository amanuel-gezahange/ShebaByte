import type { Metadata } from "next";
import Link from "next/link";
import ReviewCard from "@/components/ReviewCard";
import ReviewSummary from "@/components/ReviewSummary";
import { countReviews, getReviews, getReviewStats, getServiceCounts } from "@/lib/reviews";

const title = "Client Reviews";
const description = "Star ratings and reviews of ShebaByte from the businesses we have worked with.";
const PER_PAGE = 10;

type Props = { searchParams: Promise<{ stars?: string; service?: string; page?: string }> };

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
  const serviceCounts = await getServiceCounts();
  const service = query.service && query.service in serviceCounts ? query.service : undefined;
  const total = stars || service ? await countReviews({ stars, service }) : stats.count;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(query.page)) || 1));
  const shown = total ? await getReviews({ page, perPage: PER_PAGE, stars, service }) : [];
  const href = (p: number, svc = service) => `/reviews?${new URLSearchParams({ ...(stars ? { stars: String(stars) } : {}), ...(svc ? { service: svc } : {}), ...(p > 1 ? { page: String(p) } : {}) })}`;
  const chip = "rounded-full border px-4 py-1.5 text-sm transition-colors";
  const on = "border-brand bg-brand text-white";
  const off = "border-white/15 text-muted hover:border-white/30 hover:text-fg";

  return (
    <main id="main" className="hero-bg min-h-screen pt-32 pb-24">
      <div className="relative mx-auto max-w-6xl px-5">
        <nav aria-label="Breadcrumb" className="text-sm text-dim"><Link href="/" className="hover:text-fg">ShebaByte</Link> <span aria-hidden>/</span> <span className="text-fg">Reviews</span></nav>
        <div className="mt-6 grid gap-10 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-12">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h1 className="text-4xl font-bold tracking-tight text-fg">{title}</h1>
            <p className="mt-4 leading-relaxed">{description}</p>
            {stats.count > 0 && <ReviewSummary stats={stats} active={stars} className="mt-6" />}
            <Link href="/review" className="btn mt-6 w-full justify-center">Write a review</Link>
          </aside>

          <section aria-label="Reviews">
            {stats.count > 0 && Object.keys(serviceCounts).length > 0 && (
              <div className="flex flex-wrap gap-2">
                <Link href={href(1, "")} className={`${chip} ${!service ? on : off}`}>All</Link>
                {Object.entries(serviceCounts).map(([name, n]) => <Link key={name} href={href(1, name)} className={`${chip} ${service === name ? on : off}`}>{name} <span className="opacity-60">{n}</span></Link>)}
              </div>
            )}
            {(stars || service) && <p className="mt-5">Showing {total.toLocaleString("en-US")} {stars ? `${stars}-star ` : ""}{total === 1 ? "review" : "reviews"}{service ? ` for ${service}` : ""}. <Link href="/reviews" className="link">Clear filters</Link></p>}
            {shown.length ? (
              <div className="mt-6 grid gap-5 md:grid-cols-2">{shown.map((r) => <ReviewCard key={r.id} r={r} small />)}</div>
            ) : (
              <p className="mt-6 text-lg">No reviews here yet.</p>
            )}
            {pages > 1 && (
              <nav aria-label="Review pages" className="mt-10 flex items-center justify-center gap-4">
                {page > 1 ? <Link href={href(page - 1)} className="btn btn-outline">Newer</Link> : <span className="btn btn-outline opacity-40" aria-disabled>Newer</span>}
                <span className="text-sm text-dim tabular-nums">Page {page} of {pages}</span>
                {page < pages ? <Link href={href(page + 1)} className="btn btn-outline">Older</Link> : <span className="btn btn-outline opacity-40" aria-disabled>Older</span>}
              </nav>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
