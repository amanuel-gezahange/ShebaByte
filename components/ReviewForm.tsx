"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Star } from "lucide-react";
import { sendReview, type ReviewState } from "@/app/actions";

const initial: ReviewState = { ok: false, message: "" };
const words = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function ReviewForm({ services, stars = 0 }: { services: string[]; stars?: number }) {
  const [state, action, pending] = useActionState(sendReview, initial);
  // The stars are kept in state so the choice survives a failed submit.
  const [rating, setRating] = useState(stars);
  const [hover, setHover] = useState(0);
  const v = state.values;
  const err = (k: string) => state.errors?.[k] && <span id={`${k}-err`} className="mt-1.5 block text-xs font-normal text-rose-300">{state.errors[k]}</span>;
  const inv = (k: string) => ({ "aria-invalid": !!state.errors?.[k], "aria-describedby": state.errors?.[k] ? `${k}-err` : undefined });
  const shown = hover || rating;

  if (state.ok) {
    return (
      <div className="card p-10 text-center" role="status">
        <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-400" aria-hidden />
        <h2 className="text-xl font-bold text-fg">Thank you for your review</h2>
        <p className="mt-2">{state.message}</p>
        <Link href="/" className="btn btn-outline mt-6">Back to the home page</Link>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-6 rounded-2xl border border-white/10 bg-raised p-6 sm:p-8" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <fieldset>
        <legend className="text-sm font-medium text-fg">Your rating</legend>
        <div className="mt-2 flex items-center gap-4">
          {/* The browser clears the form after each submit. Re-creating the stars (the key) restores the chosen one. */}
          <div key={String(pending)} className="flex" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="cursor-pointer rounded-lg p-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cyan" onMouseEnter={() => setHover(n)}>
                <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" />
                <Star className={`h-9 w-9 transition ${n <= shown ? "fill-gold text-gold" : "text-white/25"}`} aria-hidden />
                <span className="sr-only">{n} {n === 1 ? "star" : "stars"}: {words[n]}</span>
              </label>
            ))}
          </div>
          <span className="text-sm font-medium text-gold" aria-hidden>{words[shown]}</span>
        </div>
        {err("rating")}
      </fieldset>
      <label className="block text-sm font-medium text-fg">Your review<textarea name="quote" rows={5} maxLength={1500} required defaultValue={v?.quote} placeholder="What was it like working with us? What went well, and what could have been better?" className="input mt-1.5" {...inv("quote")} />{err("quote")}</label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-fg">Your name<input name="name" autoComplete="name" maxLength={100} required defaultValue={v?.name} className="input mt-1.5" {...inv("name")} />{err("name")}</label>
        <label className="block text-sm font-medium text-fg">Your role <span className="font-normal text-dim">(optional)</span><input name="role" maxLength={80} defaultValue={v?.role} placeholder="Owner, manager…" className="input mt-1.5" /></label>
      </div>
      <label className="block text-sm font-medium text-fg">Business name<input name="business" autoComplete="organization" maxLength={120} required defaultValue={v?.business} className="input mt-1.5" {...inv("business")} />{err("business")}</label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-fg">What we built for you
          <select name="service" defaultValue={v?.service ?? ""} className="input mt-1.5"><option value="">Choose…</option>{services.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="block text-sm font-medium text-fg">Phone or email <span className="font-normal text-dim">(not published)</span><input name="contact" maxLength={200} defaultValue={v?.contact} className="input mt-1.5" /></label>
      </div>
      <label className="flex gap-3 text-sm">
        <input type="checkbox" name="consent" defaultChecked={v?.consent} className="mt-0.5 h-4 w-4 shrink-0 accent-[#2563eb]" {...inv("consent")} />
        <span>ShebaByte may publish this review on its website with my name and business name.{err("consent")}</span>
      </label>
      <button className="btn w-full !py-3.5 !text-base" disabled={pending}>{pending ? "Sending…" : "Send review"}</button>
      {state.message && <p role="alert" className="text-sm text-rose-300">{state.message}</p>}
    </form>
  );
}
