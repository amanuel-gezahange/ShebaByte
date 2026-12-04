import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pillars, services } from "@/lib/data";
import Section from "./Section";

export default function Services() {
  return (
    <Section id="services" center eyebrow="What we do" title="Software, websites and systems built around your business" text="ShebaByte is a software development company in Ethiopia. We design and build digital solutions that help businesses in Addis Ababa and across the country work better and grow.">
      <div className="grid gap-6 text-left sm:grid-cols-2">
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-600 text-white"><s.icon className="h-6 w-6" aria-hidden /></span>
            <h3 className="mt-6 text-xl font-semibold text-slate-900">{s.name}</h3>
            <p className="mt-2 leading-relaxed">{s.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">Learn more<span className="sr-only"> about {s.name.toLowerCase()} in Ethiopia</span> <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
          </Link>
        ))}
      </div>
      <div className="mt-12 grid gap-8 border-t border-slate-200 pt-12 text-left lg:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><p.icon className="h-5 w-5" aria-hidden /></span>
            <div>
              <h3 className="font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
