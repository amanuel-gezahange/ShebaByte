import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { guides } from "@/lib/guides";
import { ethiopic } from "@/lib/fonts";
import { JsonLd, articleLd, breadcrumbLd } from "@/lib/seo";
import CTA from "@/components/CTA";

type Props = { params: Promise<{ slug: string }> };

// Only the guides listed in lib/guides.ts exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// The few fixed words on the page, for guides written in Amharic.
const words = {
  en: { by: "By the ShebaByte team", next: "Next step", or: "Or ", chat: "book a free chat", tell: " and tell us about your business.", more: "More guides", read: "Read", other: "ይህን መመሪያ በአማርኛ ያንብቡ" },
  am: { by: "በShebaByte ቡድን", next: "ቀጣይ እርምጃ", or: "ወይም ", chat: "በነፃ እንወያይ", tell: "፤ ስለ ንግድዎ ይንገሩን።", more: "ተጨማሪ መመሪያዎች", read: "ያንብቡ", other: "Read this guide in English" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  const url = `/guides/${g.slug}`;
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: url, ...(g.twin ? { languages: { [g.lang ?? "en"]: url, [g.lang ? "en" : "am"]: `/guides/${g.twin}` } } : {}) },
    openGraph: { title: g.title, description: g.description, type: "article", url, publishedTime: g.date, modifiedTime: g.date, authors: ["ShebaByte"], ...(g.lang ? { locale: "am_ET" } : {}) },
    twitter: { card: "summary_large_image", title: g.title, description: g.description },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const w = words[g.lang ?? "en"];
  const twin = guides.find((x) => x.slug === g.twin);
  // Three guides in the same language, those about the same service first.
  const same = guides.filter((x) => x.slug !== g.slug && x.lang === g.lang);
  const others = [...same.filter((x) => g.service && x.service === g.service), ...same.filter((x) => !g.service || x.service !== g.service)].slice(0, 3);

  return (
    <main id="main" lang={g.lang} className={g.lang ? `[--font-display:inherit] ${ethiopic.className}` : undefined}>
      <article>
        <header className="hero-bg border-b border-white/10 pt-32 pb-14">
          <div className="mx-auto max-w-3xl px-5">
            <nav aria-label="Breadcrumb" className="text-sm text-dim">
              <Link href="/" className="hover:text-fg">ShebaByte</Link> <span aria-hidden>/</span> <Link href="/guides" lang="en" className="hover:text-fg">Guides</Link>
            </nav>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:leading-[1.1]">{g.title}</h1>
            <p className="mt-5 text-sm text-dim">{w.by} · <time dateTime={g.date}>{formatDate(g.date)}</time></p>
            {twin && <p className="mt-3 text-sm"><Link href={`/guides/${twin.slug}`} lang={twin.lang ?? "en"} className={`link ${twin.lang ? ethiopic.className : ""}`}>{w.other}</Link></p>}
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 py-14 text-lg leading-relaxed">
          <p className="text-xl leading-relaxed text-fg/90">{g.intro}</p>
          {g.sections.map((s) => (
            <section key={s.h} className="mt-12">
              <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">{s.h}</h2>
              {s.p?.map((t) => <p key={t} className="mt-4">{t}</p>)}
              {s.list && (
                <ul className="mt-5 list-disc space-y-3 pl-6 marker:text-accent">
                  {s.list.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-14 rounded-2xl border border-accent/30 bg-accent/10 p-7">
            <p className="eyebrow">{w.next}</p>
            <Link href={g.next[1]} className="inline-flex items-center gap-2 text-xl font-semibold text-fg hover:text-accent">{g.next[0]} <ArrowRight className="h-5 w-5 shrink-0" /></Link>
            <p className="mt-2 text-base">{w.or}<Link href={g.lang ? "/am#contact" : "/#contact"} className="link">{w.chat}</Link>{w.tell}</p>
          </div>
        </div>
      </article>

      <section className="border-t border-white/10 bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-bold tracking-tight text-fg">{w.more}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/guides/${o.slug}`} className="group card card-hover p-6">
                <h3 className="font-semibold text-fg">{o.title}</h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">{w.read} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="py-24" lang="en"><CTA /></div>

      <JsonLd data={articleLd(g)} />
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Guides", "/guides"], [g.title, `/guides/${g.slug}`]])} />
    </main>
  );
}
