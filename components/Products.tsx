import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { pharmatrack as p } from "@/lib/data";
import { ProductScreenshot, Window } from "./ProductScreenshot";
import Section from "./Section";

export default function Products() {
  return (
    // Lands with the heading just under the navbar (skipping the section's top padding), so the product card is in view.
    <Section id="products" alt center scrollMt="-scroll-mt-2" eyebrow="Our products" title="Software we build, run and support" text="Alongside custom projects, ShebaByte builds its own products: ready to use, priced in birr, and backed by the same team.">
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid items-center gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold tracking-wide text-white">{p.name}</span>
              <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">{p.category}</span>
            </div>
            <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{p.tagline}</h3>
            <p className="mt-4 leading-relaxed">{p.summary}</p>
            <ul className="mt-6 space-y-2.5">
              {p.capabilities.map((c) => (
                <li key={c.tag} className="flex gap-3 text-sm"><CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-blue-600" /><span><b className="font-semibold text-slate-900">{c.tag}.</b> {c.title}.</span></li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/products/${p.slug}`} className="btn">Explore {p.name} <ArrowRight className="h-4 w-4" /></Link>
              <a href={p.url} className="btn btn-outline">Visit site <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
          <Window>
            <ProductScreenshot screen="inventory" alt="PharmaTrack's inventory screen on a computer" sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" />
          </Window>
        </div>
        <ul className="grid divide-y divide-slate-200 border-t border-slate-200 bg-slate-50 text-left sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {p.facts.map((f) => (
            <li key={f.title} className="px-8 py-5"><b className="block text-sm font-semibold text-slate-900">{f.title}</b><span className="text-sm text-slate-500">{f.text}</span></li>
          ))}
        </ul>
      </article>
    </Section>
  );
}
