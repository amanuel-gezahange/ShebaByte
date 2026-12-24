import Link from "next/link";
import Logo from "./Logo";
import LinkedInIcon from "./LinkedInIcon";
import { contact, services } from "@/lib/data";
import { locations } from "@/lib/locations";

const cols = [
  { h: "Services", l: services.map((s) => [s.name, `/services/${s.slug}`]) },
  { h: "Where we work", l: locations.map((l) => [l.name, `/locations/${l.slug}`]) },
  { h: "Company", l: [["How it works", "/#process"], ["Why us", "/#why"], ["Guides", "/guides"], ["FAQ", "/#faq"], ["Contact", "/#contact"], ["Reviews", "/reviews"], ["Leave a review", "/review"], ["አማርኛ", "/am"]] },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.3fr_0.9fr_1fr_1.3fr]">
        <div><Logo /><p className="mt-4 max-w-xs leading-relaxed">Your business is our business. A software development company in Ethiopia, building technology with care.</p></div>
        {cols.map((c) => (
          <div key={c.h}>
            <h3 className="mb-4 font-semibold text-fg">{c.h}</h3>
            <ul className="space-y-1">{c.l.map(([t, h]) => <li key={t}><Link href={h} className="inline-block py-1 hover:text-fg">{t}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 font-semibold text-fg">Contact</h3>
          <ul className="space-y-1">
            <li className="py-1">{contact.address}</li>
            {contact.phones.map((p) => <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className="inline-block py-1 hover:text-fg">{p}</a></li>)}
            <li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-fg">WhatsApp</a></li>
            <li><a href={`mailto:${contact.email}`} className="inline-block py-1 hover:text-fg">{contact.email}</a></li>
            {contact.linkedin && <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 hover:text-fg"><LinkedInIcon className="h-4 w-4" />LinkedIn</a></li>}
            {contact.profiles.map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer me" className="inline-block py-1 hover:text-fg">{u.includes("google.com/maps") ? "Google Maps" : new URL(u).hostname.replace(/^www\./, "").split(".")[0].replace(/^./, (c) => c.toUpperCase())}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        {/* Right padding keeps the text clear of the floating WhatsApp button. */}
        <p className="mx-auto max-w-6xl py-6 pr-24 pl-5 text-xs text-dim">© {new Date().getFullYear()} ShebaByte. All rights reserved. · Crown icon from <a href="https://game-icons.net" target="_blank" rel="noopener noreferrer" className="underline hover:text-fg">game-icons.net</a> (CC BY 3.0)</p>
      </div>
    </footer>
  );
}
