import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, reasons, services } from "@/lib/data";
import { guides } from "@/lib/guides";
import { ethiopic } from "@/lib/fonts";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

// Amharic summary of the site, for people who search in Amharic. The site fonts have no Ethiopic letters, so this page uses
// the Ethiopic font for headings too (that is what [--font-display:inherit] does).
const amGuides = guides.filter((g) => g.lang === "am");

const title = "ሶፍትዌር እና ድረ-ገጽ ልማት በኢትዮጵያ — ShebaByte";
const description = "ShebaByte በኢትዮጵያ የሚገኝ የሶፍትዌር ልማት ኩባንያ ነው። ድረ-ገጽ፣ ሶፍትዌር፣ የንግድ አስተዳደር ሥርዓት እንዲሁም የሞባይል መተግበሪያ እንሠራለን።";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/am", languages: { en: "/", am: "/am", "x-default": "/" } },
  openGraph: { title, description, type: "website", url: "/am", locale: "am_ET", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

// Same order as `services` in lib/data.ts.
const serviceText: Record<string, { name: string; text: string }> = {
  "website-development": { name: "ድረ-ገጽ ዲዛይን እና ልማት", text: "በማንኛውም ስልክ ላይ በፍጥነት የሚከፈት፣ ደንበኞች በጉግል በቀላሉ የሚያገኙት እና በድርጅትዎ ላይ እምነት የሚጥሉበት ፕሮፌሽናል ድረ-ገጽ።" },
  "custom-software-development": { name: "ለድርጅትዎ የተለየ ሶፍትዌር", text: "ዝግጁ ሶፍትዌር ከሥራዎ ጋር ሳይስማማ ሲቀር፣ በድርጅትዎ የአሠራር መንገድ ላይ ተመሥርቶ የሚሠራ ሥርዓት።" },
  "business-management-systems": { name: "የንግድ አስተዳደር ሥርዓቶች", text: "የድርጅትዎን የዕለት ተዕለት ሥራ፣ ሽያጭ፣ ደንበኞች፣ ሠራተኞች እና ሪፖርቶች በአንድ ቦታ የሚይዙ ሥርዓቶች።" },
  "erp-systems": { name: "ERP ሥርዓቶች", text: "ሂሳብ አያያዝ፣ ክምችት፣ ሽያጭ፣ ግዥ እና የሰው ኃይል በአንድ ሥርዓት ውስጥ የሚያገናኝ፣ በድርጅትዎ አሠራር ላይ የተመሠረተ ERP።" },
  "ai-solutions": { name: "AI መፍትሔዎች እና አውቶሜሽን", text: "ደጋግሞ የሚደገም ሥራን የሚቀንሱ ተግባራዊ AI እና አውቶሜሽን፦ ቻትቦቶች፣ ሰነዶችን ማንበብ፣ ሪፖርቶች እና የሥራ ፍሰት።" },
  "mobile-app-development": { name: "የሞባይል መተግበሪያ ልማት", text: "ለደንበኞችዎ ወይም ለሠራተኞችዎ፣ ሰዎች በእውነት በሚጠቀሙባቸው ስልኮች እና ኔትወርክ ላይ በደንብ የሚሠሩ መተግበሪያዎች።" },
};

// Same order as `reasons` in lib/data.ts (icons are reused from there).
const promises = [
  { title: "ነፃ የመጀመሪያ ውይይት", text: "ስለ ንግድዎ እና ስለሚፈልጉት ነገር ያለምንም ክፍያ እንወያያለን።" },
  { title: "ግልጽ እና ቋሚ ዋጋ", text: "ሥራ ከመጀመራችን በፊት ሙሉውን ዋጋ በብር እናሳውቅዎታለን። የተደበቀ ክፍያ የለም።" },
  { title: "ሁሉም የእርስዎ ነው", text: "የምንሠራው ኮድ፣ ዲዛይን እና መረጃ የእርስዎ ንብረት ነው።" },
  { title: "ከሥራው በኋላም አብረንዎት ነን", text: "ሥርዓቱ ሥራ ከጀመረ በኋላም በስልክ ወይም በዋትስአፕ ድጋፍ እንሰጣለን።" },
];

export default function AmharicPage() {
  return (
    <main id="main" lang="am" className={`[--font-display:inherit] ${ethiopic.className}`}>
      {/* Hero */}
      <section className="hero-bg border-b border-white/10 pt-32 pb-20">
        <div className="relative mx-auto max-w-6xl px-5">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-fg">በኢትዮጵያ የሚገኝ የሶፍትዌር ኩባንያ</span>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-bold text-fg sm:text-5xl sm:leading-[1.2]">
            ንግድዎን ወደፊት የሚያራምድ <span className="text-gradient">ሶፍትዌር እና ድረ-ገጽ</span> እንሠራለን።
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-loose text-muted">
            ሼባባይት (ShebaByte) በኢትዮጵያ የሚገኝ የሶፍትዌር ልማት ኩባንያ ነው። በአዲስ አበባ እና በመላ አገሪቱ ላሉ ድርጅቶች ድረ-ገጾችን፣ ለድርጅትዎ የተለየ ሶፍትዌር፣ የንግድ አስተዳደር እና ERP ሥርዓቶችን፣ AI መፍትሔዎችን እና አውቶሜሽንን እንዲሁም የሞባይል መተግበሪያዎችን እንሠራለን።
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-6 !py-3"><MessageCircle className="h-4 w-4" aria-hidden /> በዋትስአፕ ይጻፉልን</a>
            <a href="#contact" className="btn btn-outline !px-6 !py-3">በነፃ እንወያይ <ArrowRight className="h-4 w-4" aria-hidden /></a>
          </div>
          <p className="mt-6 text-sm text-dim"><Link href="/" lang="en" className="link">Read this site in English</Link></p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold text-fg">የምንሰጣቸው አገልግሎቶች</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {services.map((s) => {
              const t = serviceText[s.slug];
              if (!t) return null;
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group card card-hover p-8">
                  <span className="icon-tile"><s.icon className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-6 text-xl font-semibold text-fg">{t.name}</h3>
                  <p className="mt-2 leading-loose">{t.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">ዝርዝሩን በእንግሊዝኛ ያንብቡ <ArrowRight className="h-4 w-4" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="border-y border-white/10 bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold text-fg">ለእያንዳንዱ ደንበኛ የምንገባው ቃል</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {promises.map((p, i) => {
              const Icon = reasons[i].icon;
              return (
                <li key={p.title} className="flex gap-5 card p-7">
                  <span className="icon-tile"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div><h3 className="text-lg font-semibold text-fg">{p.title}</h3><p className="mt-1 leading-loose">{p.text}</p></div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Guides */}
      {amGuides.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-bold text-fg">ጠቃሚ መመሪያዎች</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {amGuides.map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col card card-hover p-8">
                  <h3 className="text-xl font-semibold text-fg">{g.title}</h3>
                  <p className="mt-2 flex-1 leading-loose">{g.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">መመሪያውን ያንብቡ <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" className="scroll-mt-16 border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold text-fg">ያግኙን</h2>
          <p className="mt-4 max-w-2xl text-lg leading-loose">ስለ ንግድዎ እና ማሳካት ስለሚፈልጉት ነገር ይንገሩን። እያንዳንዱን መልእክት ራሳችን እናነባለን፤ በአንድ የሥራ ቀን ውስጥ ምላሽ እንሰጣለን።</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            <li className="flex gap-4"><Phone className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden /><div><b className="block text-fg">ስልክ</b>{contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block py-0.5 hover:text-fg">{p}</a>)}</div></li>
            <li className="flex gap-4"><MessageCircle className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden /><div><b className="block text-fg">ዋትስአፕ</b><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 hover:text-fg">በዋትስአፕ ይጻፉልን</a></div></li>
            <li className="flex gap-4"><Mail className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden /><div><b className="block text-fg">ኢሜይል</b><a href={`mailto:${contact.email}`} className="inline-block py-0.5 hover:text-fg">{contact.email}</a></div></li>
            <li className="flex gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden /><div><b className="block text-fg">አድራሻ</b>ሳሪስ፣ አደይ አበባ፣ አዲስ አበባ — ኢትዮጵያ</div></li>
          </ul>
          <Link href="/#contact" className="btn mt-10 !px-6 !py-3">መልእክት ይላኩልን <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <JsonLd data={breadcrumbLd([["Home", "/"], ["አማርኛ", "/am"]])} />
    </main>
  );
}
