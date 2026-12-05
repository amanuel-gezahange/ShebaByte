import type { Metadata } from "next";
import Link from "next/link";
import { Noto_Sans_Ethiopic } from "next/font/google";
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, commitments, pharmatrack, services } from "@/lib/data";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

// Amharic summary of the site, for people who search in Amharic. Inter has no Ethiopic letters, so this page loads its own font.
const ethiopic = Noto_Sans_Ethiopic({ subsets: ["ethiopic", "latin"], display: "swap" });

const title = "ሶፍትዌር እና ድረ-ገጽ ልማት በኢትዮጵያ — ShebaByte";
const description = "ShebaByte በኢትዮጵያ የሚገኝ የሶፍትዌር ልማት ኩባንያ ነው። ድረ-ገጽ፣ ሶፍትዌር፣ የዕቃ ክምችት እና የሽያጭ ሥርዓት እንዲሁም የሞባይል መተግበሪያ እንሠራለን።";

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
  "business-management-systems": { name: "የዕቃ ክምችት፣ የሽያጭ እና የንግድ አስተዳደር ሥርዓቶች", text: "ክምችትዎን እና ገንዘብዎን በየቀኑ እንዲያውቁ የሚያስችሉ የክምችት፣ የሽያጭ (POS) እና የሪፖርት ሥርዓቶች።" },
  "mobile-app-development": { name: "የሞባይል መተግበሪያ ልማት", text: "ለደንበኞችዎ ወይም ለሠራተኞችዎ፣ ሰዎች በእውነት በሚጠቀሙባቸው ስልኮች እና ኔትወርክ ላይ በደንብ የሚሠሩ መተግበሪያዎች።" },
};

// Same order as `commitments` in lib/data.ts (icons are reused from there).
const promises = [
  { title: "ነፃ የመጀመሪያ ውይይት", text: "ስለ ንግድዎ እና ስለሚፈልጉት ነገር ያለምንም ክፍያ እንወያያለን።" },
  { title: "ግልጽ እና ቋሚ ዋጋ", text: "ሥራ ከመጀመራችን በፊት ሙሉውን ዋጋ በብር እናሳውቅዎታለን። የተደበቀ ክፍያ የለም።" },
  { title: "ሁሉም የእርስዎ ነው", text: "የምንሠራው ኮድ፣ ዲዛይን እና መረጃ የእርስዎ ንብረት ነው።" },
  { title: "ከሥራው በኋላም አብረንዎት ነን", text: "ሥርዓቱ ሥራ ከጀመረ በኋላም በስልክ ወይም በዋትስአፕ ድጋፍ እንሰጣለን።" },
];

