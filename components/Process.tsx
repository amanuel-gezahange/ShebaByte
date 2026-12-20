import { steps } from "@/lib/data";
import Section from "./Section";

export default function Process() {
  return (
    <Section id="process" alt eyebrow="How it works" title="From first message to launch" text="Four clear steps, with regular updates, so you always know where your project stands.">
      <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="relative border-t border-white/15 pt-6">
            <i className="absolute -top-px left-0 h-px w-16 bg-gradient-to-r from-cyan to-transparent" aria-hidden />
            <span className="font-display text-gradient text-4xl font-bold" aria-hidden>0{i + 1}</span>
            <h3 className="mt-3 text-lg font-semibold text-fg">{s.title}</h3>
            <p className="mt-1.5 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
