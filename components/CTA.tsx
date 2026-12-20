import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { contact } from "@/lib/data";

export default function CTA() {
  return (
    <section className="px-5">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-raised px-6 py-16 text-center sm:px-10">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] max-w-none -translate-x-1/2 rounded-full bg-brand/50 blur-3xl" aria-hidden />
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight text-fg md:text-4xl">Tell us what your business needs</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg">A clear idea or just a problem to solve: either is a fine place to start. The first conversation is free.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-6 !py-3"><MessageCircle className="h-4 w-4" aria-hidden /> Message us on WhatsApp</a>
            <Link href="/#contact" className="btn btn-outline !px-6 !py-3">Send a message <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
