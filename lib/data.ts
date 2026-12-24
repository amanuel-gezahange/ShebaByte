import { MessagesSquare, Wallet, ShieldCheck, LifeBuoy, Smartphone, Globe, Code, Store, Boxes, Sparkles, type LucideIcon } from "lucide-react";

export const steps = [
  { title: "Free first chat", text: "Tell us about your business, by WhatsApp, phone or in person. No cost, no pressure." },
  { title: "Written proposal", text: "You receive a clear scope, a timeline and a fixed price in birr." },
  { title: "Design & build", text: "We design and build, and show you working progress along the way." },
  { title: "Launch & support", text: "We launch, train your team and keep supporting you afterwards." },
];

/* The promises we make to every client. app/am/page.tsx translates these in the same order. */
export const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MessagesSquare, title: "A free first conversation", text: "We listen first. You get honest advice on what you need, and what you don't, before spending anything." },
  { icon: Wallet, title: "A fixed price, in birr", text: "The full cost is agreed in writing before we start. No hidden fees and no surprises later." },
  { icon: ShieldCheck, title: "You own everything", text: "The code, the design and your data belong to you, and you can take them with you." },
  { icon: LifeBuoy, title: "We stay after launch", text: "Training, fixes and changes after launch, from people who pick up the phone." },
];

export const needs = ["A website", "Custom software, ERP or a business system", "A mobile app", "AI or automation", "Not sure yet — let's talk"] as const;

