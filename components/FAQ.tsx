import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import Section from "./Section";

/** The question list itself, shared by the home page and the service pages. */
export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-white/10 border-y border-white/10 text-left">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {f.q}<Plus className="h-5 w-5 shrink-0 text-accent transition group-open:rotate-45" aria-hidden />
          </summary>
          <p className="pb-5 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}


export default function FAQ() {
  return (
    <Section id="faq" center eyebrow="FAQ" title="Questions we hear most">
      <FaqList faqs={faqs} />
    </Section>
  );
}
