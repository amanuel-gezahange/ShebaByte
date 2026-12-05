import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Play, Plus } from "lucide-react";
import { pharmatrack as p, site } from "@/lib/data";
import { ProductScreenshot, Window } from "@/components/ProductScreenshot";
import Section from "@/components/Section";
import { JsonLd, ORG_ID, breadcrumbLd, faqLd } from "@/lib/seo";

const title = `Pharmacy Management Software in Ethiopia — ${p.name}`;
const description = `${p.name} is pharmacy management software for Ethiopia: inventory with expiry tracking, point of sale, daily reports and staff accounts. Free ${p.trialDays}-day trial.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["pharmacy management software Ethiopia", "pharmacy software Ethiopia", "pharmacy POS Ethiopia", "pharmacy inventory system", "drug store software Addis Ababa", p.name],
  alternates: { canonical: `/products/${p.slug}` },
  openGraph: { title, description, type: "website", url: `/products/${p.slug}` },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: p.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: p.url,
  description: p.summary,
  offers: { "@type": "Offer", priceCurrency: "ETB", url: p.pricingUrl },
  publisher: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "Ethiopia" },
  image: `${site.url}/products/${p.slug}/inventory.png`,
};

const Tick = () => <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden />;

export default function PharmaTrackPage() {
  return (
    <main id="main">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-900 pt-32 pb-0 text-white">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-blue-600/30 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 text-center">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <Link href="/" className="hover:text-white">ShebaByte</Link> <span aria-hidden>/</span> <Link href="/#products" className="hover:text-white">Products</Link> <span aria-hidden>/</span> <span className="text-slate-200">{p.name}</span>
          </nav>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden />{p.category}
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {p.name}. <span className="text-blue-400">{p.tagline}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">{p.summary}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={p.signupUrl} className="btn !px-6 !py-3">Start free trial <ArrowUpRight className="h-4 w-4" /></a>
            <a href={p.demoUrl} className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"><Play className="h-4 w-4 fill-current" /> Watch the demo</a>
            <Link href="/#contact" className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-slate-300 transition hover:text-white">Talk to us <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <p className="mt-4 text-sm text-slate-400">Free for {p.trialDays} days · no payment details needed · nothing to install</p>

          <div className="relative mx-auto mt-14 max-w-4xl">
            <Window className="rounded-b-none border-b-0">
              <ProductScreenshot screen="inventory" alt="PharmaTrack's inventory screen on a computer" sizes="(min-width: 1024px) 896px, 100vw" preload className="h-auto w-full" />
            </Window>
            <div className="absolute -right-4 bottom-0 hidden w-44 overflow-hidden rounded-t-[1.5rem] border-[5px] border-b-0 border-slate-700 bg-white shadow-2xl shadow-black/50 lg:block xl:-right-12">
              <ProductScreenshot screen="phone" alt="The same inventory screen on a phone" sizes="176px" className="h-80 w-full object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      {/* Facts */}
      <div className="border-b border-slate-200 bg-white">
        <ul className="mx-auto grid max-w-5xl divide-y divide-slate-200 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {p.facts.map((f) => (
            <li key={f.title} className="py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0"><b className="block font-semibold text-slate-900">{f.title}</b><span className="text-sm text-slate-500">{f.text}</span></li>
          ))}
        </ul>
      </div>

      {/* Capabilities */}
      <Section id="capabilities" center eyebrow="Capabilities" title="Everything a pharmacy needs to know its stock and its money" text="Built with pharmacists in Ethiopia, around the way a counter actually works.">
        <div className="flex flex-col gap-20 lg:gap-28">
          {p.capabilities.map((c, i) => (
            <div key={c.tag} className={`grid items-center gap-10 lg:gap-16 ${i % 2 ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-[1fr_1.2fr]"}`}>
              <div className={`max-w-xl text-left ${i % 2 ? "lg:order-2" : ""}`}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><c.icon className="h-5 w-5" /></span>
                <p className="eyebrow mt-5">{c.tag}</p>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{c.title}</h3>
                <p className="mt-4 text-lg leading-relaxed">{c.text}</p>
                <ul className="mt-6 space-y-3">{c.points.map((pt) => <li key={pt} className="flex gap-3"><Tick />{pt}</li>)}</ul>
              </div>
              <Window><ProductScreenshot screen={c.screen} alt={c.alt} sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" /></Window>
            </div>
          ))}
        </div>
      </Section>

      {/* Trust */}
      <Section id="security" alt center eyebrow="Security and reliability" title="Enterprise-grade foundations" text="The guarantees that matter when the system holds your stock, your money and your staff's work.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.trust.map((t) => (
            <div key={t.title} className="rounded-2xl border border-slate-200 bg-white p-7 text-left">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white"><t.icon className="h-5 w-5" /></span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Enterprise */}
      <Section id="enterprise" eyebrow="Enterprise" title="For chains, wholesalers and organisations" text="Single pharmacies sign up on their own at pharmatracket.com. Larger organisations work directly with the ShebaByte team.">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div className="rounded-3xl bg-slate-900 p-8 text-white sm:p-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-400 uppercase">Enterprise plan</p>
            <p className="mt-4 text-4xl font-bold tracking-tight">Custom</p>
            <p className="mt-1 text-slate-400">Priced for your number of branches</p>
            <ul className="mt-8 space-y-3 text-sm text-slate-200">
              {["Everything in PharmaTrack Pro", "Set-up of your stock and staff training", "A named contact person", "Invoice and bank-transfer payment", "Multi-branch reporting and stock transfers on the roadmap"].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden />{t}</li>
              ))}
            </ul>
            <Link href="/#contact" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-blue-50">Talk to us <ArrowRight className="h-4 w-4" /></Link>
            <p className="mt-4 text-center text-xs text-slate-400">Or compare all plans at <a href={p.pricingUrl} className="underline hover:text-white">pharmatracket.com/pricing</a></p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {p.enterprise.map((e) => (
              <div key={e.title} className="rounded-2xl border border-slate-200 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><e.icon className="h-5 w-5" /></span>
                <h3 className="mt-4 font-semibold text-slate-900">{e.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" alt center eyebrow="How it works" title="Selling on day one" text="No hardware to buy and nothing to install.">
        <ol className="grid gap-6 md:grid-cols-3">
          {p.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 text-left">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section id="faq" center eyebrow="FAQ" title="Questions pharmacy owners ask">
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200 text-left">
          {p.faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {f.q}<Plus className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-45" />
              </summary>
              <p className="pb-5 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-left text-lg">
          Still comparing options? <Link href="/guides/choose-pharmacy-software-ethiopia" className="font-semibold text-blue-600 hover:underline">How to choose pharmacy management software in Ethiopia <ArrowRight className="inline h-4 w-4" /></Link>
        </p>
      </Section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-900 px-8 py-16 text-center">
          <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-blue-600/40 blur-3xl" aria-hidden />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Try {p.name} free for {p.trialDays} days</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">Set up in a day. No payment details needed to start. For several branches, talk to us first.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={p.signupUrl} className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-blue-50">Start free trial <ArrowUpRight className="h-4 w-4" /></a>
              <Link href="/#contact" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Talk to us</Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={jsonLd} />
      <JsonLd data={faqLd(p.faqs)} />
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Products", "/#products"], [p.name, `/products/${p.slug}`]])} />
    </main>
  );
}
