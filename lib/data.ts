import {
  Hammer, Layers, Handshake, BadgeCheck, FileText, KeyRound, Headset, Target, Wallet, ShieldCheck, LifeBuoy,
  Boxes, ScanBarcode, BarChart3, Users, Lock, History, Database, Server, Smartphone, Building2, GraduationCap, Receipt, UserCheck,
  Globe, Code, Store,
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
  // Shown in search results: keep the title under ~60 characters and the description under ~160.
  title: "ShebaByte — Software Development Company in Ethiopia",
  description:
    "ShebaByte is a software company in Ethiopia building websites, custom software, business systems and mobile apps for businesses in Addis Ababa and nationwide.",
  keywords: [
    "software development company in Ethiopia", "software company in Addis Ababa", "website development Ethiopia", "web design Ethiopia",
    "custom software Ethiopia", "mobile app development Ethiopia", "POS system Ethiopia", "inventory management software Ethiopia",
    "pharmacy management software Ethiopia", "IT company Ethiopia", "ShebaByte",
  ],
  areas: ["Addis Ababa", "Ethiopia"],
};

/* ---------- Services ----------
   Each entry becomes its own page at /services/<slug>, written for one search phrase.
   Delete an entry to remove that service from the site, the footer and the sitemap. */

export type Service = {
  slug: string; icon: LucideIcon;
  name: string;        // short label for cards and links
  title: string;       // page <title> and H1: the phrase people search for
  description: string; // meta description, under ~160 characters
  summary: string;     // one line for cards
  intro: string[];
  includes: { title: string; text: string }[];
  goodFor: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    icon: Globe,
    name: "Website development",
    title: "Website Design & Development in Ethiopia",
    description: "Fast, professional websites for Ethiopian businesses: designed around your brand, easy to find on Google, and working well on every phone. Free first chat.",
    summary: "Professional websites that load fast on any phone and help customers find and trust your business.",
    intro: [
      "Most of your customers will meet your business on a phone before they ever walk through your door. ShebaByte designs and builds websites for businesses in Addis Ababa and across Ethiopia that look professional, load quickly on mobile data, and make it easy for a customer to call, message or order.",
      "Every website is designed for your business rather than poured into a template, and it is yours when we finish: the design, the code and the content.",
    ],
    includes: [
      { title: "Design around your brand", text: "A custom design that matches your business, not a template that a hundred other companies also use." },
      { title: "Fast on every phone", text: "Built to load quickly on mobile data and to work on any screen, from a small phone to a desktop." },
      { title: "Found on Google", text: "Clean page structure, titles, descriptions and a sitemap, so search engines understand what you offer and where." },
      { title: "English and Amharic", text: "Pages in the languages your customers read, with the right fonts and layout for each." },
      { title: "Contact that reaches you", text: "Contact forms, click-to-call and WhatsApp links, so an enquiry lands on your phone." },
      { title: "Hosting and care", text: "We can host the site, keep it updated and make changes when your business changes." },
    ],
    goodFor: ["Company and corporate websites", "Hotels, restaurants and tour operators", "Clinics, pharmacies and schools", "Shops, importers and manufacturers", "NGOs and associations"],
    faqs: [
      { q: "How much does a website cost in Ethiopia?", a: "It depends on the number of pages and what the site needs to do. After a free first chat we send a clear, fixed price in birr, so you know the full cost before we start." },
      { q: "How long does it take to build a website?", a: "It depends on the size of the site and how quickly the content is ready. We agree on a timeline before starting and show you progress along the way." },
      { q: "Can you redesign our existing website?", a: "Yes. We can rebuild an old or slow website with a modern design and keep your existing content and domain name." },
      { q: "Will we be able to update the website ourselves?", a: "Yes, if you want to. We can set the site up so your team can change text, photos and news, or we can make the changes for you." },
      { q: "Do you provide the domain name and hosting?", a: "Yes. We can help you register a domain name, host the website and keep it secure and up to date after launch." },
    ],
  },
  {
    slug: "custom-software-development",
    icon: Code,
    name: "Custom software development",
    title: "Custom Software Development in Ethiopia",
    description: "Custom software and web applications for Ethiopian businesses, built around the way you work. Fixed price upfront, you own the code, and we support it after launch.",
    summary: "Web applications and internal tools built around the way your business works, when off-the-shelf software does not fit.",
    intro: [
      "When your business runs on paper, spreadsheets and phone calls, the same information gets written down three times and still goes missing. ShebaByte builds custom software for businesses in Ethiopia that replaces that work with one system your whole team can use, from the office or from a phone.",
      "We start by learning how your business actually works, then design the software around it. You get a fixed price before we start, progress you can see along the way, and full ownership of the code and the data at the end.",
    ],
    includes: [
      { title: "Built around your workflow", text: "We study how your team works today and design the software to fit, instead of forcing you into a generic product." },
      { title: "Web applications", text: "Systems that open in a browser on any phone or computer, with nothing to install and nothing to maintain on site." },
      { title: "Accounts and permissions", text: "Each person signs in with their own account and sees only what their role allows." },
      { title: "Reports and dashboards", text: "The numbers you need to run the business, up to date, without anyone compiling them by hand." },
      { title: "Your data, kept safe", text: "Secure hosting with regular backups. The data belongs to you and you can take it with you." },
      { title: "Training and support", text: "We train your staff and stay available after launch, by phone or WhatsApp." },
    ],
    goodFor: ["Replacing paper records and spreadsheets", "Booking, ordering and request systems", "Customer and member databases", "Internal tools and staff portals", "Reporting dashboards for owners and managers"],
    faqs: [
      { q: "How much does custom software cost?", a: "It depends on what the software needs to do. After a free consultation we write down the scope and give you a fixed price, so there are no surprises later." },
      { q: "Who owns the software when it is finished?", a: "You do. The code, the design and the data are handed over to you." },
      { q: "Can the software work on phones?", a: "Yes. We build systems that work in the browser on phones, tablets and computers, so your team can use what they already have." },
      { q: "What happens after the software is launched?", a: "We train your team and keep supporting the system: fixing problems, making improvements and hosting it if you want us to." },
      { q: "We are not a technical company. Is that a problem?", a: "No. We handle the technical side and explain every decision in plain language." },
    ],
  },
  {
    slug: "business-management-systems",
    icon: Store,
    name: "Business management systems",
    title: "Inventory, POS & Business Management Systems in Ethiopia",
    description: "Inventory, point of sale and business management systems for Ethiopian shops, pharmacies and distributors. Know your stock and your money every day.",
    summary: "Inventory, point of sale and reporting systems, so you know your stock and your money every day.",
    intro: [
      "If you cannot say what is on your shelves, what sold today and what you earned after cost, the business is running on guesswork. ShebaByte builds inventory, point of sale and management systems for businesses in Ethiopia that keep stock, sales and money in one place.",
      "This is work we know well. Our own product, PharmaTrack, runs inventory, sales and daily reports for pharmacies in Ethiopia, and we bring the same foundations to systems we build for other kinds of business.",
    ],
    includes: [
      { title: "Inventory and stock control", text: "Every item, batch and quantity in one place, with warnings when stock runs low or gets close to expiry." },
      { title: "Point of sale", text: "Record a sale in seconds, by search or barcode. Stock comes off by itself and the receipt is ready." },
      { title: "Daily sales reports", text: "What you took today by payment method, what the cash drawer should hold, and what you earned after cost." },
      { title: "Staff accounts", text: "A login for each person, with owner-only access to cost prices and profit, and a record of who changed what." },
      { title: "Phone and computer", text: "Works in the browser on the devices you already own. No special hardware to buy." },
      { title: "Set-up and training", text: "We load your opening stock, train your staff and stay with you after launch." },
    ],
    goodFor: ["Pharmacies and drug stores", "Retail shops and supermarkets", "Wholesalers and distributors", "Businesses with several branches", "Any business that counts stock by hand"],
    faqs: [
      { q: "Do you have a ready-made system, or do you build from scratch?", a: "Both. For pharmacies, PharmaTrack is ready to use today with a free trial. For other businesses we build a system around the way you work." },
      { q: "Do we need to buy special hardware?", a: "No. The systems we build work in the browser on ordinary phones, tablets and computers. A barcode scanner is optional." },
      { q: "Can staff see our profit and cost prices?", a: "Only if you allow it. Owners and staff have separate roles, and sensitive numbers stay with the owner." },
      { q: "Can you move our existing stock list into the new system?", a: "Yes. We can import your stock from a spreadsheet so you do not start from an empty system." },
      { q: "How is it priced?", a: "Clearly and in birr. PharmaTrack has monthly and yearly plans; a custom system gets a fixed price agreed before we start." },
    ],
  },
  {
    slug: "mobile-app-development",
    icon: Smartphone,
    name: "Mobile app development",
    title: "Mobile App Development in Ethiopia",
    description: "Mobile apps for Ethiopian businesses, designed for the phones and networks your customers actually use. Clear fixed price, you own the app, support after launch.",
    summary: "Mobile apps for your customers or your team, designed for the phones and networks people actually use.",
    intro: [
      "Your customers and your staff already carry a phone all day. ShebaByte designs and builds mobile apps for businesses in Ethiopia that put your service in their hands, and that stay usable on an ordinary phone and a slow connection.",
      "We help you decide what the app really needs to do first, agree a fixed price, and show you working versions as we build, so the finished app is the one you expected.",
    ],
    includes: [
      { title: "Designed for real conditions", text: "Light, fast apps that respect mobile data and work on the phones people actually own." },
      { title: "Clear, simple screens", text: "An app your customers or staff can use without training, in English, Amharic or both." },
      { title: "Connected to your business", text: "The app talks to your website or back-office system, so orders and records end up in one place." },
      { title: "Progress you can try", text: "Working versions on your own phone during the build, not just a demo at the end." },
      { title: "Launch help", text: "We prepare the app for release and guide you through putting it in your customers' hands." },
      { title: "Support after launch", text: "Fixes, updates and new features as your business grows." },
    ],
    goodFor: ["Ordering and delivery apps", "Booking and appointment apps", "Apps for field staff and agents", "Customer loyalty and membership apps", "A phone version of a system you already use"],
    faqs: [
      { q: "How much does it cost to build a mobile app in Ethiopia?", a: "It depends on what the app needs to do. After a free chat we send a written scope and a fixed price in birr before any work begins." },
      { q: "Do we need an app, or is a website enough?", a: "Often a fast, mobile-friendly website or web application does the job at a lower cost. We will tell you honestly which one fits your business." },
      { q: "Will the app work on both Android and iPhone?", a: "We agree this with you at the start, based on the phones your customers use, and build for the platforms you need." },
      { q: "Who owns the app?", a: "You do. The code, the design and the data are yours." },
      { q: "Do you maintain the app after launch?", a: "Yes. We fix problems, release updates and add features when you need them." },
    ],
  },
];

export const faqs = [
  { q: "What does ShebaByte do?", a: "ShebaByte is a software development company in Ethiopia. We build websites, custom software, inventory and point of sale systems, and mobile apps for businesses, and we run our own product, PharmaTrack, for pharmacies." },
  { q: "Where are you based, and who do you work with?", a: "We are based in Ethiopia and work with businesses in Addis Ababa and across the country: in person where we can, and by phone, WhatsApp and video call everywhere else." },
  { q: "How much does a project cost?", a: "It depends on the size and features. After a free chat we send a clear, fixed price in birr so you know exactly what to expect." },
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
