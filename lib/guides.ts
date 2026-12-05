/* ---------- Guides ----------
   Articles that answer questions business owners in Ethiopia type into Google.
   Each entry becomes a page at /guides/<slug> and is added to the guides index, footer and sitemap.
   Keep them honest and useful: no invented prices, numbers or client names. */

export type Guide = {
  slug: string;
  title: string;       // page <title> and H1: the question people search for
  description: string; // meta description, under ~160 characters
  date: string;        // ISO date first published; update when the article changes
  intro: string;
  sections: { h: string; p?: string[]; list?: string[] }[];
  /** Where a reader should go next: [label, path]. */
  next: [string, string];
  /** Slug of the service page that links back to this guide. */
  service?: string;
};

export const guides: Guide[] = [
  {
    slug: "website-cost-ethiopia",
    title: "How Much Does a Website Cost in Ethiopia?",
    description: "What decides the price of a website in Ethiopia, which costs come back every year, and how to compare quotes from web developers before you pay.",
    date: "2026-12-04",
    service: "website-development",
    next: ["Website design and development in Ethiopia", "/services/website-development"],
    intro:
      "It is the first question every business owner asks, and the honest answer is that it depends on what the website has to do. Two quotes for \"a website\" can be far apart and both be fair, because they are quotes for different things. This guide explains what you are actually paying for, so you can read a quote and know whether it is a good one.",
    sections: [
      {
        h: "What decides the price",
        p: ["A website is priced by the work it takes to build. These are the things that add or remove work:"],
        list: [
          "Number of pages. A five-page company website is a small job. A site with dozens of service, product or branch pages is a larger one.",
          "Custom design or template. A design made for your brand takes longer than changing the colours on a ready-made template, and it looks like your business instead of everyone else's.",
          "Features. A contact form is simple. Online ordering, booking, user accounts or payment are real software and cost accordingly.",
          "Languages. A site in both English and Amharic means writing, laying out and checking every page twice.",
          "Content. If you provide the text and photos, the price is lower. If the developer writes the text and arranges photography, that work is part of the quote.",
          "Updating it yourself. A site your own staff can edit needs an editing system set up and a short training.",
        ],
      },
      {
        h: "The costs that come back every year",
        p: [
          "Building the website is a one-time cost. Keeping it online is not. Before you agree a price, ask what you will pay after the first year, because this is where surprises usually come from.",
        ],
        list: [
          "Domain name: your address on the internet, such as yourcompany.com. It is renewed every year.",
          "Hosting: the computer that keeps your website online. Paid monthly or yearly.",
          "Maintenance: security updates, backups and small changes. Some developers include a period of this; others charge for each change.",
        ],
      },
      {
        h: "Why the cheapest quote is often the most expensive",
        p: [
          "A very low price usually means a ready-made template with your logo placed on top. That can be fine for a first website. The problems show up later: the site is slow on a phone, it does not appear on Google, nobody can change it without breaking it, or the person who built it stops answering.",
          "Most of your customers will open your website on a phone, on mobile data. A site that takes ten seconds to load has lost them before they see your name. Speed on an ordinary phone is the first thing to test on any developer's previous work.",
        ],
      },
      {
        h: "How to compare quotes",
        p: ["Ask every developer the same questions, in writing. A serious one will answer all of them without hesitation."],
        list: [
          "Is the price fixed, or can it grow during the project?",
          "Exactly which pages and features are included?",
          "Who owns the website, the design and the domain name when it is finished? The answer should be you.",
          "What do I pay each year after launch, and for what?",
          "Can I see websites you have built, and open them on my phone?",
          "Will the site be set up to be found on Google?",
          "Who do I call when something breaks, and how quickly do you respond?",
        ],
      },
      {
        h: "How ShebaByte prices a website",
        p: [
          "We start with a free conversation about your business and what the website needs to do. Then we send a written scope and one fixed price in birr, with the yearly costs listed separately, so you know the full cost before any work begins. The website, the design and the domain are yours when we finish.",
        ],
      },
    ],
  },
  {
    slug: "choose-pharmacy-software-ethiopia",
    title: "How to Choose Pharmacy Management Software in Ethiopia",
    description: "What pharmacy software must do for an Ethiopian pharmacy: expiry tracking, fast sales, birr pricing, owner-only profit, and the questions to ask before you buy.",
    date: "2026-12-04",
    next: ["PharmaTrack: pharmacy management software for Ethiopia", "/products/pharmatrack"],
    intro:
      "A pharmacy loses money in ways a notebook cannot show: medicines that expire on the shelf, stock that runs out on a busy day, sales that were never written down. Pharmacy management software exists to close those gaps. But not every system fits the way a pharmacy in Ethiopia really works. Here is what to look for, and what to ask before you pay.",
    sections: [
      {
        h: "Start with expiry, not with sales",
        p: [
          "The biggest avoidable loss in most pharmacies is expired stock. Good software records the expiry date of every batch when it arrives, warns you months before a batch expires, and makes sure the batch that expires soonest is the one that gets sold first. This rule is called first expired, first out.",
          "If a system only stores one quantity per medicine and no batches, it cannot do this, and it is a stock list rather than a pharmacy system.",
        ],
      },
      {
        h: "It must be fast at the counter",
        p: [
          "Your staff will use the software with a customer waiting. If recording a sale takes longer than writing it in a book, they will stop using it within a week. Check these during a trial, at the counter, on a busy day:",
        ],
        list: [
          "Finding a medicine by typing a few letters, even when it is misspelled.",
          "Selling by the tablet, the strip or the box, with the stock adjusted correctly each time.",
          "Scanning a barcode with an ordinary scanner or a phone camera.",
          "Recording how the customer paid: cash, Telebirr, CBE Birr or bank transfer.",
          "Handling a refund without corrupting the stock count.",
        ],
      },
      {
        h: "Know your money every day",
        p: [
          "At closing time the owner should be able to see what was sold, how much cash the drawer should hold, and what the pharmacy earned after the cost of the medicines. If getting that number needs a spreadsheet and an hour, the software is not doing its job.",
        ],
      },
      {
        h: "Control what your staff can see and change",
        p: [
          "Every person should sign in with their own account. Staff need to sell and receive stock; they do not need to see cost prices or profit. Look for separate owner and staff roles, and for a record of every change: who edited a price or a quantity, when, and what it was before. That record is what protects you when a number does not add up.",
        ],
      },
      {
        h: "Practical questions for Ethiopia",
        list: [
          "Does it work on a phone? Many pharmacies do not have a computer at the counter, and should not need to buy one.",
          "Is it priced in birr, and can you pay by bank transfer or mobile money?",
          "Does it include a list of medicines used in Ethiopia, so you pick names instead of typing every one?",
          "Is your data backed up automatically, and is it kept separate from every other pharmacy's?",
          "Can you take your data with you if you stop using it?",
          "Is there someone you can call, in your own time zone, when you are stuck?",
        ],
      },
      {
        h: "Try it before you pay",
        p: [
          "Never buy pharmacy software from a demonstration alone. Ask for a free trial, load a part of your real stock, and let the people who work the counter use it for a week. Their opinion matters more than the feature list.",
          "ShebaByte builds PharmaTrack, pharmacy management software made for pharmacies in Ethiopia, with batch and expiry tracking, point of sale, daily reports and staff accounts. It runs in the browser on a phone or a computer, and it is free to try for 30 days.",
        ],
      },
    ],
  },
  {
    slug: "pos-inventory-system-shops-ethiopia",
    title: "POS and Inventory Systems for Shops in Ethiopia: What to Look For",
    description: "A plain guide for Ethiopian shop owners: what a POS and inventory system does, the features that matter, the hardware you really need, and mistakes to avoid.",
    date: "2026-12-04",
    service: "business-management-systems",
    next: ["Inventory, POS and business management systems", "/services/business-management-systems"],
    intro:
      "If you count stock by hand and total the day's sales from a notebook, you already know the problem: by the time you have the numbers, they are out of date, and you are never sure they are right. A point of sale and inventory system fixes that by recording every sale as it happens and taking the stock off by itself. This guide explains what such a system should do for a shop in Ethiopia and how to choose one.",
    sections: [
      {
        h: "What a POS and inventory system actually does",
        p: [
          "Point of sale, or POS, is the screen where a sale is recorded. Inventory is the list of what you have in stock. In a good system the two are one thing: when you sell an item, the stock count drops at the same moment, and the sale appears in the day's report. Nobody copies numbers from one book to another, so the numbers stay right.",
        ],
      },
      {
        h: "The features that matter",
        list: [
          "Fast selling. Find an item by name or barcode and finish the sale in a few seconds.",
          "Stock that updates itself. Every sale, return and delivery changes the count automatically.",
          "Low-stock warnings. The system tells you what to reorder before the shelf is empty.",
          "Cost and selling prices. So the report can show profit, not only sales.",
          "Payment methods. Cash, mobile money and bank transfer recorded separately, so the cash drawer can be checked at closing.",
          "Daily and monthly reports. Best sellers, slow items, and takings for any day you choose.",
          "Staff accounts. Each cashier signs in, and you can see who sold what.",
        ],
      },
      {
        h: "The hardware you really need",
        p: [
          "Less than most sellers suggest. A modern system runs in a web browser, so the phone, tablet or computer you already own is enough to start. A barcode scanner speeds up a busy counter and a receipt printer is useful if customers expect a printed receipt, but neither is required on the first day.",
          "Be careful with any system that only works on one special machine. When that machine fails, your shop stops.",
        ],
      },
      {
        h: "Questions about your data",
        p: [
          "Your sales and stock records are the memory of your business. Ask where they are kept and what happens if the device is lost, stolen or broken. With a system that stores data online and backs it up daily, you sign in on another phone and carry on. With a system that stores everything on one computer in the shop, a single power surge can erase years of records.",
          "Also ask what happens on a slow or unstable connection, and plan for it: know how you will record sales for an hour if the network is down.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Buying more than you need. Start with selling and stock. Add the rest when the basics are part of daily routine.",
          "Skipping the opening stock count. The system is only as correct as the first count you enter.",
          "Not training the staff. A system the cashier avoids is worth nothing.",
          "Sharing one login. If everyone uses the owner's account, you lose the record of who did what.",
          "Choosing on price alone. The cost of a wrong stock count for a year is far higher than the difference between two systems.",
        ],
      },
      {
        h: "Ready-made or built for you",
        p: [
          "If your business is a common type, a ready-made product is usually the quickest and cheapest route. If the way you work is unusual, with several branches, special pricing rules or your own approval steps, a system built around your business will fit better and last longer.",
          "ShebaByte does both. PharmaTrack is our ready-made system for pharmacies, and for other kinds of business we build an inventory and sales system around the way you work, for a fixed price agreed before we start.",
        ],
      },
    ],
  },
  {
    slug: "website-or-mobile-app",
    title: "Website or Mobile App: Which Does Your Business Need?",
    description: "Should your Ethiopian business build a website or a mobile app? How they differ in cost and reach, when each makes sense, and a middle option many overlook.",
    date: "2026-12-04",
    service: "mobile-app-development",
    next: ["Mobile app development in Ethiopia", "/services/mobile-app-development"],
    intro:
      "Many business owners come to us asking for a mobile app when what would help them most is a good website, and a few ask for a website when their idea really needs an app. The two solve different problems. Choosing the right one first can save a large part of your budget.",
    sections: [
      {
        h: "The difference in one paragraph",
        p: [
          "A website opens in a browser. Anyone with a link or a Google search can reach it at once, on any phone or computer, with nothing to install. A mobile app is installed on the phone. It can work more smoothly, send notifications and use the camera or location more deeply, but people must first decide to download it and keep it.",
        ],
      },
      {
        h: "When a website is the right choice",
        list: [
          "You want new customers to find you on Google. Apps do not appear in normal search results; websites do.",
          "People will use it occasionally: to check your services, prices, location or opening hours.",
          "Your budget is limited. One website serves every device, so there is one thing to build and maintain.",
          "You are testing an idea and want to learn what customers want before spending more.",
        ],
      },
      {
        h: "When a mobile app is the right choice",
        list: [
          "People will use it often, daily or several times a week, such as ordering, delivery or a staff tool.",
          "It needs notifications to bring people back at the right moment.",
          "It depends on the phone itself: camera, location, or working for a while without a connection.",
          "You already have loyal customers who will happily install it.",
        ],
      },
      {
        h: "The middle option: a web application",
        p: [
          "There is a third choice that fits many businesses in Ethiopia well. A web application is software that runs in the browser but behaves like an app: people sign in, place orders, record sales and see reports. It works on every phone and computer, costs less than building separate apps, updates itself, and uses little data.",
          "PharmaTrack, our pharmacy system, is built this way. A pharmacist opens it on the phone they already own, with nothing to install, and it works the same on the computer in the back office.",
        ],
      },
      {
        h: "Think about your customers' phones and data",
        p: [
          "Storage space and mobile data are real costs for your customers. A large app that must be downloaded and updated is a barrier; a light page that opens from a link in Telegram or WhatsApp is not. Whatever you build, it should load quickly on an ordinary phone and an ordinary connection.",
        ],
      },
      {
        h: "A simple way to decide",
        p: [
          "Ask one question: will the same person use this many times a week? If not, build a website. If yes, consider a web application first, and a mobile app when you need what only an app can do. Many successful products start as a website, prove that customers want them, and add an app later.",
          "If you are unsure, talk to us. The first conversation is free, and we will tell you honestly which option fits your business, even when it is the cheaper one.",
        ],
      },
    ],
  },
];
