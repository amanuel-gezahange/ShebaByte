import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { contact, services } from "@/lib/data";
import { guides } from "@/lib/guides";
import { locations } from "@/lib/locations";
import { JsonLd, breadcrumbLd, faqLd, locationLd } from "@/lib/seo";
import Section from "@/components/Section";
import CTA from "@/components/CTA";
import { FaqList } from "@/components/FAQ";

type Props = { params: Promise<{ slug: string }> };

// Only the cities listed in lib/locations.ts exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => locations.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = locations.find((x) => x.slug === slug);
  if (!l) return {};
  const url = `/locations/${l.slug}`;
  return {
    title: l.title,
    description: l.description,
    alternates: { canonical: url },
    openGraph: { title: `${l.title} · ShebaByte`, description: l.description, type: "website", url },
    twitter: { card: "summary_large_image", title: `${l.title} · ShebaByte`, description: l.description },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const l = locations.find((x) => x.slug === slug);
  if (!l) notFound();
  const others = locations.filter((x) => x.slug !== l.slug);
  const reading = l.guides.map((s) => guides.find((g) => g.slug === s)).filter((g) => g !== undefined);

  return (
    <main id="main">
      {/* Hero */}
      <section className="hero-bg border-b border-white/10 pt-32 pb-20">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5">
          <nav aria-label="Breadcrumb" className="text-sm text-dim">
            <Link href="/" className="hover:text-fg">ShebaByte</Link> <span aria-hidden>/</span> <span className="text-fg">{l.name}</span>
          </nav>
          <span className="icon-tile mt-6"><MapPin className="h-6 w-6" aria-hidden /></span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:leading-[1.1]">{l.title}</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {l.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-6 !py-3"><MessageCircle className="h-4 w-4" aria-hidden /> Message us on WhatsApp</a>
            <Link href="/#contact" className="btn btn-outline !px-6 !py-3">Send a message <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <p className="mt-4 text-sm text-dim">Free first conversation · fixed price before we start · you own what we build</p>
        </div>
      </section>

      {/* Services */}
      <Section id="services" center eyebrow="What we build" title={`Our services in ${l.name}`}>
        <div className="grid gap-5 text-left sm:grid-cols-2">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group card card-hover p-7">
              <span className="icon-tile"><s.icon className="h-5 w-5" aria-hidden /></span>
              <h3 className="mt-5 text-lg font-semibold text-fg">{s.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{s.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Who we work with here */}
      <Section id="businesses" alt eyebrow="Who it's for" title={`Businesses we work with in ${l.name}`}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {l.sectors.map((s) => (
            <li key={s.title} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div><h3 className="font-semibold text-fg">{s.title}</h3><p className="mt-1 text-sm leading-relaxed">{s.text}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      {/* How we work with you */}
      <Section id="how" eyebrow="How it works" title={`Working with us from ${l.name}`}>
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {l.how.map((t, i) => (
            <li key={t} className="border-t border-white/15 pt-6">
              <span className="font-display text-gradient text-4xl font-bold" aria-hidden>0{i + 1}</span>
              <p className="mt-3 leading-relaxed">{t}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section id="faq" alt center eyebrow="FAQ" title={`${l.name}: common questions`}>
        <FaqList faqs={l.faqs} />
        {reading.length > 0 && (
          <div className="mx-auto mt-12 max-w-3xl text-left">
            <h3 className="text-lg font-semibold text-fg">Useful reading</h3>
            <ul className="mt-3 space-y-2 text-lg">
              {reading.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className="link">{g.title} <ArrowRight className="inline h-4 w-4" aria-hidden /></Link></li>)}
            </ul>
          </div>
        )}
      </Section>

      {/* Other cities */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-bold tracking-tight text-fg">We also work with businesses in</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => <li key={o.slug}><Link href={`/locations/${o.slug}`} className="btn btn-outline">{o.name}</Link></li>)}
          </ul>
          <p className="mt-6">Somewhere else in Ethiopia? We work with businesses across the country by phone, WhatsApp and video call.</p>
        </div>
      </section>

      <div className="pb-24"><CTA /></div>

      <JsonLd data={locationLd(l)} />
      <JsonLd data={faqLd(l.faqs)} />
      <JsonLd data={breadcrumbLd([["Home", "/"], [l.name, `/locations/${l.slug}`]])} />
    </main>
  );
}
