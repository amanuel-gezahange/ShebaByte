"use client";
import { useActionState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions";
import { contact, needs } from "@/lib/data";
import LinkedInIcon from "./LinkedInIcon";

const initial: ContactState = { ok: false, message: "" };
const iconCls = "mt-0.5 h-5 w-5 shrink-0 text-accent";
const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export default function Contact() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const v = state.values;
  const err = (k: string) => state.errors?.[k] && <span id={`${k}-err`} className="mt-1.5 block text-xs font-normal text-rose-300">{state.errors[k]}</span>;
  const inv = (k: string) => ({ "aria-invalid": !!state.errors?.[k], "aria-describedby": state.errors?.[k] ? `${k}-err` : undefined });

  return (
    <section id="contact" className="hero-bg scroll-mt-16 border-t border-white/10 py-20 sm:py-28">
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="text-3xl font-bold tracking-tight text-fg md:text-[2.6rem] md:leading-[1.1]">Let&apos;s talk about your business</h2>
          <p className="mt-4 text-lg leading-relaxed">The quickest way is WhatsApp or a phone call. Prefer to write? Use the form, and we reply within one working day.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-6 !py-3.5 !text-base"><MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp</a>
            <a href={tel(contact.phones[0])} className="btn btn-outline !px-6 !py-3.5 !text-base"><Phone className="h-5 w-5" aria-hidden /> Call {contact.phones[0]}</a>
          </div>
          <ul className="mt-10 space-y-5">
            <li className="flex gap-4"><Mail className={iconCls} aria-hidden /><div><b className="block font-semibold text-fg">Email</b><a href={`mailto:${contact.email}`} className="inline-block py-0.5 hover:text-fg">{contact.email}</a></div></li>
            <li className="flex gap-4"><MapPin className={iconCls} aria-hidden /><div><b className="block font-semibold text-fg">Address</b>{contact.address}</div></li>
            {contact.linkedin && <li className="flex gap-4"><LinkedInIcon className={iconCls} /><div><b className="block font-semibold text-fg">LinkedIn</b><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Follow ShebaByte</a></div></li>}
          </ul>
        </div>
        {state.ok ? (
          <div className="card grid place-items-center p-10 text-center" role="status">
            <div><CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-400" aria-hidden /><h3 className="text-xl font-bold text-fg">Message sent</h3><p className="mt-2">{state.message}</p></div>
          </div>
        ) : (
          <form action={action} className="space-y-5 rounded-2xl border border-white/10 bg-raised p-6 sm:p-8" noValidate>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <label className="block text-sm font-medium text-fg">Name<input name="name" autoComplete="name" maxLength={100} required defaultValue={v?.name} placeholder="What should we call you?" className="input mt-1.5" {...inv("name")} />{err("name")}</label>
            <label className="block text-sm font-medium text-fg">Phone or email<input name="contact" maxLength={200} required defaultValue={v?.contact} placeholder="09… or you@company.com" className="input mt-1.5" {...inv("contact")} />{err("contact")}</label>
            <label className="block text-sm font-medium text-fg">What do you need?
              <select name="need" defaultValue={v?.need ?? needs[needs.length - 1]} className="input mt-1.5">{needs.map((n) => <option key={n}>{n}</option>)}</select>
            </label>
            <label className="block text-sm font-medium text-fg">Tell us about your business<textarea name="msg" rows={4} maxLength={5000} required defaultValue={v?.msg} placeholder="A few sentences is enough." className="input mt-1.5" {...inv("msg")} />{err("msg")}</label>
            <button className="btn w-full !py-3.5 !text-base" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
            {state.message && <p role="alert" className="text-sm text-rose-300">{state.message}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
