import type { Metadata } from "next";
import Link from "next/link";
import ReviewForm from "@/components/ReviewForm";
import { services } from "@/lib/data";

const title = "Review ShebaByte";
const description = "Worked with ShebaByte? Give a star rating and tell us how it went.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/review" }, robots: { index: false, follow: true } };

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ stars?: string }> }) {
  const { stars } = await searchParams;
  return (
    <main id="main" className="hero-bg min-h-screen pt-28 pb-24">
      <div className="relative mx-auto max-w-2xl px-5">
        <nav aria-label="Breadcrumb" className="text-sm text-dim"><Link href="/" className="hover:text-fg">ShebaByte</Link> <span aria-hidden>/</span> <span className="text-fg">Review</span></nav>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-fg sm:text-5xl">How was working with us?</h1>
        <p className="mt-5 mb-10 text-lg leading-relaxed">Give a star rating and tell us honestly how it went, the good and the bad. It takes two minutes, and it helps other business owners decide.</p>
        <ReviewForm services={services.map((s) => s.name)} stars={[1, 2, 3, 4, 5].find((n) => String(n) === stars)} />
      </div>
    </main>
  );
}