export const site = {
  name: "ShebaByte",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  // Shown in search results: keep the title under ~60 characters and the description under ~160.
  title: "ShebaByte — Software, ERP & AI Company in Ethiopia",
  description:
    "ShebaByte is a software company in Ethiopia building websites, ERP and business systems, AI solutions, automation and mobile apps for businesses in Addis Ababa and nationwide.",
  keywords: [
    "software development company in Ethiopia", "software company in Addis Ababa", "website development Ethiopia", "web design Ethiopia",
    "custom software Ethiopia", "mobile app development Ethiopia", "POS system Ethiopia", "inventory management software Ethiopia",
    "IT company Ethiopia", "school management system Ethiopia", "restaurant POS Ethiopia",
    "ERP Ethiopia", "ERP software Ethiopia", "ERP system Addis Ababa", "ERP implementation Ethiopia", "accounting software Ethiopia", "HR and payroll software Ethiopia",
    "AI solutions Ethiopia", "artificial intelligence Ethiopia", "AI company Addis Ababa", "AI chatbot Ethiopia", "WhatsApp chatbot Ethiopia", "business automation Ethiopia", "machine learning Ethiopia",
    "web application development Ethiopia", "e-commerce website Ethiopia", "digital transformation Ethiopia", "IT solutions Addis Ababa", "ShebaByte",
  ],
  areas: ["Addis Ababa", "Adama", "Hawassa", "Bahir Dar", "Dire Dawa", "Ethiopia"],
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
    title: "Business Management Systems in Ethiopia",
    description: "Business management systems for Ethiopian companies: sales, customers, staff, records and reports in one place, on any phone or computer. Fixed price upfront.",
    summary: "One system for the daily running of your business: your sales, customers, staff, records and reports in one place.",
    intro: [
      "Most businesses run on a mix of notebooks, spreadsheets, phone calls and memory. It works until the business grows, and then nobody is sure which number is the right one. ShebaByte builds business management systems for companies in Ethiopia that bring the daily work into one place, so the owner and the team see the same, up-to-date picture.",
      "Every business is run differently, so we do not start from a fixed product. We learn how your work actually moves, from the first customer contact to the money in the bank, and build the system around the parts that matter most to you.",
    ],
    includes: [
      { title: "The parts your business needs", text: "Sales, customers, orders, bookings, staff, payments, stock or documents: we build the parts you use and leave out the ones you do not." },
      { title: "One place for your records", text: "Information is entered once and found by everyone who needs it, instead of living in separate notebooks and files." },
      { title: "Reports for the owner", text: "The figures you need to run the business, up to date, without anyone compiling them by hand." },
      { title: "Staff accounts and roles", text: "A login for each person, with sensitive information kept to the people who should see it, and a record of who changed what." },
      { title: "Phone and computer", text: "Works in the browser on the devices you already own, from the office or from anywhere." },
      { title: "Set-up and training", text: "We move your existing records in, train your staff and stay with you after launch." },
    ],
    goodFor: ["Shops, wholesalers and distributors", "Clinics, pharmacies and schools", "Hotels, restaurants and service businesses", "Businesses with several branches", "Any business that has outgrown paper and spreadsheets"],
    faqs: [
      { q: "What can a business management system include?", a: "Whatever your business runs on: sales, customers, orders, bookings, staff, payments, stock, documents and reports. We agree with you which parts to build first." },
      { q: "Do you have a ready-made system, or do you build from scratch?", a: "We build the system around the way you work, using foundations we have already built, so you are not paying for everything from zero." },
      { q: "Do we need to buy special hardware?", a: "No. The systems we build work in the browser on ordinary phones, tablets and computers." },
      { q: "Can you move our existing records into the new system?", a: "Yes. We can import your records from spreadsheets so you do not start from an empty system." },
      { q: "Can we start small and add more later?", a: "Yes. Many businesses start with the part that causes the most trouble today and add others once the team is comfortable." },
      { q: "How is it priced?", a: "Clearly and in birr: a fixed price agreed in writing before we start, so you know the full cost upfront." },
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
  {
    slug: "erp-systems",
    icon: Boxes,
    name: "ERP systems",
    title: "ERP Software & Implementation in Ethiopia",
    description: "ERP systems for Ethiopian businesses: accounting, inventory, sales, purchasing, HR and payroll in one system, built around how you work. Fixed price in birr.",
    summary: "One ERP system for accounting, stock, sales, purchasing and HR, so every department works from the same numbers.",
    intro: [
      "An ERP (enterprise resource planning) system joins the parts of a company that usually live apart: accounting, inventory, sales, purchasing, HR and payroll. When they share one set of records, the stock count matches the invoice, the invoice matches the books, and the owner sees the real figures without waiting for someone to compile them.",
      "ShebaByte designs, builds and sets up ERP systems for companies in Addis Ababa and across Ethiopia. We start with the departments that cause the most trouble today, build around your own processes instead of forcing you into a foreign product, and agree a fixed price in birr before we start.",
    ],
    includes: [
      { title: "Accounting and finance", text: "Invoices, payments, expenses and ledgers in one place, with reports that follow the way your business keeps its books." },
      { title: "Inventory and warehouses", text: "Stock levels across shops, stores and branches, with movements, transfers and low-stock alerts." },
      { title: "Sales and purchasing", text: "Quotations, orders, supplier purchases and customer balances, connected to stock and accounts automatically." },
      { title: "HR and payroll", text: "Employee records, attendance, leave and payroll prepared from the same system." },
      { title: "Multi-branch and roles", text: "Several branches in one system, with a login for each person and access limited to their role." },
      { title: "Migration, training and support", text: "We move your existing records in, train every department and stay available after launch." },
    ],
    goodFor: ["Manufacturers and importers", "Wholesalers, distributors and retail chains", "Construction and contracting companies", "Hospitals, schools and service companies", "Businesses with several branches or warehouses"],
    faqs: [
      { q: "What is an ERP system?", a: "ERP stands for enterprise resource planning. It is one system that connects accounting, inventory, sales, purchasing, HR and payroll, so every department works from the same up-to-date records." },
      { q: "Do you build an ERP from scratch or customise an existing one?", a: "We build around the way your company works, using foundations we have already built, so you do not pay for everything from zero and you do not have to bend your business to fit a foreign product." },
      { q: "Can we start with one department and add more later?", a: "Yes. Most companies start with the part that hurts most, such as inventory or accounting, and add sales, purchasing and HR once the team is comfortable." },
      { q: "How much does an ERP system cost in Ethiopia?", a: "It depends on how many departments and users it covers. After a free first chat we send a written scope and a fixed price in birr, so you know the full cost before we start." },
      { q: "Can you move our existing data into the ERP?", a: "Yes. We import customers, suppliers, products, stock and balances from your spreadsheets and old systems, so you do not start from an empty system." },
      { q: "Does it work on phones, and without special hardware?", a: "Yes. It runs in the browser on ordinary phones, tablets and computers, from the office or on the road." },
    ],
  },
  {
    slug: "ai-solutions",
    icon: Sparkles,
    name: "AI solutions & automation",
    title: "AI Solutions & Business Automation in Ethiopia",
    description: "Practical AI for Ethiopian businesses: chatbots, document processing, reports and workflow automation that save staff time. Fixed price in birr, you own the result.",
    summary: "Practical AI and automation that take repetitive work off your team: chatbots, documents, reports and routine tasks.",
    intro: [
      "Artificial intelligence is useful to a business when it does a specific, boring job well: answering the same customer questions at midnight, reading a pile of invoices, or turning raw sales data into a report. ShebaByte builds AI solutions and automation for businesses in Ethiopia that focus on exactly those jobs.",
      "We start by finding the repetitive work that costs your team the most hours, tell you honestly whether AI is the right tool for it (sometimes a simple automation is better), and build a solution that connects to the systems you already use.",
    ],
    includes: [
      { title: "AI chatbots and assistants", text: "Assistants for your website, WhatsApp or Telegram that answer common questions, take orders and hand over to a person when needed." },
      { title: "Document and data processing", text: "Read invoices, forms and records, pull out the important fields and enter them into your system automatically." },
      { title: "Workflow automation", text: "Connect your tools so routine steps such as approvals, reminders and report sending happen without anyone doing them by hand." },
      { title: "Reports and insights", text: "Turn the data in your business into summaries, forecasts and alerts that help owners and managers decide." },
      { title: "AI inside your systems", text: "Add smart features to your website, ERP or business system instead of buying yet another separate tool." },
      { title: "Safe, controlled and supported", text: "Your data stays under your control, a person can always review what the AI does, and we support the solution after launch." },
    ],
    goodFor: ["Customer support and sales enquiries", "Companies buried in paperwork and forms", "Owners who want reports without spreadsheets", "Shops, clinics, schools and service companies", "Teams repeating the same task every day"],
    faqs: [
      { q: "What can AI do for a small or medium business in Ethiopia?", a: "The most common wins are chatbots that answer customers around the clock, automatic reading of documents and invoices, and reports built from your own data. We help you pick the one that saves the most time first." },
      { q: "Do we need a lot of data or special equipment?", a: "No. Most practical business AI uses ready-made models through the internet, connected to your own information. You need your normal phones and computers." },
      { q: "Can the chatbot work in Amharic as well as English?", a: "We build it for the languages your customers use. Amharic quality depends on the AI model, so we test it on your real questions before launch and tell you plainly how well it works." },
      { q: "Is our business data safe?", a: "We design the solution so you control what the AI can see, keep sensitive records out of it where they should stay private, and let a person review important decisions." },
      { q: "How much does an AI project cost?", a: "It depends on the job. We usually begin with a small, clearly defined first project, and send a written scope and a fixed price in birr before any work begins." },
      { q: "Can you add AI to our existing website or system?", a: "Yes. We can connect AI features to a website, ERP or business system you already have, whether we built it or not." },
    ],
  },
];

export const faqs = [
  { q: "What does ShebaByte do?", a: "ShebaByte is a software development company in Ethiopia. We build websites, custom software, ERP and business management systems, AI solutions and automation, and mobile apps for businesses." },
  { q: "Where are you based, and who do you work with?", a: "We are based in Ethiopia and work with businesses in Addis Ababa and across the country: in person where we can, and by phone, WhatsApp and video call everywhere else." },
  { q: "How much does a project cost?", a: "It depends on the size and features. After a free chat we send a clear, fixed price in birr so you know exactly what to expect." },
  { q: "How long will it take?", a: "It depends on the scope. We agree on a clear timeline before starting and keep you updated along the way." },
  { q: "Do I need to be technical?", a: "No. We handle the technical side and explain everything in plain language." },
  { q: "Who owns the finished work?", a: "You do. Code, designs and content are handed over to you." },
  { q: "Do you provide hosting and maintenance?", a: "Yes. We can host, update and support what we build for you after launch." },
];

export const contact = {
  address: "Saris, Adey Ababa, Addis Ababa — Ethiopia",
  phones: ["+251 940 263 748"],
  email: "info@shebabyte.com",
  whatsapp: "https://wa.me/251940263748",
  // TODO: add the ShebaByte LinkedIn company page, e.g. "https://www.linkedin.com/company/shebabyte".
  // Must be a public page/profile URL (not linkedin.com/feed). Links stay hidden while empty.
  linkedin: "",
  // Other public ShebaByte profiles (Facebook, Instagram, X, Telegram channel, Clutch, Google Business Profile, GitHub...).
  // Use the exact name "ShebaByte" on each. They appear in the footer and in the search-engine data (sameAs), which is how Google learns the brand.
  profiles: ["https://www.google.com/maps/place/ShebaByte/@9.1491755,40.499395,6z/data=!3m1!4b1!4m6!3m5!1s0x8b820cb4f6a44f5b:0x5586b1d8f8875557!8m2!3d9.1491755!4d40.499395!16s%2Fg%2F11_20kcvqm"],
};
