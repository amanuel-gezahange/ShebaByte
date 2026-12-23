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
  /** Slug of the service page that lists this guide under its FAQ. */
  service?: string;
  /** Set on guides written in Amharic. They are listed separately and shown in an Ethiopic font. */
  lang?: "am";
  /** English title for the share image of an Amharic guide (the image font has no Ethiopic letters). */
  ogTitle?: string;
  /** Slug of the same guide in the other language, if there is one. Set it on both. */
  twin?: string;
};

export const guides: Guide[] = [
  {
    slug: "website-cost-ethiopia",
    title: "How Much Does a Website Cost in Ethiopia?",
    description: "What decides the price of a website in Ethiopia, which costs come back every year, and how to compare quotes from web developers before you pay.",
    date: "2026-12-04",
    twin: "am-website-cost-ethiopia",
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
    next: ["Business management systems in Ethiopia", "/services/business-management-systems"],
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
          "ShebaByte builds inventory and point of sale systems for pharmacies and other businesses in Ethiopia, with batch and expiry tracking, daily reports and staff accounts, running in the browser on a phone or a computer.",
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
          "ShebaByte builds inventory and sales systems around the way you work, for a fixed price agreed before we start.",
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
          "The business systems we build work this way. Staff open the system on the phone they already own, with nothing to install, and it works the same on the computer in the back office.",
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
  {
    slug: "mobile-app-cost-ethiopia",
    title: "How Much Does a Mobile App Cost in Ethiopia?",
    description: "What decides the price of a mobile app in Ethiopia, the costs that continue after launch, and how to keep the first version small enough to afford.",
    date: "2026-12-20",
    twin: "am-mobile-app-cost-ethiopia",
    service: "mobile-app-development",
    next: ["Mobile app development in Ethiopia", "/services/mobile-app-development"],
    intro:
      "A mobile app costs more than a website, and the gap between a cheap quote and an expensive one is even wider. That is because \"an app\" can mean a simple catalogue with a call button or a full delivery service with drivers, payments and live tracking. This guide explains what you are paying for, which costs continue after launch, and how to keep the first version affordable.",
    sections: [
      {
        h: "What decides the price",
        list: [
          "The number of screens and what each one does. A screen that shows information is quick to build. A screen where people order, pay or chat is not.",
          "Android only, or Android and iPhone. Most phones in Ethiopia run Android. Supporting iPhone as well adds work and testing, so decide based on what your customers carry.",
          "Accounts and sign-in. As soon as people sign in, the app needs registration, forgotten passwords, and a secure place to keep their data.",
          "The system behind the app. An app is only the part people see. Orders, users and reports live on a server and in an admin panel that also have to be built.",
          "Payments. Connecting to mobile money or a payment gateway takes development, testing and an agreement with the provider.",
          "Working on a weak connection. An app that still works when the network drops and catches up later is more useful here, and more work to build.",
          "Languages. Amharic and English, or more, means every screen is written and checked for each.",
        ],
      },
      {
        h: "The costs after launch",
        p: ["Building the app is the largest cost, but it is not the last. Ask about these before you agree a price:"],
        list: [
          "App store accounts. Google and Apple both charge developers a fee to publish apps, paid in foreign currency. The account should be in your company's name, not your developer's.",
          "Hosting. The server that stores your users and orders is paid for every month for as long as the app runs.",
          "Updates. Phones and app store rules change every year, and an app that is never updated eventually stops working or is removed.",
          "Messages. If the app sends SMS codes or notifications through a paid service, each message has a small cost.",
          "Support and new features. Real users will ask for changes within weeks. Budget for them.",
        ],
      },
      {
        h: "Do you need an app at all?",
        p: [
          "Often the honest answer is not yet. If people will use it only now and then, a fast website or a web application does the same job for less, works on every phone and needs no download. An app earns its cost when the same people use it several times a week, or when it needs notifications, the camera or location.",
          "We explain the difference in more detail in our guide on choosing between a website and a mobile app.",
        ],
      },
      {
        h: "How to keep the first version affordable",
        list: [
          "Write down the one thing the app must do well, and build only that first.",
          "Launch on Android first if that is what most of your customers use, and add iPhone when the idea is proven.",
          "Start with payment on delivery or by transfer, and add in-app payment in the second version.",
          "Use an admin panel in the browser instead of a second app for your staff.",
          "Put the first version in the hands of twenty real customers before spending on anything else.",
        ],
      },
      {
        h: "Questions to ask a developer",
        list: [
          "Is the price fixed, and exactly which screens and features does it cover?",
          "Does the price include the server side and the admin panel?",
          "Who owns the code, and whose name are the app store accounts in?",
          "What will I pay every month and every year after launch?",
          "Can I install working versions on my own phone while you build?",
          "Who fixes it when a phone update breaks something?",
        ],
      },
      {
        h: "How ShebaByte prices an app",
        p: [
          "We begin with a free conversation and help you decide what the first version really needs. Then you get a written scope and one fixed price in birr, with the running costs listed separately. You try working versions on your own phone during the build, and the code and accounts are yours at the end.",
        ],
      },
    ],
  },
  {
    slug: "choose-software-company-ethiopia",
    title: "How to Choose a Software Development Company in Ethiopia",
    description: "What to check before you hire a software company in Ethiopia: past work, ownership, price, support, and the warning signs that a project will go wrong.",
    date: "2026-12-20",
    twin: "am-choose-software-company-ethiopia",
    service: "custom-software-development",
    next: ["Custom software development in Ethiopia", "/services/custom-software-development"],
    intro:
      "Hiring a software company is hard when you are not technical yourself. Every company says it is professional, and you cannot read the code to check. But you do not need to. The companies that deliver behave differently from the ones that disappoint, long before any code is written. Here is what to look at.",
    sections: [
      {
        h: "First, be clear about your own problem",
        p: [
          "Before you call anyone, write half a page in plain words: what goes wrong in your business today, who would use the new system, and what would be different if it worked. You do not need to know the solution. A good company will work that out with you. But a clear problem lets you compare what different companies propose.",
        ],
      },
      {
        h: "What to check",
        list: [
          "Work you can open. Ask for something they built that you can use on your own phone, not screenshots. Check how fast it loads on mobile data.",
          "Whether they ask about your business. A company that quotes a price in the first five minutes has not understood the job. Good ones ask many questions first.",
          "A written scope. You should receive a document that lists what will be built, in words you understand.",
          "A fixed price or a clear way of charging. Know how the total can change, and who decides.",
          "Ownership. The code, the design, the data, the domain name and every account should belong to you at the end. Get it in writing.",
          "Progress you can see. You should be shown working software every week or two, not only at the end.",
          "Support after launch. Ask who you call, how fast they answer, and what it costs.",
          "How they talk to you. If they cannot explain something without technical words now, it will not get better later.",
        ],
      },
      {
        h: "Warning signs",
        list: [
          "A price far below every other quote. Something has been left out, or the work will stop halfway.",
          "Full payment asked before anything is built.",
          "No written agreement, or one that does not say who owns the result.",
          "Promises that everything is easy and will be ready in a few days.",
          "Accounts, hosting and the domain name registered in the developer's own name.",
          "Slow or vague answers before you have paid. They will be slower afterwards.",
        ],
      },
      {
        h: "Freelancer or company?",
        p: [
          "A good freelancer can be the right choice for a small website. The risk is that one person can become busy, sick or unreachable, and your project stops with them. For a system your business will depend on every day, make sure more than one person knows how it works, and that you hold the code and the passwords yourself.",
        ],
      },
      {
        h: "Should you look outside Ethiopia?",
        p: [
          "Foreign companies can be excellent, but consider the practical side: payment in foreign currency, different working hours, and a team that has never seen how a business here actually runs. A local company understands birr, mobile money, Amharic, the Ethiopian calendar and what the network is like outside the office. For most business systems that knowledge matters more than anything else.",
        ],
      },
      {
        h: "Start small",
        p: [
          "If you are unsure about a company, do not begin with your largest project. Agree a small first piece with a fixed price: a website, or one part of the system. You will learn how they work at little risk, and a good company will be glad to earn the rest.",
          "At ShebaByte the first conversation is free, the scope and price are written down before any work starts, and everything we build belongs to you.",
        ],
      },
    ],
  },
  {
    slug: "domain-name-ethiopia",
    title: "How to Get a Domain Name for Your Business in Ethiopia",
    description: "Domain names for Ethiopian businesses: .com or .et, how to choose a good name, who should own it, and the mistakes that cost people their address.",
    date: "2026-12-20",
    service: "website-development",
    next: ["Website design and development in Ethiopia", "/services/website-development"],
    intro:
      "A domain name is your address on the internet: the yourcompany.com that people type to reach your website, and the part after the @ in a professional email address. It is a small yearly cost, but it is one of the few things in a website project that you must get right at the start, because changing it later means losing the address your customers know.",
    sections: [
      {
        h: ".com or .et?",
        p: [
          "You have two main choices. A name ending in .com is international, well known and bought from registrar companies online. A name ending in .et, such as yourcompany.com.et, is Ethiopia's own ending and is issued through Ethio Telecom.",
        ],
        list: [
          ".com is quick to register and is what most people type by habit. It is paid for in foreign currency, usually with an international card, which is why many businesses ask their web developer to arrange it.",
          ".et shows clearly that you are an Ethiopian business and is paid for locally. Registration involves paperwork with Ethio Telecom, so ask them for the current requirements and fees before you plan around it.",
          "Either can rank well on Google. Choose the one you can register reliably and renew without trouble, and if your budget allows, hold both.",
        ],
      },
      {
        h: "How to choose a good name",
        list: [
          "Use your business name, as short as you can make it.",
          "Make it easy to say on the phone. If you have to spell it every time, it is the wrong name.",
          "Avoid hyphens, numbers and unusual spellings.",
          "Check that the same name is free on the social media you use, so customers find one name everywhere.",
          "If your exact name is taken, add your city or what you do, not random letters.",
        ],
      },
      {
        h: "Who should own it",
        p: [
          "You. This is the most important point in this guide. A domain name is registered to whoever's details are on the account. If your developer, a friend or a former employee registers it in their own name, they control your address, your website and your email, whatever you paid.",
          "It is fine for a developer to do the registration for you. Just make sure the account is in your company's name, with your own email address and phone number, and that you are given the login details.",
        ],
      },
      {
        h: "Renewal: the mistake that costs people their address",
        p: [
          "A domain name is rented by the year, not bought forever. If the renewal is missed, the website and email stop working, and after a waiting period anyone else can register the name. Businesses lose addresses they have used for years this way.",
        ],
        list: [
          "Know the renewal date and write it where you will see it.",
          "Keep the contact email on the account up to date, because that is where reminders go.",
          "Pay for several years at once if you can.",
          "Agree in writing who is responsible for renewing: you or your developer.",
        ],
      },
      {
        h: "Email on your own name",
        p: [
          "Once you own a domain you can have addresses such as info@yourcompany.com. It costs little and it changes how customers, banks and suppliers see you. A quote sent from a company address is trusted more than one sent from a free personal account.",
        ],
      },
      {
        h: "How ShebaByte helps",
        p: [
          "When we build a website we help you choose the name, register it in your company's name, connect it to the site and to email, and remind you before it expires. The domain is yours from the first day and stays yours if you ever stop working with us.",
        ],
      },
    ],
  },
  {
    slug: "accept-online-payments-ethiopia",
    title: "How to Accept Online Payments on a Website in Ethiopia",
    description: "The ways an Ethiopian business can take payment through a website or app: mobile money, bank transfer and payment gateways, and what each one needs from you.",
    date: "2026-12-20",
    service: "website-development",
    next: ["Website design and development in Ethiopia", "/services/website-development"],
    intro:
      "A few years ago, selling online in Ethiopia meant taking an order on the website and collecting cash at the door. That has changed. Mobile money is in most pockets, banks have apps, and licensed payment gateways now connect them to websites. This guide explains the options, from the simplest to the most complete, so you can pick the one that fits your business today.",
    sections: [
      {
        h: "Option 1: order online, pay by transfer or on delivery",
        p: [
          "The customer orders on the website and then pays by mobile money, bank transfer or cash, and your staff confirm the payment by hand. Nothing has to be connected, so you can start this week.",
          "It works well for a small number of orders. Its weakness is the manual step: someone must check every payment against every order, and mistakes and delays grow as orders grow.",
        ],
      },
      {
        h: "Option 2: a payment gateway",
        p: [
          "A payment gateway is a company that sits between your website and the banks and mobile money services. The customer presses pay, chooses a method such as Telebirr, CBE Birr, M-Pesa or a bank card, approves it on their phone, and your website is told at once that the order is paid. Chapa and SantimPay are examples of gateways operating in Ethiopia.",
          "One connection gives you many payment methods, and nobody has to match payments by hand. In exchange, the gateway takes a fee on each payment and needs your business documents before it opens an account.",
        ],
      },
      {
        h: "Option 3: connecting directly to one provider",
        p: [
          "A business can also connect its website straight to a single mobile money service or bank. This can make sense when nearly all your customers use the same one. It usually takes longer to arrange than a gateway and covers only that one method.",
        ],
      },
      {
        h: "What you will need",
        list: [
          "A registered business: a trade licence and tax identification number are normally required to open a merchant account.",
          "A business bank account for the money to be settled into.",
          "A working website or app with clear prices and terms. Providers check it before they approve you.",
          "A developer to connect the website to the provider and test it properly.",
          "Time. Approval is not instant, so start the application before the website is finished.",
        ],
      },
      {
        h: "Questions to ask a payment provider",
        list: [
          "Are you licensed by the National Bank of Ethiopia?",
          "What fee do you take on each payment, and are there monthly or set-up fees?",
          "How many days until the money reaches my bank account?",
          "Which payment methods do my customers get?",
          "How do refunds work?",
          "Who do I call when a customer has paid but the order did not go through?",
        ],
      },
      {
        h: "Keep your customers' trust",
        list: [
          "Show the full price, including delivery, before the customer pays.",
          "Send a confirmation at once, on screen and by SMS or email.",
          "Publish a clear refund and delivery policy.",
          "Never ask customers to type a PIN or password into your own website. A proper payment is approved on the provider's page or on the customer's own phone.",
        ],
      },
      {
        h: "Where to start",
        p: [
          "If you are new to selling online, begin with option 1 and learn what your customers order. When the manual checking becomes a burden, move to a gateway. Fees, rules and providers change, so confirm the details with the provider before you decide.",
          "ShebaByte builds websites and ordering systems for businesses in Ethiopia and connects them to the payment method that suits you.",
        ],
      },
    ],
  },
  {
    slug: "get-business-found-on-google-ethiopia",
    title: "How to Get Your Business Found on Google in Ethiopia",
    description: "Steps for Ethiopian businesses to appear on Google and Google Maps: a free Business Profile, reviews, a fast website and pages that answer real questions.",
    date: "2026-12-20",
    service: "website-development",
    next: ["Website design and development in Ethiopia", "/services/website-development"],
    intro:
      "When someone in your city needs what you sell, many of them search on their phone before they ask a friend. If your business does not appear, a competitor gets the call. Being found on Google is not a secret or a trick. It is a list of ordinary jobs, most of them free, done properly and kept up. Here they are, in the order that brings results fastest.",
    sections: [
      {
        h: "1. Create a free Google Business Profile",
        p: [
          "This is the listing that appears on Google Maps and in the box of local businesses at the top of a search. It costs nothing, and for a local business it often brings more calls than the website itself.",
        ],
        list: [
          "Use your real business name, exactly as it is on your sign.",
          "Choose the category that describes you most precisely.",
          "Place the pin on your true location and add landmarks to the description, since many streets have no names people use.",
          "Add your phone number, opening hours and website.",
          "Upload real photos: the front of the building, the inside, your products, your team.",
          "Complete the verification Google asks for, or the profile will not show.",
        ],
      },
      {
        h: "2. Ask happy customers for reviews",
        p: [
          "Reviews are the strongest signal a local business can earn. Google shows well-reviewed businesses more often, and people choose them more often. Ask every satisfied customer, send them the link, and reply to each review, including the unhappy ones. Never buy reviews or write your own. Fake ones are easy to spot and can get a profile removed.",
        ],
      },
      {
        h: "3. Have a website that is fast on a phone",
        p: [
          "Your profile tells Google where you are. Your website tells it what you do. A site that opens quickly on mobile data, works on a small screen and says clearly what you offer will be shown above a slow one. Open your own site on an ordinary phone, away from the office Wi-Fi. If you are waiting, so are your customers.",
        ],
      },
      {
        h: "4. Say plainly what you do and where",
        p: [
          "Google can only match you to a search if the words are on your page. Write the way your customers speak. If people search for \"dental clinic in Bole\", those words should appear in your page title and text, not only a slogan. Give each service its own page instead of listing ten services in one paragraph.",
        ],
      },
      {
        h: "5. Answer the questions customers ask",
        p: [
          "Every week customers ask you the same questions: how much, how long, what do I need to bring. Each of those is something people also type into Google. A page that answers one question honestly and fully can bring visitors for years. This guide is an example of exactly that.",
        ],
      },
      {
        h: "6. Use the same details everywhere",
        p: [
          "Your name, phone number and location should be written the same way on your website, your Google profile, Facebook, Telegram and any business directory. Matching details tell Google that these all belong to one real business.",
        ],
      },
      {
        h: "7. Get mentioned by others",
        p: [
          "A link to your website from another trusted site counts as a recommendation. Ask for one from suppliers, partners, associations you belong to and local directories. A few genuine links are worth more than hundreds of bought ones.",
        ],
      },
      {
        h: "Be patient, and be careful who you pay",
        p: [
          "A new website usually takes months, not days, to climb. Nobody can guarantee first place, because nobody controls Google. Be wary of anyone who promises it, or who sells thousands of links or reviews. Steady, honest work is what lasts.",
          "Every website ShebaByte builds is set up for search from the first day: fast pages, clear titles, a sitemap and the structured information Google reads.",
        ],
      },
    ],
  },
  {
    slug: "restaurant-pos-system-ethiopia",
    title: "POS Systems for Restaurants and Cafés in Ethiopia",
    description: "What a restaurant or café in Ethiopia should expect from a POS system: orders to the kitchen, table bills, stock, daily reports, and how to choose one.",
    date: "2026-12-20",
    service: "business-management-systems",
    next: ["Business management systems in Ethiopia", "/services/business-management-systems"],
    intro:
      "A restaurant is harder to run on paper than a shop. Orders change after they are written, one table pays three ways, the kitchen cannot read the waiter's handwriting, and at midnight nobody is sure the cash matches the sales. A point of sale system built for restaurants solves these problems, but only if it fits the way your floor and kitchen really work.",
    sections: [
      {
        h: "How a restaurant system differs from a shop system",
        p: [
          "A shop sells an item and the sale is finished. A restaurant opens an order, adds to it over an hour, sends parts of it to the kitchen and the bar, and closes it only when the guests leave. A system made for shops cannot follow that, so make sure what you are shown was designed for tables and kitchens.",
        ],
      },
      {
        h: "The features that matter",
        list: [
          "Tables and open bills. See which tables are occupied and what each one has ordered so far.",
          "Orders sent to the kitchen. The order appears on a kitchen screen or printer the moment the waiter enters it, so nothing is shouted or lost.",
          "Changes and notes. No onion, extra spicy, fasting dish: the kitchen needs to see it clearly.",
          "Splitting and merging bills. Guests pay separately, or two tables become one.",
          "Payment methods recorded separately. Cash, mobile money and card, so the drawer can be checked at closing.",
          "Waiter accounts. Each waiter signs in, and you can see who took and who cancelled every order.",
          "Daily reports. Sales by item, by hour and by waiter, ready when you close.",
        ],
      },
      {
        h: "Stock and food cost",
        p: [
          "The quiet losses in a restaurant are in the kitchen store: ingredients that spoil, portions that grow, items that leave by the back door. A system that links each dish to its ingredients can show what should have been used against what was bought. Start simply. Even tracking only drinks and your ten most expensive ingredients will show you most of what you need to know.",
        ],
      },
      {
        h: "Cancelled orders: where the money goes missing",
        p: [
          "The commonest way money disappears is an order that is served, paid for in cash and then cancelled in the system. Look for a system where only a manager can cancel an order after it has gone to the kitchen, and where every cancellation is recorded with a name and a time. Read that report every day.",
        ],
      },
      {
        h: "Hardware, power and network",
        list: [
          "A system that runs in the browser works on tablets and phones you already own. Waiters can take orders at the table.",
          "A kitchen printer or screen is the one piece worth buying early.",
          "Ask what happens when the internet drops in the middle of service, and have a plan for it.",
          "Power cuts happen. Tablets and phones keep working on battery; a desktop computer does not.",
        ],
      },
      {
        h: "Receipts and tax",
        p: [
          "Businesses in Ethiopia are required to issue receipts in the way the tax authority sets out, which for many means an approved cash register machine. Do not assume that a POS system replaces it. Ask the seller exactly how their system works alongside the tax requirements, and confirm with your accountant before you buy.",
        ],
      },
      {
        h: "How to choose",
        list: [
          "Try it during a real service, with your own menu, not in a quiet demonstration.",
          "Let your waiters and cooks use it. If they find it slow, they will go back to paper.",
          "Check that the menu and prices are easy for you to change yourself.",
          "Ask who answers the phone on a Saturday night when it stops working.",
          "Make sure your sales data is backed up and that you can take it with you.",
        ],
      },
      {
        h: "Ready-made or built for you",
        p: [
          "A single café with a simple menu is usually well served by a ready-made system. A restaurant with several branches, a central kitchen, delivery or its own way of working may be better served by a system built around it.",
          "ShebaByte builds ordering, sales and stock systems around the way a business works, for a fixed price agreed before we start.",
        ],
      },
    ],
  },
  {
    slug: "school-management-system-ethiopia",
    title: "School Management Systems in Ethiopia: What to Look For",
    description: "What a school management system should do for a school in Ethiopia: student records, fees, marks, attendance and parent communication, and how to choose one.",
    date: "2026-12-20",
    service: "business-management-systems",
    next: ["Business management systems in Ethiopia", "/services/business-management-systems"],
    intro:
      "A school keeps more records than most businesses: every student, every fee payment, every mark in every subject, every day of attendance. In many schools these live in separate registers held by different people, and preparing report cards or finding out who has not paid takes days. A school management system puts them in one place. This guide explains what to expect from one and how to choose.",
    sections: [
      {
        h: "What a school management system does",
        p: [
          "It keeps one record for each student and connects everything else to it: the class they are in, the fees they owe and have paid, their marks, their attendance and their parents' phone numbers. Information is entered once, by the person who knows it, and seen by everyone who needs it.",
        ],
      },
      {
        h: "The parts that matter most",
        list: [
          "Student records and registration. Admission, class and section, family contacts, and promotion to the next grade at the end of the year.",
          "Fees. What each student owes, what has been paid, receipts, and a list of who is behind, by class, at any moment.",
          "Marks and report cards. Teachers enter marks; totals, averages, ranks and printed report cards are produced by the system.",
          "Attendance. Recorded daily by class, with absences visible to the office.",
          "Communication with parents. Messages about fees, results and meetings sent by SMS or a messaging app.",
          "Staff records. Teachers, subjects, classes and timetables.",
        ],
      },
      {
        h: "Requirements particular to Ethiopia",
        list: [
          "The Ethiopian calendar. Academic years, terms and dates should be shown the way your school uses them.",
          "Amharic and other languages. Names, report cards and messages in the languages parents read.",
          "Your grading rules. Assessment weights, pass marks and report card layout differ between schools, and the system must follow yours.",
          "Fee payment by bank and mobile money. Many parents pay at a bank or by phone, and the office needs a simple way to record it.",
          "Phones before computers. Teachers should be able to enter marks and attendance from the phone in their pocket.",
          "Unreliable internet. Ask how the system behaves when the connection is slow or drops.",
        ],
      },
      {
        h: "Protecting students' information",
        p: [
          "A school holds private information about children and families. Each staff member should have their own login and see only what their job needs: a teacher sees their own classes, the accountant sees fees, the director sees everything. Ask where the data is stored, how it is backed up, and for a record of who changed a mark or a payment.",
        ],
      },
      {
        h: "Do not try to start everything at once",
        p: [
          "Schools that switch every process on the first day usually give up. Start with the part that causes the most trouble, which for most schools is fees or report cards. Run it for a term. When the staff trust it, add the next part.",
          "The best time to begin is before a new academic year, so that records start clean. Entering student lists takes time, so plan for it during the break.",
        ],
      },
      {
        h: "Questions to ask before you buy",
        list: [
          "Can you show me a report card produced in our school's format?",
          "Does it support the Ethiopian calendar and Amharic?",
          "Can teachers use it on a phone?",
          "Will you bring our existing student lists in from our spreadsheets?",
          "Who trains our staff, and who do we call during the registration rush?",
          "What do we pay each year, and does the price change with the number of students?",
          "If we stop using it, can we take our records with us?",
        ],
      },
      {
        h: "Ready-made or built for your school",
        p: [
          "A ready-made system is quicker to start and suits a school whose way of working is close to the standard. A school with its own grading rules, several campuses or particular fee arrangements often fits better into a system built around it.",
          "ShebaByte builds management systems around the way an organisation works, for a fixed price agreed in writing before we start.",
        ],
      },
    ],
  },
  {
    slug: "custom-software-or-ready-made",
    title: "Custom Software or Ready-Made: Which Does Your Business Need?",
    description: "When should an Ethiopian business buy ready-made software, and when is custom software worth it? An honest comparison of cost, fit, risk and ownership.",
    date: "2026-12-20",
    service: "custom-software-development",
    next: ["Custom software development in Ethiopia", "/services/custom-software-development"],
    intro:
      "We build custom software for a living, and we still tell many of the business owners we meet not to buy it. Ready-made software is often the better choice. Custom software is worth its price only in particular situations. Knowing which situation you are in can save you a great deal of money either way.",
    sections: [
      {
        h: "The difference",
        p: [
          "Ready-made software is a finished product that many businesses use as it is, usually for a monthly or yearly fee. Custom software is built for one business, around the way that business works, and belongs to it.",
          "Think of a suit. One bought from the rack is cheaper, available today and fits most people well enough. One made by a tailor costs more and takes longer, and fits you exactly.",
        ],
      },
      {
        h: "When ready-made is the right choice",
        list: [
          "Your need is common: accounting, email, simple stock and sales, basic payroll.",
          "You need it working this month.",
          "Your business is new, and the way you work is still changing.",
          "You can adjust your process a little to suit the software.",
          "You can try it for free before you pay.",
        ],
      },
      {
        h: "When custom software is worth it",
        list: [
          "The way you work is what makes you better than your competitors, and no product follows it.",
          "You are paying staff to copy information between two or three programs that do not talk to each other.",
          "You have tried ready-made products and your team worked around them instead of with them.",
          "A product's fee per user or per branch grows faster than your business does.",
          "You need it in Amharic, with the Ethiopian calendar, local payment methods or reports in the format an authority asks for, and no product offers that.",
          "You want to own the system and your data outright.",
        ],
      },
      {
        h: "Compare the real cost",
        p: [
          "Ready-made looks cheaper because the first payment is small. Custom looks expensive because the first payment is large. Neither first payment is the real cost. Compare them over three to five years.",
        ],
        list: [
          "Ready-made: the subscription for every user, every month, often priced in foreign currency, plus the hours your staff spend working around what it cannot do.",
          "Custom: the price of building it, then hosting, support and the changes you will want as the business grows.",
        ],
      },
      {
        h: "The risks of each",
        list: [
          "Ready-made: the price can rise, features can change, the company can close or stop serving your country, and your data sits in a system you do not control. Ask how you would get your data out.",
          "Custom: it depends on who builds it. A poor developer can leave you with something unfinished that nobody else can maintain. Reduce the risk with a written scope, a fixed price, working versions shown often, and ownership of the code.",
        ],
      },
      {
        h: "The middle path",
        p: [
          "You rarely have to choose only one. Use ready-made products for the things every business does the same way, and build custom only for the part that is particular to you. A custom system can also start small: one process, done well, and extended once it has proved its worth.",
        ],
      },
      {
        h: "Three questions to decide",
        list: [
          "Is there a product that already does most of what I need? If yes, try it first.",
          "Is the part it does not do important to how I earn money, or just a habit I could change?",
          "Over five years, which will cost more: adapting my business to the product, or building the system around my business?",
        ],
      },
      {
        h: "An honest opinion, free",
        p: [
          "Tell us how your business works, and we will tell you whether you need custom software at all. When a ready-made product would serve you better, we will say so.",
        ],
      },
    ],
  },

  {
    slug: "custom-software-cost-ethiopia",
    title: "How Much Does Custom Software Cost in Ethiopia?",
    description: "What decides the price of custom software in Ethiopia, the costs that continue after launch, and how to get a quote you can trust before you commit.",
    date: "2026-12-21",
    service: "custom-software-development",
    next: ["Custom software development in Ethiopia", "/services/custom-software-development"],
    intro:
      "Custom software has no price list, because no two systems are the same. A booking tool for one clinic and a stock system for a distributor with ten branches are both \"custom software\", and one is many times the work of the other. What you can do is understand what the price is made of, so that a quote makes sense when you read it and you can tell a fair one from a careless one.",
    sections: [
      {
        h: "What decides the price",
        p: ["Software is priced by the work it takes to design, build and test. These are the things that add work:"],
        list: [
          "How many different jobs the system does. Recording sales is one job. Sales, stock, purchasing, staff and accounts are five.",
          "How many kinds of user there are. An owner, a cashier and a storekeeper each need their own screens and their own permissions.",
          "Rules that are special to your business. Discounts, approvals, commissions and credit limits all have to be understood and built one by one.",
          "Connections to other systems. Payments, SMS, accounting software or a machine on the shop floor each take time to connect and test.",
          "Existing records. Moving years of customers and stock from notebooks and spreadsheets into the new system is real work.",
          "Reports. Every report the owner wants has to be designed, calculated and checked against real numbers.",
          "Branches and weak connections. A system that must keep working in several places, or when the internet drops, is harder to build.",
        ],
      },
      {
        h: "Fixed price or paid by the hour",
        p: [
          "There are two common ways to charge. With a fixed price, the work is written down first and one total is agreed. With time-based charging, you pay for the hours or months the team works, and the total is known only at the end.",
          "A fixed price protects you from surprises, but it needs a clear written scope, because anything outside it is a new cost. Time-based charging is more flexible when nobody yet knows exactly what is needed, but it puts the risk on you. For a first project with a new company, a fixed price for a clearly described piece of work is usually the safer choice.",
        ],
      },
      {
        h: "The costs after launch",
        list: [
          "Hosting. The server that runs the system and stores your data is paid for every month.",
          "Backups and security updates. Someone has to keep the system safe and make sure the backups really work.",
          "Support. Staff will have questions and things will occasionally break. Know who answers and what it costs.",
          "Changes. Your business will change, and the software has to follow. Budget something for improvements every year.",
        ],
      },
      {
        h: "Why quotes for the same project differ so much",
        p: [
          "When three companies give three very different prices, they have usually imagined three different systems. One has included training, data transfer and a year of support. Another has priced only the screens you mentioned in the meeting. Before comparing totals, compare what is inside each quote, line by line.",
          "A very low quote often means something important has been left out, and you will pay for it later as an extra, or the work will stop when the money runs out.",
        ],
      },
      {
        h: "How to keep the cost down",
        list: [
          "Start with the one part of the business that causes the most trouble today, and add the rest later.",
          "Write down how the work is done now, step by step, before the first meeting. It saves the developer's time, which is what you pay for.",
          "Leave out features you would only use once a year.",
          "Use the phones and computers you already own. A system that runs in the browser needs no special hardware.",
          "Choose one person in your business to answer the developer's questions quickly. Slow answers make projects long, and long projects cost more.",
        ],
      },
      {
        h: "What a good quote contains",
        list: [
          "A list of what will be built, in words you understand.",
          "What is not included.",
          "The total price, and when each payment is due.",
          "A timeline with points where you see working software.",
          "The running costs after launch, listed separately.",
          "A sentence that says the code and the data belong to you.",
        ],
      },
      {
        h: "How ShebaByte prices custom software",
        p: [
          "The first conversation is free. We learn how your business works, agree with you what the first version should do, and send a written scope with one fixed price in birr and the running costs listed separately. You see working progress during the build, and the code and data are yours at the end.",
        ],
      },
    ],
  },
  {
    slug: "erp-software-ethiopia",
    title: "ERP Software in Ethiopia: What It Is and Whether You Need One",
    description: "A plain explanation of ERP software for Ethiopian businesses: what it does, when a business is ready for one, why ERP projects fail, and how to start small.",
    date: "2026-12-21",
    service: "business-management-systems",
    next: ["Business management systems in Ethiopia", "/services/business-management-systems"],
    intro:
      "ERP is one of those terms that everyone uses and few explain. It stands for enterprise resource planning, which does not help much. In plain words, an ERP is one system that holds the main records of a business, sales, stock, purchasing, finance and staff, so that every department works from the same numbers. This guide explains when that is worth having and how to avoid the common ways these projects go wrong.",
    sections: [
      {
        h: "What an ERP actually does",
        p: [
          "In a business without one, sales keeps its own records, the store keeps another, and finance keeps a third. At the end of the month someone tries to make the three agree. In a business with an ERP, a sale is entered once: the stock goes down, the invoice is created and the income appears in the accounts, without anyone typing it again.",
        ],
        list: [
          "Sales and customers: quotations, orders, invoices and what each customer owes.",
          "Stock: what you have, where it is, and when to reorder.",
          "Purchasing: orders to suppliers and what you owe them.",
          "Finance: income, expenses and the reports the owner and the accountant need.",
          "Staff: employees, attendance and payroll.",
        ],
      },
      {
        h: "Signs that your business is ready",
        list: [
          "The same information is typed into two or three different places.",
          "Reports arrive weeks late, and people argue about which number is right.",
          "You cannot say what is in stock without sending someone to count.",
          "You have more than one branch and cannot see them together.",
          "The business depends on one person who knows where everything is written.",
        ],
      },
      {
        h: "When you do not need one yet",
        p: [
          "A small business with one location and a handful of staff rarely needs a full ERP. A good point of sale and stock system, or a simple system for the one process that hurts most, will do more good at a fraction of the cost. Buy for the business you have today and can run tomorrow, not for the one in the brochure.",
        ],
      },
      {
        h: "Three ways to get one",
        list: [
          "An international product. Powerful and proven, but priced in foreign currency, built around how businesses work elsewhere, and usually needing a consultant to set up.",
          "An open-source system adapted for you. No licence fee, but you still pay someone to install, adapt and support it, and it can be more than you need.",
          "A system built around your business. It fits the way you already work and includes only what you use. It depends on choosing a developer who will still be there in five years.",
        ],
      },
      {
        h: "Why ERP projects fail",
        list: [
          "Trying to start everything on the same day. Begin with one department, get it working, then add the next.",
          "Nobody inside the business owns the project. Someone senior has to make decisions and push the change through.",
          "Staff are not trained, so they keep their notebooks and enter data late or not at all.",
          "Old records are moved in without being cleaned, and the new system starts with wrong numbers.",
          "The system is bent to copy every old habit instead of using the change to simplify the work.",
        ],
      },
      {
        h: "What to check for Ethiopia",
        list: [
          "Amharic where your staff need it, and the Ethiopian calendar and fiscal year in dates and reports.",
          "Birr as the main currency, with foreign currency handled properly if you import.",
          "Tax requirements. Ask exactly how the system works alongside the receipts and reports the tax authority requires, and confirm with your accountant.",
          "What happens when the internet or the power is off.",
          "Local support in your working hours, from people you can call.",
        ],
      },
      {
        h: "A sensible way to start",
        p: [
          "Pick the part of the business where mistakes cost the most, usually stock or sales. Put that into a system, train the people who use it, and run it for a few months. Then add purchasing, then finance. Each step pays for itself before you commit to the next.",
          "ShebaByte builds business management systems this way: the parts you need, in the order that helps most, for a fixed price agreed before we start.",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-website-ethiopia",
    title: "How to Start Selling Online in Ethiopia: E-commerce Websites Explained",
    description: "What an online shop in Ethiopia needs: products, ordering, payment, delivery and trust. A practical guide for businesses that want to sell through a website.",
    date: "2026-12-21",
    service: "website-development",
    next: ["Website design and development in Ethiopia", "/services/website-development"],
    intro:
      "Plenty of Ethiopian businesses already sell online without calling it that: they post a photo on Telegram or Facebook, a customer sends a message, and a driver delivers. It works, until the messages become too many to answer. An e-commerce website takes over the repetitive part, showing the products, taking the order and recording the payment, so that you can serve more customers with the same staff.",
    sections: [
      {
        h: "Social media shop or your own website?",
        p: [
          "You do not have to choose. Social media is where people discover you, and it costs nothing to start. But every order there is a conversation: the price, the size, the colour, the location, the payment. A website answers those questions before the customer asks, takes orders at midnight, and appears on Google when someone searches for what you sell.",
          "Most businesses that do well online use both. The posts bring people in, and the link sends them to the website to order.",
        ],
      },
      {
        h: "What an online shop needs",
        list: [
          "Products with clear photos, prices in birr and honest descriptions.",
          "Categories and a search box, so a customer finds an item in a few taps.",
          "A basket and a short checkout. Every extra step loses customers.",
          "Stock that updates, so you do not sell what you no longer have.",
          "An admin page where your staff see new orders, mark them as paid and sent, and change products and prices themselves.",
          "Order messages to the customer by SMS or email, so they know it worked.",
          "Pages that load quickly on a phone and on mobile data, because that is how nearly all your customers will visit.",
        ],
      },
      {
        h: "Taking payment",
        p: [
          "You can begin with payment on delivery or by transfer, confirmed by your staff. When orders grow, a licensed payment gateway lets customers pay by mobile money or bank inside the website, and the order is marked as paid automatically.",
          "We describe the options and what each needs from you in our guide on accepting online payments in Ethiopia.",
        ],
      },
      {
        h: "Delivery",
        list: [
          "Decide where you deliver. Starting with one city, or a few areas of it, is better than promising the whole country and failing.",
          "Show the delivery fee before the customer pays, not after.",
          "Addresses are often described rather than numbered. Collect a phone number and a landmark, and call before the driver leaves.",
          "Choose between your own driver and a delivery company according to how many orders you have each day.",
          "Give an honest delivery time and keep to it. One late delivery costs more than one lost sale.",
        ],
      },
      {
        h: "Earning the trust of a first-time buyer",
        list: [
          "Show a real phone number, a physical address if you have one, and who is behind the business.",
          "Publish your return and refund policy in simple words.",
          "Use your own photos of the real products.",
          "Offer payment on delivery at the beginning. It removes the buyer's biggest fear.",
          "Answer calls and messages quickly. Online buyers still want to know that a person is there.",
        ],
      },
      {
        h: "Before you launch",
        list: [
          "Make sure your trade licence covers what you plan to sell and how you plan to sell it. Ask the licensing office or your accountant if you are unsure.",
          "Place ten test orders yourself, on a phone, from start to finish.",
          "Agree who in your team checks for orders, and how often.",
          "Start with your best-selling products, not the whole catalogue.",
        ],
      },
      {
        h: "Start small and grow",
        p: [
          "The first version of an online shop does not need every feature. A clear catalogue, a simple order form and payment on delivery are enough to learn what your customers actually buy. Add online payment, accounts and promotions once the orders justify them.",
          "ShebaByte builds online shops and ordering systems for businesses in Ethiopia, for a fixed price agreed before we start.",
        ],
      },
    ],
  },
  {
    slug: "hotel-management-system-ethiopia",
    title: "Hotel Management Systems in Ethiopia: What to Look For",
    description: "What a hotel, guest house or lodge in Ethiopia should expect from a management system: reservations, front desk, housekeeping, billing and online bookings.",
    date: "2026-12-21",
    service: "business-management-systems",
    next: ["Business management systems in Ethiopia", "/services/business-management-systems"],
    intro:
      "A hotel sells something that cannot be stored: a room that is empty tonight is income lost for good. Running reservations from a paper book or a spreadsheet leads to the two mistakes hotels fear most, the room booked twice and the room left empty because nobody knew it was free. A hotel management system exists to prevent both. This guide explains what to expect from one and how to choose.",
    sections: [
      {
        h: "What a hotel system does",
        list: [
          "Reservations. A calendar of every room, showing what is booked, by whom and until when.",
          "Front desk. Check-in and check-out in a minute, with the guest's details recorded once.",
          "Housekeeping. Which rooms are clean, which are being cleaned and which need repair.",
          "Guest bills. Room, restaurant, laundry and other charges collected on one bill.",
          "Payments. Cash, mobile money, card and transfer recorded separately, with deposits and balances clear.",
          "Reports. Occupancy, income by day and by room type, and what is still owed.",
        ],
      },
      {
        h: "Bookings from your own website",
        p: [
          "Many guests, especially visitors from abroad and from other cities, look for a hotel online before they travel. If your own website shows real availability and takes a booking, the guest books with you directly. Without it, they call and wait for an answer, or book through a travel site that keeps a commission, or choose another hotel.",
          "Ask whether the system can show availability on your website, and whether a booking made there appears on the front desk calendar at once.",
        ],
      },
      {
        h: "Travel sites and double bookings",
        p: [
          "If you also sell rooms through international booking sites, the same room is on sale in several places. Unless they are kept in step, two guests will arrive for one room. Some systems update these sites automatically through a tool called a channel manager. If you rely on travel sites, ask clearly whether this is included, which sites it covers and what it costs.",
        ],
      },
      {
        h: "Restaurant, bar and other services",
        p: [
          "In many hotels the restaurant and bar earn as much as the rooms. A guest should be able to sign a meal to the room and find it on the bill at check-out. Check whether the hotel system includes a point of sale for the restaurant, or connects to the one you have.",
        ],
      },
      {
        h: "What to check for Ethiopia",
        list: [
          "Guest registration. Hotels are expected to keep records of guests and their identification. The system should make this quick and easy to produce when asked.",
          "Prices in birr and in foreign currency, if you quote both.",
          "Receipts and tax. Ask exactly how the system works alongside the receipts the tax authority requires, and confirm with your accountant.",
          "Power and internet. Ask what the front desk can still do when either is off.",
          "Local support, including evenings and weekends, because that is when hotels are busiest.",
        ],
      },
      {
        h: "How to choose",
        list: [
          "Try it with your own rooms and prices, not a sample hotel.",
          "Let the receptionists use it during a busy check-in. If it is slow, they will go back to the book.",
          "Check who can change a price or delete a booking, and that every change is recorded with a name.",
          "Make sure your guest and booking data is backed up and that you can take it with you.",
          "Ask about the cost for each year, not only the first.",
        ],
      },
      {
        h: "Ready-made or built for you",
        p: [
          "A standard hotel with rooms and a restaurant is often well served by a ready-made system. A lodge with tours and transfers, a guest house with long-stay tenants, or a group with several properties may fit a system built around the way it works.",
          "ShebaByte builds booking and management systems for hotels and guest houses in Ethiopia, along with the website that brings in direct bookings.",
        ],
      },
    ],
  },
  {
    slug: "clinic-management-software-ethiopia",
    title: "Clinic Management Software in Ethiopia: What to Look For",
    description: "What a clinic in Ethiopia should expect from management software: patient records, appointments, billing, laboratory and pharmacy, and keeping patient data safe.",
    date: "2026-12-21",
    service: "business-management-systems",
    next: ["Business management systems in Ethiopia", "/services/business-management-systems"],
    intro:
      "In a busy clinic the paper card is the weak point. It is searched for while the patient waits, it is sometimes not found, and the history inside it is only as good as the handwriting. Clinic management software replaces the card room with records that open in seconds, and connects the reception, the doctor, the laboratory and the cashier so the patient is not sent back and forth with slips of paper.",
    sections: [
      {
        h: "What clinic software does",
        list: [
          "Patient registration. Each patient is registered once and found again by name, phone number or card number.",
          "Appointments and the queue. Who is booked, who has arrived and who is next for each doctor.",
          "Visit records. Complaints, findings, diagnosis and treatment, written by the doctor and kept with the patient's history.",
          "Laboratory and imaging. Requests go to the laboratory on screen, and results come back into the patient's record.",
          "Prescriptions and pharmacy. The prescription reaches the pharmacy without being rewritten, and the stock goes down when it is dispensed.",
          "Billing. Consultation, tests and medicines collected on one bill, with cash, mobile money and credit customers recorded separately.",
          "Reports. Patients seen, income by service, and the figures you need for your own planning and for reporting.",
        ],
      },
      {
        h: "Patient data must be protected",
        p: [
          "Medical records are the most private information a business can hold. Whatever system you choose, the protection of that information matters more than any feature.",
        ],
        list: [
          "Every member of staff has their own account. Shared passwords make it impossible to know who saw or changed a record.",
          "People see only what their job needs. A cashier needs the bill, not the diagnosis.",
          "The system records who opened and who changed each record.",
          "Backups are made automatically and kept somewhere safe, and someone has tested that they can be restored.",
          "You know where the data is stored and who else can reach it. Ask your supplier directly.",
        ],
      },
      {
        h: "Fitting the way a clinic really works",
        list: [
          "Speed at the reception desk. Registering a returning patient should take seconds.",
          "Little typing for doctors. Lists to choose from and templates for common visits, or the doctors will not use it.",
          "Organisations that pay for their staff. Credit customers and insurers need their own price lists and monthly statements.",
          "Ethiopian calendar dates where your staff and patients expect them.",
          "Printing. Prescriptions, laboratory results, receipts and medical certificates in your clinic's own format.",
        ],
      },
      {
        h: "Power, internet and hardware",
        list: [
          "A system in the browser runs on the computers, tablets and phones you already have.",
          "Ask what still works when the internet is down. A clinic cannot stop seeing patients.",
          "Laptops and tablets carry on through a power cut. Desktop computers need a backup supply.",
          "If the system is installed on a computer in the clinic, ask who looks after that computer and its backups.",
        ],
      },
      {
        h: "Moving from paper cards",
        p: [
          "You do not have to type in every old card. Most clinics start by registering each patient in the system as they next visit, and keep the paper card room for reference until it is no longer needed. Begin with registration and billing, add the doctors' records once the reception is comfortable, then the laboratory and pharmacy.",
        ],
      },
      {
        h: "How to choose",
        list: [
          "Ask to see it used with realistic patients, from registration to payment.",
          "Let a doctor, a receptionist and a laboratory technician each try their own part.",
          "Check the rules that apply to medical records and reporting for a facility of your type, and confirm that the system helps you meet them.",
          "Ask who trains new staff a year from now.",
          "Make sure the patient data is yours, and that you can take it with you if you change supplier.",
        ],
      },
      {
        h: "Ready-made or built for you",
        p: [
          "A general clinic can often use a ready-made system. A speciality clinic, a diagnostic centre or a group with several branches usually has its own way of working, and may be better served by software built around it.",
          "ShebaByte builds management systems for clinics, pharmacies and other businesses in Ethiopia, for a fixed price agreed before we start.",
        ],
      },
    ],
  },
  {
    slug: "choose-web-design-company-ethiopia",
    title: "How to Choose a Web Design Company in Ethiopia",
    description: "How to compare web design companies in Ethiopia: what to test on their past websites, the questions to ask before you pay, and what you should own at the end.",
    date: "2026-12-22",
    service: "website-development",
    next: ["Website design and development in Ethiopia", "/services/website-development"],
    intro:
      "Search for a web design company in Ethiopia and you will find dozens, all with a nice-looking homepage of their own. That tells you very little. What matters is the websites they have built for other businesses, and you can judge those yourself in ten minutes with nothing but your phone. This guide shows you what to test, what to ask, and what to get in writing.",
    sections: [
      {
        h: "Test their past work on your own phone",
        p: [
          "Ask for three websites they built for real businesses, then open each one on your phone using mobile data, not office Wi-Fi. This is how most of your customers will see your site, so it is the fairest test there is.",
        ],
        list: [
          "Speed. Count the seconds until you can read the page. If you are still waiting after five, customers will have left.",
          "Fit. The text should be readable without zooming, and nothing should run off the side of the screen.",
          "Contact. Try to call or message the business from the site. It should take one tap.",
          "Still alive. Check that the sites are online and up to date. A portfolio full of dead links says something about support after launch.",
          "Different from each other. If all three look the same with the logo changed, you are buying a template, which is fine only if the price reflects it.",
        ],
      },
      {
        h: "Search for their clients on Google",
        p: [
          "A website that nobody can find does little for a business. Type the name of one of their clients into Google, then type what that client sells and the city. If the client's own name does not bring up the site, the basics were skipped.",
          "Nobody can honestly promise you first place on Google, and you should be careful of anyone who does. What a good company can promise is that the site is built so Google can read it properly: clear page titles, fast loading, and a page for each service you offer.",
        ],
      },
      {
        h: "Questions to ask before you agree a price",
        list: [
          "Is the design made for my business, or is it a template? Either can be right, but you should know which you are paying for.",
          "Who writes the text and supplies the photos? This is the part that most often delays a website.",
          "Will the site be in English, Amharic or both? Ask to see an Amharic page they have built, and check that the letters display correctly on your phone.",
          "Can my own staff change text, prices and photos after launch, and will you train them?",
          "What will I pay every year after the first, for the domain name, hosting and maintenance?",
          "How long will it take, and what do you need from me to keep to that date?",
          "Who do I call when something breaks, and how quickly do you answer?",
        ],
      },
      {
        h: "What you should own at the end",
        p: [
          "This is the point that causes the most trouble later, so settle it before you pay anything. When the work is finished, these should be in your company's name, with the passwords in your hands:",
        ],
        list: [
          "The domain name. If it is registered under the designer's account, you cannot move your website without their permission.",
          "The hosting account, or at least full access to it.",
          "The website files and the design, so another developer could continue the work.",
          "Your business email accounts and any Google listings set up for you.",
        ],
      },
      {
        h: "Comparing two quotes",
        p: [
          "Two prices for \"a website\" are rarely prices for the same thing. Before you compare the totals, put the quotes side by side and check that each one covers the same number of pages, the same languages, the same features, and the same yearly costs. A lower price that leaves out hosting, content or Amharic is not the cheaper offer.",
          "Then look at how each company behaved while quoting. The one that asked about your customers and your business before naming a price has already started doing the job properly.",
        ],
      },
      {
        h: "A simple way to decide",
        p: [
          "Pick the company whose past websites passed the phone test, who answered your questions in plain words, and who put the scope, the price and the ownership in writing. Looks matter, but a fast, clear website that customers can find and use will bring you more business than a beautiful one that loads slowly.",
          "At ShebaByte the first conversation is free, the price is fixed and written down before we start, and the domain, the accounts and the website all belong to you.",
        ],
      },
    ],
  },
  /* ---------- Amharic guides ---------- */
  {
    slug: "am-website-cost-ethiopia",
    lang: "am",
    twin: "website-cost-ethiopia",
    ogTitle: "How Much Does a Website Cost in Ethiopia? (Amharic)",
    title: "በኢትዮጵያ ድረ-ገጽ ማሠራት ምን ያህል ያስከፍላል?",
    description: "በኢትዮጵያ የድረ-ገጽ ዋጋን የሚወስኑ ነገሮች፣ በየዓመቱ የሚከፈሉ ወጪዎች እና ከመክፈልዎ በፊት ዋጋዎችን እንዴት ማወዳደር እንደሚችሉ።",
    date: "2026-12-20",
    next: ["ድረ-ገጽ ዲዛይን እና ልማት (በእንግሊዝኛ)", "/services/website-development"],
    intro:
      "እያንዳንዱ የንግድ ባለቤት መጀመሪያ የሚጠይቀው ጥያቄ ይህ ነው። ትክክለኛው መልስ ድረ-ገጹ እንዲሠራ በሚፈልጉት ነገር ላይ ይወሰናል። ለ“ድረ-ገጽ” የሚሰጡ ሁለት ዋጋዎች በጣም ሊለያዩ ይችላሉ፤ ምክንያቱም የሚሠራው ሥራ የተለያየ ነው። ይህ መመሪያ የሚከፍሉት ለምን እንደሆነ ያብራራል።",
    sections: [
      {
        h: "ዋጋውን የሚወስኑ ነገሮች",
        list: [
          "የገጾች ብዛት። አምስት ገጽ ያለው የድርጅት ድረ-ገጽ ትንሽ ሥራ ነው፤ ብዙ የአገልግሎት ወይም የምርት ገጾች ያሉት ደግሞ ትልቅ ሥራ ነው።",
          "ዲዛይን። ለድርጅትዎ ብቻ የሚሠራ ዲዛይን ዝግጁ ቴምፕሌት ከመጠቀም የበለጠ ጊዜ ይወስዳል።",
          "ተጨማሪ አገልግሎቶች። የመገናኛ ቅጽ ቀላል ነው። በኦንላይን ማዘዝ፣ ቀጠሮ መያዝ ወይም ክፍያ መቀበል ግን ተጨማሪ ሥራ ይጠይቃል።",
          "ቋንቋ። ድረ-ገጹ በአማርኛም በእንግሊዝኛም ከሆነ እያንዳንዱ ገጽ ሁለት ጊዜ ይዘጋጃል።",
          "ይዘት። ጽሑፍና ፎቶ እርስዎ ካቀረቡ ዋጋው ይቀንሳል።",
        ],
      },
      {
        h: "በየዓመቱ የሚከፈሉ ወጪዎች",
        p: ["ድረ-ገጹን ማሠራት የአንድ ጊዜ ወጪ ነው። ድረ-ገጹ በኢንተርኔት ላይ እንዲቆይ ግን በየዓመቱ የሚከፈሉ ወጪዎች አሉ። ከመስማማትዎ በፊት ከመጀመሪያው ዓመት በኋላ ምን እንደሚከፍሉ ይጠይቁ።"],
        list: [
          "ዶሜይን ስም፦ የድረ-ገጽዎ አድራሻ (ለምሳሌ yourcompany.com)። በየዓመቱ ይታደሳል።",
          "ሆስቲንግ፦ ድረ-ገጽዎን በኢንተርኔት ላይ የሚያስቀምጠው አገልግሎት።",
          "ጥገና፦ የደህንነት ማሻሻያዎች፣ መጠባበቂያ ቅጂ እና ትናንሽ ለውጦች።",
        ],
      },
      {
        h: "ርካሹ ዋጋ ለምን ውድ ሊሆን ይችላል",
        p: [
          "በጣም ዝቅተኛ ዋጋ ብዙ ጊዜ ዝግጁ ቴምፕሌት ላይ ሎጎዎን ማስቀመጥ ማለት ነው። ችግሩ በኋላ ይታያል፦ ድረ-ገጹ በስልክ ላይ ቀስ ብሎ ይከፈታል፣ በጉግል ላይ አይገኝም፣ ወይም የሠራው ሰው ስልክ አያነሳም።",
          "አብዛኞቹ ደንበኞችዎ ድረ-ገጽዎን የሚከፍቱት በስልክ እና በሞባይል ዳታ ነው። ስለዚህ በተራ ስልክ ላይ በፍጥነት መከፈቱን ያረጋግጡ።",
        ],
      },
      {
        h: "ዋጋዎችን ሲያወዳድሩ የሚጠይቋቸው ጥያቄዎች",
        list: [
          "ዋጋው ቋሚ ነው ወይስ በሥራው መሃል ሊጨምር ይችላል?",
          "በዋጋው ውስጥ የትኞቹ ገጾች እና አገልግሎቶች ተካተዋል?",
          "ሥራው ሲያልቅ ድረ-ገጹ፣ ዲዛይኑ እና ዶሜይን ስሙ የማን ነው? መልሱ “የእርስዎ” መሆን አለበት።",
          "ከዚህ በፊት የሠሯቸውን ድረ-ገጾች በስልኬ ማየት እችላለሁ?",
          "ችግር ሲፈጠር ማንን ነው የምደውለው?",
        ],
      },
      {
        h: "ShebaByte ዋጋ የሚያወጣው እንዴት ነው",
        p: ["በመጀመሪያ ስለ ንግድዎ በነፃ እንወያያለን። ከዚያ የሚሠራውን ሥራ በጽሑፍ እና አንድ ቋሚ ዋጋ በብር እንልክልዎታለን፤ በየዓመቱ የሚከፈሉትንም ለይተን እናሳያለን። ሥራው ሲያልቅ ድረ-ገጹ፣ ዲዛይኑ እና ዶሜይኑ የእርስዎ ናቸው።"],
      },
    ],
  },
  {
    slug: "am-why-business-needs-website",
    lang: "am",
    ogTitle: "Why Does Your Business Need a Website? (Amharic)",
    title: "ለንግድዎ ድረ-ገጽ ለምን ያስፈልጋል?",
    description: "የፌስቡክ ወይም የቴሌግራም ገጽ ብቻ ለምን በቂ አይደለም? ድረ-ገጽ ለኢትዮጵያ ንግዶች የሚሰጠው ጥቅም እና ከየት እንደሚጀመር።",
    date: "2026-12-20",
    next: ["ድረ-ገጽ ዲዛይን እና ልማት (በእንግሊዝኛ)", "/services/website-development"],
    intro:
      "ብዙ የንግድ ባለቤቶች “የፌስቡክ ወይም የቴሌግራም ገጽ አለኝ፤ ድረ-ገጽ ለምን ያስፈልገኛል?” ብለው ይጠይቃሉ። ማኅበራዊ ሚዲያ ጠቃሚ ነው፤ ነገር ግን ድረ-ገጽ የሚሰጠውን ሁሉ አይሰጥም። ልዩነቱን እዚህ በአጭሩ እናብራራለን።",
    sections: [
      { h: "ደንበኞች በጉግል ይፈልጉዎታል", p: ["ሰዎች አገልግሎት ወይም ዕቃ ሲፈልጉ መጀመሪያ በስልካቸው በጉግል ይፈልጋሉ። ድረ-ገጽ ከሌለዎት በውጤቱ ውስጥ የሚታዩት ተወዳዳሪዎችዎ ናቸው።"] },
      { h: "እምነት ይፈጥራል", p: ["የራሱ ድረ-ገጽ እና አድራሻ ያለው ድርጅት ቋሚ እና ታማኝ መሆኑን ያሳያል። አዲስ ደንበኛ ከመደወሉ በፊት ማን እንደሆኑ፣ ምን እንደሚሠሩ እና የት እንደሚገኙ ማየት ይፈልጋል።"] },
      { h: "ገጹ የእርስዎ ነው", p: ["የማኅበራዊ ሚዲያ ገጽ የእርስዎ ንብረት አይደለም፤ ሕጎቹ ሊቀየሩ ወይም ገጹ ሊዘጋ ይችላል። ድረ-ገጽዎ እና ዶሜይን ስምዎ ግን የእርስዎ ናቸው።"] },
      { h: "ቀንም ሌሊትም ይሠራል", p: ["ሱቅዎ ሲዘጋም ድረ-ገጽዎ ክፍት ነው። ደንበኞች አገልግሎትዎን፣ የሥራ ሰዓትዎን እና አድራሻዎን በማንኛውም ሰዓት ማየት፣ በስልክ ወይም በዋትስአፕ ሊያገኙዎትም ይችላሉ።"] },
      {
        h: "ጥሩ ድረ-ገጽ ምን ይመስላል?",
        list: [
          "በተራ ስልክ እና በሞባይል ዳታ በፍጥነት ይከፈታል።",
          "ምን እንደሚሠሩ እና የት እንደሚገኙ በግልጽ ይናገራል።",
          "ስልክ ቁጥር እና የዋትስአፕ ሊንክ በቀላሉ ይገኛሉ።",
          "በጉግል ላይ እንዲገኝ ተደርጎ ተዘጋጅቷል።",
          "በአማርኛ፣ በእንግሊዝኛ ወይም በሁለቱም ተጽፏል።",
        ],
      },
      {
        h: "ከየት ልጀምር?",
        p: [
          "ትልቅ ድረ-ገጽ አያስፈልግዎትም። ስለ ድርጅትዎ፣ ስለ አገልግሎቶችዎ እና ስለ አድራሻዎ የሚናገሩ ጥቂት ገጾች ለመጀመር በቂ ናቸው። ንግድዎ ሲያድግ ድረ-ገጹም አብሮ ያድጋል።",
          "ShebaByte በኢትዮጵያ ላሉ ድርጅቶች ድረ-ገጽ ይሠራል። የመጀመሪያው ውይይት ነፃ ነው።",
        ],
      },
    ],
  },
  {
    slug: "am-choose-software-company-ethiopia",
    lang: "am",
    twin: "choose-software-company-ethiopia",
    ogTitle: "How to Choose a Software Company in Ethiopia (Amharic)",
    title: "በኢትዮጵያ የሶፍትዌር ድርጅት እንዴት መምረጥ ይቻላል?",
    description: "የሶፍትዌር ድርጅት ከመቅጠርዎ በፊት ማረጋገጥ ያለብዎት ነገሮች፦ የቀድሞ ሥራ፣ ባለቤትነት፣ ዋጋ፣ ድጋፍ እና የማስጠንቀቂያ ምልክቶች።",
    date: "2026-12-21",
    next: ["ለድርጅትዎ የሚሠራ ሶፍትዌር (በእንግሊዝኛ)", "/services/custom-software-development"],
    intro:
      "የቴክኖሎጂ ባለሙያ ካልሆኑ የሶፍትዌር ድርጅት መምረጥ ከባድ ነው። ሁሉም ድርጅት “ባለሙያ ነን” ይላል፤ ኮዱን አንብበው ማረጋገጥ ደግሞ አይችሉም። ግን ኮዱን ማንበብ አያስፈልግዎትም። ሥራውን በትክክል የሚያስረክቡ ድርጅቶች ኮድ ከመጻፋቸው በፊትም አሠራራቸው የተለየ ነው። ምን ማየት እንዳለብዎት እዚህ እናብራራለን።",
    sections: [
      {
        h: "መጀመሪያ የራስዎን ችግር በግልጽ ይወቁ",
        p: ["ለማንም ከመደወልዎ በፊት በቀላል ቃላት ግማሽ ገጽ ይጻፉ፦ ዛሬ በንግድዎ ውስጥ ምን ችግር አለ? አዲሱን ሲስተም ማን ይጠቀማል? ቢሠራ ምን ይለወጣል? መፍትሔውን ማወቅ አያስፈልግዎትም፤ ጥሩ ድርጅት ከእርስዎ ጋር ሆኖ ያገኘዋል። ችግሩ ግልጽ ከሆነ ግን የተለያዩ ድርጅቶች የሚያቀርቡትን ማወዳደር ይችላሉ።"],
      },
      {
        h: "ማረጋገጥ ያለብዎት ነገሮች",
        list: [
          "ሊከፍቱት የሚችሉት ሥራ። ፎቶ ሳይሆን በራስዎ ስልክ ላይ ሊጠቀሙበት የሚችሉትን የሠሩትን ሥራ ይጠይቁ። በሞባይል ዳታ ምን ያህል በፍጥነት እንደሚከፈት ይመልከቱ።",
          "ስለ ንግድዎ ይጠይቃሉ? በመጀመሪያዎቹ አምስት ደቂቃዎች ዋጋ የሚናገር ድርጅት ሥራውን አልተረዳም። ጥሩዎቹ መጀመሪያ ብዙ ጥያቄ ይጠይቃሉ።",
          "በጽሑፍ የተዘረዘረ ሥራ። ምን እንደሚሠራ በሚገባዎት ቋንቋ የሚዘረዝር ሰነድ ሊደርስዎት ይገባል።",
          "ቋሚ ዋጋ ወይም ግልጽ የአከፋፈል መንገድ። ጠቅላላ ዋጋው እንዴት ሊለወጥ እንደሚችል እና ማን እንደሚወስን ይወቁ።",
          "ባለቤትነት። ሥራው ሲያልቅ ኮዱ፣ ዲዛይኑ፣ ዳታው፣ ዶሜይን ስሙ እና ሁሉም አካውንቶች የእርስዎ መሆን አለባቸው። ይህንን በጽሑፍ ያስፍሩ።",
          "የሚታይ ሂደት። በመጨረሻ ብቻ ሳይሆን በየአንድ ወይም ሁለት ሳምንቱ የሚሠራ ሶፍትዌር ሊያሳዩዎት ይገባል።",
          "ከሥራው በኋላ ያለ ድጋፍ። ለማን እንደሚደውሉ፣ በምን ያህል ፍጥነት እንደሚመልሱ እና ምን ያህል እንደሚያስከፍል ይጠይቁ።",
          "አነጋገራቸው። አሁን ያለ ቴክኒካል ቃላት ማስረዳት ካልቻሉ በኋላ አይሻሻልም።",
        ],
      },
      {
        h: "የማስጠንቀቂያ ምልክቶች",
        list: [
          "ከሌሎቹ ሁሉ በጣም ያነሰ ዋጋ። አንድ ነገር ተትቷል፣ ወይም ሥራው መሃል ላይ ይቆማል።",
          "ምንም ነገር ሳይሠራ ሙሉ ክፍያ መጠየቅ።",
          "የጽሑፍ ስምምነት አለመኖር፣ ወይም ስምምነቱ የሥራው ባለቤት ማን እንደሆነ አለመግለጹ።",
          "“ሁሉም ቀላል ነው፤ በጥቂት ቀናት ያልቃል” የሚል ቃል።",
          "አካውንቶች፣ ሆስቲንግ እና ዶሜይን ስም በሠሪው ስም መመዝገባቸው።",
          "ከመክፈልዎ በፊት የዘገየ ወይም ግልጽ ያልሆነ መልስ። ከከፈሉ በኋላ የበለጠ ይዘገያል።",
        ],
      },
      {
        h: "የግል ባለሙያ ወይስ ድርጅት?",
        p: ["ለትንሽ ድረ-ገጽ ጥሩ የግል ባለሙያ ትክክለኛ ምርጫ ሊሆን ይችላል። አደጋው አንድ ሰው ሥራ ሊበዛበት፣ ሊታመም ወይም ላይገኝ መቻሉ ነው፤ ያኔ ፕሮጀክትዎ አብሮ ይቆማል። ንግድዎ በየቀኑ ለሚጠቀምበት ሲስተም ከአንድ በላይ ሰው አሠራሩን እንደሚያውቅ፣ ኮዱ እና የይለፍ ቃሎቹም በእጅዎ እንዳሉ ያረጋግጡ።"],
      },
      {
        h: "ከኢትዮጵያ ውጭ ያለ ድርጅት ልፈልግ?",
        p: ["የውጭ ድርጅቶች በጣም ጥሩ ሊሆኑ ይችላሉ። ተግባራዊውን ጎን ግን ያስቡ፦ ክፍያው በውጭ ምንዛሪ ነው፣ የሥራ ሰዓታቸው የተለየ ነው፣ እዚህ ንግድ እንዴት እንደሚሠራም አይተው አያውቁም። የአገር ውስጥ ድርጅት ብርን፣ የሞባይል ገንዘብን፣ አማርኛን፣ የኢትዮጵያን ቀን አቆጣጠር እና ከቢሮ ውጭ ኔትወርኩ ምን እንደሚመስል ያውቃል። ለአብዛኞቹ የንግድ ሲስተሞች ይህ ዕውቀት ከምንም በላይ አስፈላጊ ነው።"],
      },
      {
        h: "በትንሹ ይጀምሩ",
        p: [
          "ስለ አንድ ድርጅት እርግጠኛ ካልሆኑ በትልቁ ፕሮጀክትዎ አይጀምሩ። ቋሚ ዋጋ ያለው ትንሽ የመጀመሪያ ሥራ ይስማሙ፦ ድረ-ገጽ ወይም የሲስተሙ አንድ ክፍል። እንዴት እንደሚሠሩ በትንሽ አደጋ ያውቃሉ።",
          "በ ShebaByte የመጀመሪያው ውይይት ነፃ ነው፤ የሚሠራው ሥራ እና ዋጋው ሥራ ከመጀመሩ በፊት በጽሑፍ ይሰፍራል፤ የምንሠራው ሁሉ የእርስዎ ነው።",
        ],
      },
    ],
  },
  {
    slug: "am-mobile-app-cost-ethiopia",
    lang: "am",
    twin: "mobile-app-cost-ethiopia",
    ogTitle: "How Much Does a Mobile App Cost in Ethiopia? (Amharic)",
    title: "በኢትዮጵያ የሞባይል መተግበሪያ ማሠራት ምን ያህል ያስከፍላል?",
    description: "በኢትዮጵያ የሞባይል መተግበሪያ ዋጋን የሚወስኑ ነገሮች፣ ከተለቀቀ በኋላ የሚቀጥሉ ወጪዎች እና የመጀመሪያውን ስሪት በአቅምዎ ልክ የሚያደርጉበት መንገድ።",
    date: "2026-12-21",
    next: ["የሞባይል መተግበሪያ ልማት (በእንግሊዝኛ)", "/services/mobile-app-development"],
    intro:
      "የሞባይል መተግበሪያ ከድረ-ገጽ የበለጠ ያስከፍላል፤ በርካሽ እና በውድ ዋጋ መካከል ያለው ልዩነትም ሰፊ ነው። ምክንያቱም “መተግበሪያ” የስልክ መደወያ ቁልፍ ያለው ቀላል የዕቃ ዝርዝር ሊሆን ይችላል፤ አሽከርካሪዎች፣ ክፍያ እና የቀጥታ ክትትል ያለው ሙሉ የማድረሻ አገልግሎትም ሊሆን ይችላል። ይህ መመሪያ የሚከፍሉት ለምን እንደሆነ እና ወጪውን እንዴት መቀነስ እንደሚችሉ ያብራራል።",
    sections: [
      {
        h: "ዋጋውን የሚወስኑ ነገሮች",
        list: [
          "የገጾች ብዛት እና እያንዳንዱ የሚሠራው ሥራ። መረጃ ብቻ የሚያሳይ ገጽ በፍጥነት ይሠራል። ሰዎች የሚያዝዙበት፣ የሚከፍሉበት ወይም የሚጻጻፉበት ገጽ ግን ጊዜ ይወስዳል።",
          "አንድሮይድ ብቻ ወይስ አንድሮይድ እና አይፎን። በኢትዮጵያ አብዛኛው ስልክ አንድሮይድ ነው። አይፎንን መጨመር ተጨማሪ ሥራ እና ፍተሻ ይጠይቃል።",
          "አካውንት እና መግቢያ። ሰዎች አካውንት ከፍተው የሚገቡ ከሆነ ምዝገባ፣ የተረሳ የይለፍ ቃል ማስተካከያ እና መረጃቸውን በደህና የሚያስቀምጥ ቦታ ያስፈልጋል።",
          "ከመተግበሪያው ጀርባ ያለው ሲስተም። መተግበሪያው ሰዎች የሚያዩት ክፍል ብቻ ነው። ትዕዛዞች፣ ተጠቃሚዎች እና ሪፖርቶች የሚቀመጡበት ሰርቨር እና የአስተዳደር ገጽም መሠራት አለባቸው።",
          "ክፍያ። ከሞባይል ገንዘብ ወይም ከክፍያ አገልግሎት ሰጪ ጋር ማገናኘት የልማት ሥራ፣ ፍተሻ እና ከአቅራቢው ጋር ስምምነት ይጠይቃል።",
          "በደካማ ኔትወርክ መሥራት። ኔትወርክ ሲቋረጥም የሚሠራ መተግበሪያ እዚህ የበለጠ ጠቃሚ ነው፤ ለመሥራት ግን የበለጠ ሥራ ይጠይቃል።",
          "ቋንቋ። አማርኛ እና እንግሊዝኛ ከሆነ እያንዳንዱ ገጽ ለሁለቱም ይጻፋል፣ ይፈተሻል።",
        ],
      },
      {
        h: "ከተለቀቀ በኋላ የሚቀጥሉ ወጪዎች",
        p: ["መተግበሪያውን ማሠራት ትልቁ ወጪ ነው፤ የመጨረሻው ግን አይደለም። ዋጋ ከመስማማትዎ በፊት ስለ እነዚህ ይጠይቁ፦"],
        list: [
          "የአፕ ስቶር አካውንቶች። ጉግል እና አፕል መተግበሪያ ለማውጣት በውጭ ምንዛሪ ክፍያ ይጠይቃሉ። አካውንቱ በሠሪው ሳይሆን በድርጅትዎ ስም መሆን አለበት።",
          "ሆስቲንግ። ተጠቃሚዎችዎን እና ትዕዛዞችዎን የሚያስቀምጠው ሰርቨር መተግበሪያው እስከሠራ ድረስ በየወሩ ይከፈልበታል።",
          "ማሻሻያዎች። ስልኮች እና የአፕ ስቶር ሕጎች በየዓመቱ ይለወጣሉ። ፈጽሞ የማይሻሻል መተግበሪያ ከጊዜ በኋላ መሥራት ያቆማል።",
          "መልእክቶች። መተግበሪያው በኤስኤምኤስ ኮድ የሚልክ ከሆነ እያንዳንዱ መልእክት ትንሽ ክፍያ አለው።",
          "ድጋፍ እና አዳዲስ አገልግሎቶች። ተጠቃሚዎች በጥቂት ሳምንታት ውስጥ ለውጥ ይጠይቃሉ፤ ለዚህ በጀት ይያዙ።",
        ],
      },
      {
        h: "መተግበሪያ በእርግጥ ያስፈልግዎታል?",
        p: ["ብዙ ጊዜ ትክክለኛው መልስ “ገና ነው” የሚል ነው። ሰዎች አልፎ አልፎ ብቻ የሚጠቀሙበት ከሆነ ፈጣን ድረ-ገጽ ተመሳሳይ ሥራ በአነስተኛ ዋጋ ይሠራል፤ በሁሉም ስልክ ይከፈታል፤ ማውረድም አያስፈልገውም። መተግበሪያ ወጪውን የሚመልሰው ተመሳሳይ ሰዎች በሳምንት ብዙ ጊዜ ሲጠቀሙበት፣ ወይም ማሳወቂያ፣ ካሜራ ወይም መገኛ ቦታ ሲያስፈልግ ነው።"],
      },
      {
        h: "የመጀመሪያውን ስሪት በአቅምዎ ልክ ለማድረግ",
        list: [
          "መተግበሪያው በደንብ ሊሠራው የሚገባውን አንድ ነገር ይጻፉ፤ መጀመሪያ እሱን ብቻ ያሠሩ።",
          "አብዛኞቹ ደንበኞችዎ አንድሮይድ የሚጠቀሙ ከሆነ በአንድሮይድ ይጀምሩ፤ ሐሳቡ ሲሳካ አይፎንን ይጨምሩ።",
          "ዕቃ ሲደርስ በሚከፈል ክፍያ ወይም በባንክ ዝውውር ይጀምሩ፤ በመተግበሪያ ውስጥ መክፈልን በሁለተኛው ስሪት ይጨምሩ።",
          "ለሠራተኞችዎ ሁለተኛ መተግበሪያ ከማሠራት ይልቅ በብራውዘር የሚከፈት የአስተዳደር ገጽ ይጠቀሙ።",
          "ለሌላ ነገር ገንዘብ ከማውጣትዎ በፊት የመጀመሪያውን ስሪት ለሃያ እውነተኛ ደንበኞች ይስጡ።",
        ],
      },
      {
        h: "ሠሪውን የሚጠይቋቸው ጥያቄዎች",
        list: [
          "ዋጋው ቋሚ ነው? የትኞቹን ገጾች እና አገልግሎቶች ያካትታል?",
          "ዋጋው ሰርቨሩን እና የአስተዳደር ገጹን ያካትታል?",
          "ኮዱ የማን ነው? የአፕ ስቶር አካውንቶቹስ በማን ስም ናቸው?",
          "ከተለቀቀ በኋላ በየወሩ እና በየዓመቱ ምን እከፍላለሁ?",
          "በሥራው ወቅት የሚሠሩ ስሪቶችን በራሴ ስልክ ላይ መሞከር እችላለሁ?",
          "የስልክ ማሻሻያ አንድ ነገር ሲያበላሽ ማን ያስተካክለዋል?",
        ],
      },
      {
        h: "ShebaByte የመተግበሪያ ዋጋ የሚያወጣው እንዴት ነው",
        p: ["በነፃ ውይይት እንጀምራለን፤ የመጀመሪያው ስሪት በእርግጥ ምን እንደሚያስፈልገው አብረን እንወስናለን። ከዚያ የሚሠራውን ሥራ በጽሑፍ እና አንድ ቋሚ ዋጋ በብር እንልክልዎታለን፤ ቀጣይ ወጪዎችንም ለይተን እናሳያለን። በሥራው ወቅት የሚሠሩ ስሪቶችን በራስዎ ስልክ ይሞክራሉ፤ በመጨረሻም ኮዱ እና አካውንቶቹ የእርስዎ ናቸው።"],
      },
    ],
  },
];
