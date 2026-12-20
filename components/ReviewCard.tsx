import type { Review } from "@/lib/reviews";
import Stars from "./Stars";

const initials = (name: string) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Addis_Ababa" });

export default function ReviewCard({ r, featured }: { r: Review; featured?: boolean }) {
  return (
    <figure className={`card mb-5 flex break-inside-avoid flex-col p-7 ${featured ? "border-gold/25 bg-gradient-to-br from-gold/10 to-transparent sm:p-9" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Stars rating={r.rating} className={featured ? "h-5 w-5" : "h-4 w-4"} />
        {r.service ? <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">{r.service}</span> : <time dateTime={r.created_at} className="text-xs text-dim">{formatDate(r.created_at)}</time>}
      </div>
      <blockquote className={`mt-5 break-words leading-relaxed text-fg ${featured ? "font-display text-xl sm:text-2xl sm:leading-snug" : ""}`}>{r.quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3.5 border-t border-white/10 pt-5">
        <span className="font-display grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-cyan text-sm font-bold text-white" aria-hidden>{initials(r.name)}</span>
        <span className="min-w-0">
          <b className="block font-semibold text-fg">{r.name}</b>
          <span className="block text-sm text-dim">{[r.role, r.business].filter(Boolean).join(", ")}</span>
        </span>
      </figcaption>
    </figure>
  );
}
