import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/lib/guides";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import CTA from "@/components/CTA";

const title = "Guides for Business Owners in Ethiopia";
const description = "Plain-language guides from ShebaByte on websites, software, POS and inventory systems, and pharmacy software for businesses in Ethiopia.";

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
      <section className="border-b border-slate-200 bg-gradient-to-b from-blue-50/70 to-white pt-32 pb-16">
        <div className="mx-auto max-w-5xl px-5">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-900">ShebaByte</Link> <span aria-hidden>/</span> <span className="text-slate-900">Guides</span>
          </nav>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">Honest, plain-language answers to the questions we hear most from businesses in Addis Ababa and across Ethiopia, before they spend money on technology.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 md:grid-cols-2">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5">
              <time dateTime={g.date} className="text-xs font-semibold tracking-wide text-slate-500 uppercase">{formatDate(g.date)}</time>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{g.title}</h2>
              <p className="mt-2 flex-1 leading-relaxed">{g.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">Read the guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      <div className="pb-24"><CTA /></div>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Guides", "/guides"]])} />
    </main>
  );
}
