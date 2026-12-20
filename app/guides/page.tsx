import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/lib/guides";
import { ethiopic } from "@/lib/fonts";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import CTA from "@/components/CTA";

const title = "Guides for Business Owners in Ethiopia";
const description = "Plain-language guides from ShebaByte on websites, apps, online payments, POS and management systems, and being found on Google, for businesses in Ethiopia.";

const english = guides.filter((g) => !g.lang);
const amharic = guides.filter((g) => g.lang === "am");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: { title: `${title} · ShebaByte`, description, type: "website", url: "/guides", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: `${title} · ShebaByte`, description, images: ["/opengraph-image"] },
};

const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function GuidesPage() {
  return (
    <main id="main">
      <section className="hero-bg border-b border-white/10 pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-5">
          <nav aria-label="Breadcrumb" className="text-sm text-dim">
            <Link href="/" className="hover:text-fg">ShebaByte</Link> <span aria-hidden>/</span> <span className="text-fg">Guides</span>
          </nav>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-fg sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">Honest, plain-language answers to the questions we hear most from businesses in Addis Ababa and across Ethiopia, before they spend money on technology.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
          {english.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col card card-hover p-8">
              <time dateTime={g.date} className="text-xs font-semibold tracking-wide text-dim uppercase">{formatDate(g.date)}</time>
              <h2 className="mt-3 text-xl font-semibold text-fg">{g.title}</h2>
              <p className="mt-2 flex-1 leading-relaxed">{g.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Read the guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      {amharic.length > 0 && (
        <section lang="am" className={`border-t border-white/10 bg-surface py-20 [--font-display:inherit] ${ethiopic.className}`}>
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-bold text-fg">በአማርኛ</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {amharic.map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col card card-hover p-8">
                  <h3 className="text-xl font-semibold text-fg">{g.title}</h3>
                  <p className="mt-2 flex-1 leading-loose">{g.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">መመሪያውን ያንብቡ <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="py-24"><CTA /></div>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Guides", "/guides"]])} />
    </main>
  );
}
