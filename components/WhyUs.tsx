import { reasons } from "@/lib/data";
import Section from "./Section";

export default function WhyUs() {
  return (
    <Section id="why" eyebrow="Why ShebaByte" title="Four promises, to every client">
      <div className="grid gap-5 sm:grid-cols-2">
        {reasons.map((r) => (
          <div key={r.title} className="card flex gap-5 p-7">
            <span className="icon-tile"><r.icon className="h-5 w-5" aria-hidden /></span>
            <div>
              <h3 className="text-lg font-semibold text-fg">{r.title}</h3>
              <p className="mt-1.5 leading-relaxed">{r.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
