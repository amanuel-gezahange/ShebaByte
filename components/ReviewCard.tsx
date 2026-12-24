import type { Review } from "@/lib/reviews";
import ReviewQuote from "./ReviewQuote";
import Stars from "./Stars";

const initials = (name: string) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Addis_Ababa" });

/** A compact review card: long quotes are clamped, with a toggle to read the rest. */
export default function ReviewCard({ r, small }: { r: Review; small?: boolean }) {
  return (
    <figure className={`card flex h-full flex-col ${small ? "p-5" : "p-6"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Stars rating={r.rating} className="h-4 w-4" />
        {r.service ? <span className="rounded-full border border-white/10 px-3 py-0.5 text-xs text-muted">{r.service}</span> : <time dateTime={r.created_at} className="text-xs text-dim">{formatDate(r.created_at)}</time>}
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <ReviewQuote text={r.quote} lines={small ? 3 : 4} className={small ? "text-sm" : "text-[0.95rem]"} />
      </div>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-cyan text-xs font-bold text-white" aria-hidden>{initials(r.name)}</span>
        <span className="min-w-0">
          <b className="block truncate text-sm font-semibold text-fg">{r.name}</b>
          <span className="block truncate text-xs text-dim">{[r.role, r.business].filter(Boolean).join(", ") || (r.service ? formatDate(r.created_at) : "")}</span>
        </span>
      </figcaption>
    </figure>
  );
}
