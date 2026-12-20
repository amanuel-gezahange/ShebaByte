"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const allLinks = [
  { href: "/#reviews", label: "Reviews" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "How it works" },
  { href: "/#why", label: "Why us" },
  { href: "/review", label: "Leave a review" },
  { href: "/guides", label: "Guides" },
  { href: "/am", label: "አማርኛ" },
];

export default function Navbar({ hasReviews }: { hasReviews: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const links = allLinks.filter((l) => hasReviews || l.href !== "/#reviews");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);
  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {links.map((l) => (<Link key={l.href} href={l.href} className="py-2 text-muted transition hover:text-fg">{l.label}</Link>))}
          <Link href="/#contact" className="btn">Get in touch</Link>
        </nav>
        <button className="grid h-10 w-10 place-items-center text-fg lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-raised lg:hidden">
          <div className="flex flex-col px-5 py-3 font-medium text-fg">
            {[...links, { href: "/#contact", label: "Get in touch" }].map((l) => (<Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3">{l.label}</Link>))}
          </div>
        </nav>
      )}
    </header>
  );
}
