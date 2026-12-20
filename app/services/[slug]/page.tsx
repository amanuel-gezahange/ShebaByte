import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { contact, services, steps } from "@/lib/data";
import { guides } from "@/lib/guides";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/lib/seo";
import Section from "@/components/Section";
import CTA from "@/components/CTA";
import { FaqList } from "@/components/FAQ";

type Props = { params: Promise<{ slug: string }> };

// Only the services listed in lib/data.ts exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { title: `${s.title} · ShebaByte`, description: s.description, type: "website", url },
    twitter: { card: "summary_large_image", title: `${s.title} · ShebaByte`, description: s.description },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const related = guides.filter((g) => g.service === s.slug);

  return (
    <main id="main">
      {/* Hero */}
      <section className="hero-bg border-b border-white/10 pt-32 pb-20">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5">
          <nav aria-label="Breadcrumb" className="text-sm text-dim">
            <Link href="/" className="hover:text-fg">ShebaByte</Link> <span aria-hidden>/</span> <Link href="/#services" className="hover:text-fg">Services</Link> <span aria-hidden>/</span> <span className="text-fg">{s.name}</span>
          </nav>
          <span className="icon-tile mt-6"><s.icon className="h-6 w-6" aria-hidden /></span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:leading-[1.1]">{s.title}</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {s.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-6 !py-3"><MessageCircle className="h-4 w-4" aria-hidden /> Message us on WhatsApp</a>
            <Link href="/#contact" className="btn btn-outline !px-6 !py-3">Send a message <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <p className="mt-4 text-sm text-dim">Free first conversation · fixed price before we start · you own what we build</p>
        </div>
      </section>

      {/* What's included */}
      <Section id="included" center eyebrow="What you get" title={`What's included in ${s.name.toLowerCase()}`}>
        <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {s.includes.map((i) => (
            <div key={i.title} className="card p-7">
              <CheckCircle2 className="h-6 w-6 text-cyan" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-fg">{i.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{i.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Good for */}
      <Section id="good-for" alt eyebrow="Who it's for" title="A good fit for" text="Businesses in Addis Ababa and across Ethiopia come to us for work like this.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.goodFor.map((g) => (
            <li key={g} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-4 font-medium text-fg"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />{g}</li>
          ))}
        </ul>
      </Section>

      {/* Process */}
      <Section id="process" center eyebrow="How it works" title="From first message to launch" text="Clear steps and regular updates, so you always know where your project stands.">
        <ol className="grid gap-x-8 gap-y-10 text-left sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <li key={st.title} className="border-t border-white/15 pt-6">
              <span className="font-display text-gradient text-4xl font-bold" aria-hidden>0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold text-fg">{st.title}</h3>
              <p className="mt-1.5 leading-relaxed">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section id="faq" alt center eyebrow="FAQ" title={`${s.name}: common questions`}>
        <FaqList faqs={s.faqs} />
        {related.length > 0 && (
          <div className="mx-auto mt-12 max-w-3xl text-left">
            <h3 className="text-lg font-semibold text-fg">Want to read more first?</h3>
            <ul className="mt-3 space-y-2 text-lg">
              {related.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className="link">{g.title} <ArrowRight className="inline h-4 w-4" aria-hidden /></Link></li>)}
            </ul>
          </div>
        )}
      </Section>

      {/* Other services */}
      <Section id="more" center eyebrow="More from ShebaByte" title="Other services">
        <div className="grid gap-5 text-left md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group card card-hover p-7">
              <span className="icon-tile"><o.icon className="h-5 w-5" aria-hidden /></span>
              <h3 className="mt-5 text-lg font-semibold text-fg">{o.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{o.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </Section>

      <div className="pb-24"><CTA /></div>

      <JsonLd data={serviceLd(s)} />
      <JsonLd data={faqLd(s.faqs)} />
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Services", "/#services"], [s.name, `/services/${s.slug}`]])} />
    </main>
  );
}
