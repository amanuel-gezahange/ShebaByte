import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import type { Metadata } from "next";
import { faqs } from "@/lib/data";
import { JsonLd, faqLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/", languages: { en: "/", am: "/am", "x-default": "/" } } };

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Reviews />
      <Services />
      <Process />
      <WhyUs />
      <FAQ />
      <Contact />
      <JsonLd data={faqLd(faqs)} />
    </main>
  );
}
