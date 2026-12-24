import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { contact } from "@/lib/data";
import { getReviewStats } from "@/lib/reviews";
import Stars from "./Stars";

const promises = ["Free first chat", "Fixed price in birr", "You own what we build"];

/* A decorative picture of the range of work: a website, a phone app and a business tool, drawn in code.
   Deliberately abstract, so it does not suggest one particular kind of product. Hidden from screen readers. */
function Visual() {
  return (
    <div className="relative mx-auto w-full max-w-lg pb-10 lg:max-w-none" aria-hidden>
      <div className="absolute -inset-8 rounded-full bg-brand/25 blur-3xl" />
      {/* website in a browser window */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-raised shadow-2xl shadow-black/60">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-white/5" />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <i className="h-2.5 w-16 rounded-full bg-fg/80" />
            <span className="flex gap-3"><i className="h-2 w-8 rounded-full bg-white/15" /><i className="h-2 w-8 rounded-full bg-white/15" /><i className="h-2 w-8 rounded-full bg-white/15" /></span>
          </div>
          <div className="mt-6 rounded-xl bg-gradient-to-br from-brand via-brand/70 to-cyan/70 p-6 sm:p-7">
            <i className="block h-3.5 w-3/5 rounded-full bg-white/90" />
            <i className="mt-2.5 block h-3.5 w-2/5 rounded-full bg-white/90" />
            <i className="mt-5 block h-2 w-1/2 rounded-full bg-white/40" />
            <i className="mt-6 block h-8 w-28 rounded-full bg-white" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-ink/60 p-3.5">
                <i className={`block h-7 w-7 rounded-lg ${["bg-accent/30", "bg-cyan/30", "bg-gold/30"][i]}`} />
                <i className="mt-3 block h-2 w-4/5 rounded-full bg-white/25" /><i className="mt-1.5 block h-2 w-3/5 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* phone app */}
      <div className="absolute right-3 bottom-0 w-32 rounded-[1.4rem] border border-white/15 bg-ink p-2.5 shadow-2xl shadow-black/70 sm:-right-4 sm:w-36">
        <i className="mx-auto block h-1 w-8 rounded-full bg-white/20" />
        <div className="mt-3 rounded-xl bg-gradient-to-br from-cyan/40 to-brand/40 p-3"><i className="block h-2 w-3/4 rounded-full bg-white/90" /><i className="mt-1.5 block h-2 w-1/2 rounded-full bg-white/50" /></div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="mt-2 flex items-center gap-2 rounded-lg bg-white/5 p-2"><i className="h-5 w-5 shrink-0 rounded-md bg-white/15" /><i className="h-1.5 flex-1 rounded-full bg-white/20" /></div>
        ))}
        <i className="mt-2.5 block h-6 rounded-full bg-brand" />
      </div>
      {/* a small tool panel */}
      <div className="absolute bottom-2 -left-2 w-44 rounded-xl border border-white/10 bg-raised p-4 shadow-2xl shadow-black/70 sm:-left-8">
        <i className="block h-2 w-16 rounded-full bg-white/30" />
        <div className="mt-3 flex h-14 items-end gap-1.5">
          {[45, 70, 55, 85, 65, 100].map((h, i) => <i key={i} className={`flex-1 rounded-t ${i === 5 ? "bg-gradient-to-t from-brand to-cyan" : "bg-white/10"}`} style={{ height: `${h}%` }} />)}
        </div>
      </div>
    </div>
  );
}

export default async function Hero() {
  const { count, average } = await getReviewStats();
  return (
    <section className="hero-bg border-b border-white/10 pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wide text-fg"><i className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />Software company in Ethiopia</span>
          <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-bold tracking-tight text-fg sm:text-6xl lg:text-[4rem]">
            Software built around <span className="text-gradient">how your business works.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            ShebaByte builds websites, mobile apps, custom software, ERP systems and AI solutions for businesses in Addis Ababa and across Ethiopia. Whatever your business needs, you get a fixed price before we start and a team that stays after launch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-6 !py-3.5 !text-base"><MessageCircle className="h-5 w-5" aria-hidden /> Message us on WhatsApp</a>
            <Link href="/#contact" className="btn btn-outline !px-6 !py-3.5 !text-base">Send a message <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          {count > 0 && (
            <Link href="/#reviews" className="card card-hover mt-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1 !rounded-full px-5 py-2.5">
              <Stars rating={average} className="h-5 w-5" />
              <span className="text-sm"><b className="text-base font-bold text-fg">{average.toFixed(1)}</b> from {count.toLocaleString("en-US")} client {count === 1 ? "review" : "reviews"}</span>
              <ArrowRight className="h-4 w-4 text-accent" aria-hidden />
            </Link>
          )}
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {promises.map((p) => <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 text-cyan" aria-hidden />{p}</li>)}
          </ul>
        </div>
        <Visual />
      </div>
    </section>
  );
}
