import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import Section from "./Section";

// Wide, narrow / narrow, wide / wide, narrow: an uneven grid instead of identical cards.
const span = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2"];

export default function Services() {
  return (
    <Section id="services" eyebrow="What we do" title="Six things we build, and build properly" text="ShebaByte is a software development company in Ethiopia. Pick what sounds closest to your problem; if you are not sure, we will help you decide.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className={`card card-hover group flex flex-col p-7 sm:p-8 ${span[i % span.length]}`}>
            <span className="icon-tile"><s.icon className="h-5 w-5" aria-hidden /></span>
            <h3 className="mt-6 text-xl font-semibold text-fg sm:text-2xl">{s.name}</h3>
            <p className="mt-2 leading-relaxed">{s.summary}</p>
            <ul className="mt-5 flex flex-1 flex-wrap content-start gap-2">
              {s.goodFor.slice(0, 3).map((g) => <li key={g} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">{g}</li>)}
            </ul>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Learn more<span className="sr-only"> about {s.name.toLowerCase()} in Ethiopia</span> <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
