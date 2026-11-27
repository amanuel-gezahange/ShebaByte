import {
  Hammer, Layers, Handshake, BadgeCheck, FileText, KeyRound, Headset, Target, Wallet, ShieldCheck, LifeBuoy,
  Boxes, ScanBarcode, BarChart3, Users, Lock, History, Database, Server, Smartphone, Building2, GraduationCap, Receipt, UserCheck,
  type LucideIcon,
} from "lucide-react";

export const pillars: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Hammer, title: "Built around you", text: "Every solution is designed for the way your business actually works — not forced into a generic template." },
  { icon: Layers, title: "Modern foundations", text: "Reliable, secure technology that is ready to grow as your business and your needs grow." },
  { icon: Handshake, title: "Like family, for the long run", text: "We treat your business like our own and stay by your side after launch — a team that knows you and picks up the phone." },
];

export const commitments: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Headset, title: "Friendly first chat", text: "Free, no pressure" },
  { icon: FileText, title: "Honest pricing", text: "Clear cost upfront" },
  { icon: KeyRound, title: "You own everything", text: "Code, design and data" },
  { icon: BadgeCheck, title: "Support after launch", text: "We stay with you" },
];

export const steps = [
  { title: "Consultation", text: "We learn about your business and what you need. It's free." },
  { title: "Proposal", text: "You receive a clear scope, timeline and fixed price." },
  { title: "Design & build", text: "We design, build and show you progress along the way." },
  { title: "Launch & support", text: "We launch, train your team and keep supporting you." },
];

export const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Target, title: "Built for your business", text: "Every project is tailored — no generic templates." },
  { icon: Wallet, title: "Clear pricing", text: "A clear price before we start, explained honestly. No hidden fees." },
  { icon: ShieldCheck, title: "You own it", text: "What we build for you — and your data — belongs to you." },
  { icon: LifeBuoy, title: "Ongoing support", text: "Maintenance and help after launch, by phone or WhatsApp." },
];

export const needs = ["A digital solution for my business", "PharmaTrack for my pharmacy or chain", "Not sure yet — let's talk", "Partnership or something else"] as const;

/* ---------- Products ---------- */

export type ProductScreen = "inventory" | "inventory-detail" | "pos" | "report" | "team" | "phone";