export default function AmharicPage() {
  return (
    <main id="main" lang="am" className={ethiopic.className}>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50/70 to-white pt-32 pb-20">
        <div className="relative mx-auto max-w-5xl px-5">
          <span className="inline-block rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-semibold text-blue-700">በኢትዮጵያ የሚገኝ የሶፍትዌር ኩባንያ</span>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-bold text-slate-900 sm:text-5xl sm:leading-[1.2]">
            ንግድዎን ወደፊት የሚያራምድ <span className="text-blue-600">ሶፍትዌር እና ድረ-ገጽ</span> እንሠራለን።
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-loose text-slate-600">
            ሼባባይት (ShebaByte) በኢትዮጵያ የሚገኝ የሶፍትዌር ልማት ኩባንያ ነው። በአዲስ አበባ እና በመላ አገሪቱ ላሉ ድርጅቶች ድረ-ገጾችን፣ ለድርጅትዎ የተለየ ሶፍትዌር፣ የዕቃ ክምችት እና የሽያጭ ሥርዓቶችን እንዲሁም የሞባይል መተግበሪያዎችን እንሠራለን።
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn !px-6 !py-3">በነፃ እንወያይ <ArrowRight className="h-4 w-4" /></a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline !px-6 !py-3"><MessageCircle className="h-4 w-4" /> በዋትስአፕ ይጻፉልን</a>
          </div>
          <p className="mt-6 text-sm text-slate-500"><Link href="/" lang="en" className="font-semibold text-blue-600 hover:underline">Read this site in English</Link></p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-3xl font-bold text-slate-900">የምንሰጣቸው አገልግሎቶች</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {services.map((s) => {
              const t = serviceText[s.slug];
              if (!t) return null;
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-600 text-white"><s.icon className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">{t.name}</h3>
                  <p className="mt-2 leading-loose">{t.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">ዝርዝሩን በእንግሊዝኛ ያንብቡ <ArrowRight className="h-4 w-4" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-3xl font-bold text-slate-900">ለእያንዳንዱ ደንበኛ የምንገባው ቃል</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {promises.map((p, i) => {
              const Icon = commitments[i].icon;
              return (
                <li key={p.title} className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div><h3 className="text-lg font-semibold text-slate-900">{p.title}</h3><p className="mt-1 leading-loose">{p.text}</p></div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* PharmaTrack */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="rounded-3xl bg-slate-900 p-8 text-white sm:p-12">
            <p className="text-xs font-semibold tracking-wide text-blue-400">የራሳችን ምርት</p>
            <h2 className="mt-3 text-3xl font-bold">ፋርማትራክ (PharmaTrack) — ለመድኃኒት ቤቶች የተሠራ ሥርዓት</h2>
            <p className="mt-5 max-w-3xl text-lg leading-loose text-slate-300">
              ፋርማትራክ ለኢትዮጵያ መድኃኒት ቤቶች የሠራነው የመድኃኒት ቤት አስተዳደር ሶፍትዌር ነው። የመድኃኒት ክምችት፣ የአገልግሎት ማብቂያ ቀን ክትትል፣ ሽያጭ፣ ዕለታዊ ሪፖርት እና የሠራተኛ መለያዎችን በአንድ ቦታ ይይዛል። በስልክም በኮምፒውተርም ይሠራል፤ ለ{pharmatrack.trialDays} ቀናት በነፃ መሞከር ይችላሉ።
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={pharmatrack.signupUrl} className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-blue-50">በነፃ ይሞክሩ <ArrowUpRight className="h-4 w-4" /></a>
              <Link href={`/products/${pharmatrack.slug}`} className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">ስለ ፋርማትራክ ተጨማሪ <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-16 border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-3xl font-bold text-slate-900">ያግኙን</h2>
          <p className="mt-4 max-w-2xl text-lg leading-loose">ስለ ንግድዎ እና ማሳካት ስለሚፈልጉት ነገር ይንገሩን። እያንዳንዱን መልእክት ራሳችን እናነባለን፤ በአንድ የሥራ ቀን ውስጥ ምላሽ እንሰጣለን።</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            <li className="flex gap-4"><Phone className="mt-1 h-5 w-5 shrink-0 text-blue-600" aria-hidden /><div><b className="block text-slate-900">ስልክ</b>{contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block py-0.5 hover:text-blue-600">{p}</a>)}</div></li>
            <li className="flex gap-4"><MessageCircle className="mt-1 h-5 w-5 shrink-0 text-blue-600" aria-hidden /><div><b className="block text-slate-900">ዋትስአፕ</b><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 hover:text-blue-600">በዋትስአፕ ይጻፉልን</a></div></li>
            <li className="flex gap-4"><Mail className="mt-1 h-5 w-5 shrink-0 text-blue-600" aria-hidden /><div><b className="block text-slate-900">ኢሜይል</b><a href={`mailto:${contact.email}`} className="inline-block py-0.5 hover:text-blue-600">{contact.email}</a></div></li>
            <li className="flex gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0 text-blue-600" aria-hidden /><div><b className="block text-slate-900">አድራሻ</b>ገላን፣ ሲዳማ አዋሽ — ኢትዮጵያ</div></li>
          </ul>
          <Link href="/#contact" className="btn mt-10 !px-6 !py-3">መልእክት ይላኩልን <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <JsonLd data={breadcrumbLd([["Home", "/"], ["አማርኛ", "/am"]])} />
    </main>
  );
}
