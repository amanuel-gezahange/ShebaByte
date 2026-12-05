import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle, Plus } from "lucide-react";
import { contact, pharmatrack, services, steps } from "@/lib/data";
import { guides } from "@/lib/guides";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/lib/seo";
import Section from "@/components/Section";
import CTA from "@/components/CTA";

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
  const guide = guides.find((g) => g.service === s.slug);

  return (
    <main id="main">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50/70 to-white pt-32 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#2563eb0d_1px,transparent_1px),linear-gradient(to_bottom,#2563eb0d_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-900">ShebaByte</Link> <span aria-hidden>/</span> <Link href="/#services" className="hover:text-slate-900">Services</Link> <span aria-hidden>/</span> <span className="text-slate-900">{s.name}</span>
          </nav>
          <span className="mt-6 grid h-12 w-12 place-items-center rounded-xl bg-blue-600 text-white"><s.icon className="h-6 w-6" aria-hidden /></span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.1]">{s.title}</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-600">
            {s.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn !px-6 !py-3">Book a free chat <ArrowRight className="h-4 w-4" /></Link>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline !px-6 !py-3"><MessageCircle className="h-4 w-4" /> WhatsApp us</a>
          </div>
          <p className="mt-4 text-sm text-slate-500">Free first conversation · fixed price before we start · you own what we build</p>
        </div>
      </section>

      {/* What's included */}
      <Section id="included" center eyebrow="What you get" title={`What's included in ${s.name.toLowerCase()}`}>
        <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {s.includes.map((i) => (
            <div key={i.title} className="rounded-2xl border border-slate-200 bg-white p-7">
              <CheckCircle2 className="h-6 w-6 text-blue-600" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{i.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{i.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Good for */}
      <Section id="good-for" alt eyebrow="Who it's for" title="A good fit for" text="Businesses in Addis Ababa and across Ethiopia come to us for work like this.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.goodFor.map((g) => (
            <li key={g} className="flex gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 font-medium text-slate-900"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden />{g}</li>
          ))}
        </ul>
        {s.slug === "business-management-systems" && (
          <p className="mt-8 text-lg">
            Running a pharmacy? <Link href={`/products/${pharmatrack.slug}`} className="font-semibold text-blue-600 hover:underline">See {pharmatrack.name}, our pharmacy management software <ArrowRight className="inline h-4 w-4" /></Link>
          </p>
        )}
      </Section>

      {/* Process */}
      <Section id="process" center eyebrow="How it works" title="From first call to launch" text="Clear steps and regular updates, so you always know where your project stands.">
        <ol className="grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <li key={st.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{st.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section id="faq" alt center eyebrow="FAQ" title={`${s.name}: common questions`}>
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200 text-left">
          {s.faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {f.q}<Plus className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-5 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        {guide && (
          <p className="mx-auto mt-10 max-w-3xl text-left text-lg">
            Want to read more first? <Link href={`/guides/${guide.slug}`} className="font-semibold text-blue-600 hover:underline">{guide.title} <ArrowRight className="inline h-4 w-4" /></Link>
          </p>
        )}
      </Section>

      {/* Other services */}
      <Section id="more" center eyebrow="More from ShebaByte" title="Other services">
        <div className="grid gap-5 text-left md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><o.icon className="h-5 w-5" aria-hidden /></span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{o.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{o.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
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