export const pharmatrack = {
  slug: "pharmatrack",
  name: "PharmaTrack",
  category: "Pharmacy management platform",
  tagline: "Run your pharmacy like a business.",
  summary:
    "Inventory, point of sale, daily reports and staff accounts for pharmacies in Ethiopia. Every sale, every batch and every birr in one place, on any phone or computer.",
  url: "https://pharmatracket.com",
  signupUrl: "https://pharmatracket.com/signup",
  demoUrl: "https://pharmatracket.com/demo",
  pricingUrl: "https://pharmatracket.com/pricing",
  trialDays: 30,
  facts: [
    { title: "Priced in birr", text: "Monthly or yearly, nothing charged automatically" },
    { title: "National medicine list", text: "Pick a medicine instead of typing it" },
    { title: "Phone and computer", text: "Opens in the browser, updates itself" },
    { title: "Private to your pharmacy", text: "Owner and staff roles, every change logged" },
  ],
  // Most asked-for first: the stock, the counter, the money, the staff.
  capabilities: [
    {
      icon: Boxes,
      screen: "inventory-detail" as ProductScreen,
      tag: "Inventory management",
      title: "Stop losing stock to expiry",
      text: "Every batch carries its expiry date. Medicines that are expired, running low or close to expiry come first, and everything else stays out of the way.",
      points: ["Soonest-expiring batch is always sold first (FEFO)", "Warnings 90 days before anything expires", "Import opening stock from a spreadsheet"],
      alt: "The PharmaTrack inventory screen listing the medicines that need attention first",
    },
    {
      icon: ScanBarcode,
      screen: "pos" as ProductScreen,
      tag: "Point of sale",
      title: "Sell fast at the counter",
      text: "Type a few letters or scan a barcode, press Enter, record the sale. Stock comes off the right batch by itself and the receipt is ready.",
      points: ["Sell by the tablet, strip or box", "Finds the medicine even when it is misspelled", "Refunds that put stock back or write it off"],
      alt: "The PharmaTrack point of sale screen with two medicines in a sale and the total",
    },
    {
      icon: BarChart3,
      screen: "report" as ProductScreen,
      tag: "Reports and analytics",
      title: "Know your money every day",
      text: "What the pharmacy took today, what the cash drawer should hold tonight, and what it actually earned after cost.",
      points: ["Takings by payment method: cash, Telebirr, CBE Birr, transfer", "Profit and margin, visible to owners only", "Best sellers and busiest hours, for any past day"],
      alt: "The PharmaTrack sales summary screen with the day's total and best sellers",
    },
    {
      icon: Users,
      screen: "team" as ProductScreen,
      tag: "Staff management",
      title: "Stay in control of your team",
      text: "Give each person their own login. Staff sell and receive stock; cost prices and profit stay with the owner.",
      points: ["Owner and staff roles, unlimited accounts", "Every edit recorded: who, when, from what to what, and why", "Remove someone and their access ends at once"],
      alt: "The PharmaTrack staff management screen listing the pharmacy's team and their roles",
    },
  ],
  trust: [
    { icon: Lock, title: "Isolated by the database", text: "Row-level security limits every query to the signed-in pharmacy. No pharmacy can ever see another's data, even by mistake in application code." },
    { icon: ShieldCheck, title: "Roles enforced server-side", text: "Owner and staff permissions are checked in the database, not just hidden in the interface." },
    { icon: History, title: "Complete audit trail", text: "Changes to medicines and batches are recorded with who, when, before and after, and the reason." },
    { icon: Database, title: "Transaction-safe stock", text: "Sales and refunds run as single database transactions. Two cashiers can't oversell the same stock, and a return can't be counted twice." },
    { icon: Server, title: "Backed up daily", text: "Hosted on managed infrastructure with daily database backups. Your data stays yours, even if you stop paying." },
    { icon: Smartphone, title: "Nothing to install", text: "Works in the browser on any phone, tablet or computer. Updates ship automatically; there is no software to maintain on site." },
  ],
  enterprise: [
    { icon: Building2, title: "Pharmacy chains and wholesalers", text: "Custom plans for organisations with several branches, priced per site." },
    { icon: GraduationCap, title: "Set-up and training included", text: "We load your opening stock and train your staff, on site or remotely." },
    { icon: UserCheck, title: "A named contact person", text: "One person who knows your business and picks up the phone." },
    { icon: Receipt, title: "Invoice and bank-transfer payment", text: "Procurement-friendly billing, monthly or yearly, with proper invoices." },
  ],
  steps: [
    { title: "Create your account", text: "Sign up, name your pharmacy and invite your staff. It takes about two minutes." },
    { title: "Add your stock", text: "Import a spreadsheet, or pick medicines from the national list and enter what is on the shelf." },
    { title: "Start selling", text: "Open Point of sale on any phone or computer. Your reports fill in by themselves." },
  ],
  faqs: [
    { q: "Do I need a computer?", a: "No. PharmaTrack works on any phone, tablet or computer with a browser." },
    { q: "Can my staff see my profit?", a: "No. Cost prices and profit are visible to owners only." },
    { q: "Is my data safe?", a: "Each pharmacy's data is kept separate from every other pharmacy's at the database level, every change is logged, and the database is backed up every day." },
    { q: "Can I use a barcode scanner?", a: "Yes. Any USB or Bluetooth barcode scanner works, or you can scan with your phone's camera." },
    { q: "What happens when the free trial ends?", a: "You choose a plan. If you are not ready, your data stays safe and you can still view it." },
    { q: "We have several branches. Can you help?", a: "Yes. Talk to us about an Enterprise plan: we set up each branch, train the staff and give you a named contact person." },
  ],
};

export const products = [pharmatrack];

export const site = {
  name: "ShebaByte",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  description: "ShebaByte is a technology company designing and building modern software and digital solutions for businesses.",
};

export const faqs = [
  { q: "How much does a project cost?", a: "It depends on the size and features. After a free chat we send a clear, fixed price so you know exactly what to expect." },
  { q: "How long will it take?", a: "It depends on the scope. We agree on a clear timeline before starting and keep you updated along the way." },
  { q: "Do I need to be technical?", a: "No. We handle the technical side and explain everything in plain language." },
  { q: "Who owns the finished work?", a: "You do. Code, designs and content are handed over to you." },
  { q: "Do you provide hosting and maintenance?", a: "Yes. We can host, update and support what we build for you after launch." },
];

export const contact = {
  address: "Gelan, Sidama, Awash — Ethiopia",
  phones: ["+251 940 263 748"],
  email: "shebabyte@gmail.com",
  whatsapp: "https://wa.me/251940263748",
  // TODO: add the ShebaByte LinkedIn company page, e.g. "https://www.linkedin.com/company/shebabyte".
  // Must be a public page/profile URL (not linkedin.com/feed). Links stay hidden while empty.
  linkedin: "",
};
