/* ---------- Cities ----------
   Each entry becomes a page at /locations/<slug> for people who search "software company in <city>".
   Every page must say something true and particular about working with businesses in that city.
   Do not copy one city's text to another: search engines treat near-identical city pages as spam. */

export type Location = {
  slug: string;
  name: string;        // city name, for links and headings
  title: string;       // page <title> and H1
  description: string; // meta description, under ~160 characters
  intro: string[];
  sectors: { title: string; text: string }[];
  /** How we actually work with a business in this city. */
  how: string[];
  faqs: { q: string; a: string }[];
  /** Slugs of the guides most useful to businesses here. */
  guides: string[];
};

export const locations: Location[] = [
  {
    slug: "addis-ababa",
    name: "Addis Ababa",
    title: "Software & Website Development Company in Addis Ababa",
    description: "ShebaByte builds websites, custom software, business systems and mobile apps for businesses in Addis Ababa. Fixed price in birr and a free first chat.",
    intro: [
      "Addis Ababa is where most Ethiopian business is done, and where it is hardest to stand out. Whether you run a shop in Merkato, a clinic in Bole or an office in Kazanchis, your customers now check their phone before they decide who to call. ShebaByte builds the websites and software that help businesses in Addis Ababa get found, look professional and keep their daily work under control.",
      "We are based in Gelan, in the Addis Ababa area, so we can meet you face to face, see how your team works today and train your staff in person.",
    ],
    sectors: [
      { title: "Shops, importers and wholesalers", text: "Sales, stock and customer accounts in one system, and a website where buyers can see what you supply." },
      { title: "Hotels, restaurants and cafés", text: "Websites that take bookings and enquiries, and ordering systems that connect the floor to the kitchen." },
      { title: "Clinics, pharmacies and laboratories", text: "Patient and appointment records, stock with expiry dates, and a website that tells people where you are and when you are open." },
      { title: "Schools, colleges and training centres", text: "Student records, fees and report cards in one place, and a website parents can trust." },
      { title: "Real estate, construction and consulting firms", text: "Company websites that present your projects well, and internal tools for clients, documents and payments." },
      { title: "NGOs and associations", text: "Clear, bilingual websites and member or project databases." },
    ],
    how: [
      "We start with a free conversation, at your office or ours, by phone or on WhatsApp. We want to see how the work is done today before suggesting anything.",
      "You then receive a written scope, a timeline and one fixed price in birr. Nothing is built until you agree to it.",
      "While we build, you see working progress regularly. When it is ready we train your staff on site and stay available afterwards by phone and WhatsApp.",
    ],
    faqs: [
      { q: "Can we meet in person in Addis Ababa?", a: "Yes. We are based in Gelan, in the Addis Ababa area, and we are glad to meet at your office so we can see how your business works." },
      { q: "Which parts of Addis Ababa do you work in?", a: "All of them. We work with businesses across the city and the surrounding towns, and with the rest of the country by phone, WhatsApp and video call." },
      { q: "How much does a website cost in Addis Ababa?", a: "It depends on the number of pages and what the site has to do. After a free first chat we send one fixed price in birr, with the yearly costs listed separately." },
      { q: "Do you only work with large companies?", a: "No. We work with small and medium-sized businesses as well as larger ones. We help you start with what you need now and add more when the business grows." },
    ],
    guides: ["website-cost-ethiopia", "choose-software-company-ethiopia", "get-business-found-on-google-ethiopia"],
  },
  {
    slug: "adama",
    name: "Adama",
    title: "Software & Website Development for Businesses in Adama",
    description: "Websites, business systems and custom software for hotels, wholesalers, transport companies and shops in Adama. Fixed price in birr. Free first chat.",
    intro: [
      "Adama is one of Ethiopia's busiest trading and meeting cities, on the main road and railway between Addis Ababa and Djibouti. Its hotels host meetings and conferences, its wholesalers supply towns across the region, and goods move through it every day. Businesses that move that quickly lose money when their records are on paper.",
      "ShebaByte builds websites and software for businesses in Adama: a website that brings conference and hotel bookings to you directly, or a system that tells a wholesaler what is in the store and who owes what.",
    ],
    sectors: [
      { title: "Hotels and conference venues", text: "A website that shows your halls and rooms and takes booking enquiries, so organisers in Addis Ababa can choose you without a visit." },
      { title: "Wholesalers and distributors", text: "Stock, sales on credit and customer balances in one system, visible from your phone." },
      { title: "Transport and logistics companies", text: "Records of vehicles, trips, drivers and payments, and a professional website for the companies that hire you." },
      { title: "Shops and supermarkets", text: "Point of sale and stock that update together, with a report at closing time." },
      { title: "Clinics and pharmacies", text: "Appointments, patient records and medicine stock with expiry dates." },
      { title: "Schools and colleges", text: "Fees, marks and student records without the paper registers." },
    ],
    how: [
      "The first conversation is free and can be by phone or WhatsApp. Adama is close to us, so we meet in person where we can.",
      "You receive a written scope and one fixed price in birr before any work begins.",
      "The systems we build run in the browser on phones and computers you already own, so there is nothing to install on site. Training and support continue by phone, WhatsApp and video call.",
    ],
    faqs: [
      { q: "Do you have an office in Adama?", a: "No. We are based in Gelan, in the Addis Ababa area, which is a short journey from Adama. We meet in person where we can and work by phone, WhatsApp and video call the rest of the time." },
      { q: "Can a hotel in Adama take bookings through its own website?", a: "Yes. We can build a website where guests and conference organisers see your rooms and halls and send a booking request straight to your phone or email." },
      { q: "Will the system work if our internet is slow?", a: "We build light systems that use little data and work on ordinary phones. We will also agree with you what to do when the connection drops." },
      { q: "How is the price decided?", a: "By the work involved. After a free chat we write down what will be built and give you one fixed price in birr." },
    ],
    guides: ["pos-inventory-system-shops-ethiopia", "website-cost-ethiopia", "custom-software-or-ready-made"],
  },
  {
    slug: "hawassa",
    name: "Hawassa",
    title: "Software & Website Development for Businesses in Hawassa",
    description: "Websites, booking and business systems for hotels, resorts, restaurants, shops and schools in Hawassa. Fixed price in birr. Free first conversation.",
    intro: [
      "Hawassa, the capital of the Sidama Region, lives on its lake, its visitors and its students. Travellers choose a hotel or a place to eat from their phone before they arrive, and the businesses they find first are the ones with a clear, fast website. ShebaByte builds those websites, and the systems behind the counter, for businesses in Hawassa.",
      "We work with Hawassa businesses mostly by phone, WhatsApp and video call, and in person where we can. Because what we build runs in the browser, it can be set up and supported without anyone travelling.",
    ],
    sectors: [
      { title: "Hotels, resorts and lodges", text: "A website with your rooms, photos and location that takes booking requests directly, in English and Amharic." },
      { title: "Restaurants and cafés", text: "Menus online, and ordering systems that connect waiters, kitchen and cashier." },
      { title: "Tour operators and car rental", text: "Websites that visitors planning a trip can find and trust, with enquiry forms that reach your phone." },
      { title: "Shops and suppliers", text: "Sales and stock recorded as they happen, with daily reports for the owner." },
      { title: "Clinics and pharmacies", text: "Appointments, records and stock with expiry tracking." },
      { title: "Schools and colleges", text: "Student records, fees and report cards in one system." },
    ],
    how: [
      "We start with a free conversation by phone, WhatsApp or video call, and ask you to show us how the work is done today.",
      "You receive a written scope and one fixed price in birr. Nothing is built until you agree.",
      "We show you working progress as we build, train your staff by video call or in person where we can, and remain available by phone and WhatsApp after launch.",
    ],
    faqs: [
      { q: "Are you based in Hawassa?", a: "No. We are based in Gelan, in the Addis Ababa area, and we work with businesses in Hawassa by phone, WhatsApp and video call, and in person where we can." },
      { q: "Can visitors book our hotel through the website?", a: "Yes. We can build a website where guests see rooms and send a booking request that reaches you at once. Online payment can be added when you are ready." },
      { q: "Can the website be in more than one language?", a: "Yes. We build websites in English and Amharic, and can add other languages your guests or customers read." },
      { q: "Do we need to buy computers?", a: "No. The systems we build work in the browser on the phones, tablets and computers you already have." },
    ],
    guides: ["get-business-found-on-google-ethiopia", "restaurant-pos-system-ethiopia", "accept-online-payments-ethiopia"],
  },
  {
    slug: "bahir-dar",
    name: "Bahir Dar",
    title: "Software & Website Development for Businesses in Bahir Dar",
    description: "Websites and business systems for hotels, tour operators, shops, clinics and schools in Bahir Dar. One fixed price in birr and a free first conversation.",
    intro: [
      "Bahir Dar, the capital of the Amhara Region, sits on Lake Tana, close to the island monasteries and the Blue Nile Falls. Visitors from across Ethiopia and abroad plan their trip online, and a hotel or guide without a good website is invisible to them. The city is also a centre of trade and education, with businesses that have outgrown their paper records.",
      "ShebaByte builds websites and management systems for businesses in Bahir Dar. We work by phone, WhatsApp and video call, and in person where we can.",
    ],
    sectors: [
      { title: "Hotels and lodges", text: "A fast website with rooms, photos and a map that sends booking requests to you directly." },
      { title: "Tour operators, guides and boat services", text: "Websites that foreign and local visitors can find when they plan a trip to the lake and the falls." },
      { title: "Shops, wholesalers and suppliers", text: "Stock, sales and customer balances in one system." },
      { title: "Clinics, pharmacies and laboratories", text: "Patient records, appointments and medicine stock." },
      { title: "Schools, colleges and training centres", text: "Registration, fees, marks and report cards, with the Ethiopian calendar." },
      { title: "Associations and cooperatives", text: "Member records, contributions and reports that every officer can see." },
    ],
    how: [
      "The first conversation is free: a phone or video call in which you tell us how your business runs and what is going wrong.",
      "We send a written scope, a timeline and one fixed price in birr.",
      "You see the work as it progresses. Everything runs in the browser, so set-up, training and support can all be done at a distance, on the devices you already own.",
    ],
    faqs: [
      { q: "Can you work with a business in Bahir Dar from a distance?", a: "Yes. Most of our work is done by phone, WhatsApp and video call, and the systems we build need nothing installed on site. We meet in person where we can." },
      { q: "Can tourists find our hotel or tour company on Google?", a: "A clear, fast website and a complete Google Business Profile are the two things that matter most. We build the website for search from the first day and show you how to set up the profile." },
      { q: "Do your systems support Amharic and the Ethiopian calendar?", a: "Yes. We build in English, Amharic or both, and show dates the way your business uses them." },
      { q: "What will it cost?", a: "It depends on what you need. After a free chat you get one fixed price in birr, in writing, before any work starts." },
    ],
    guides: ["get-business-found-on-google-ethiopia", "school-management-system-ethiopia", "website-cost-ethiopia"],
  },
  {
    slug: "dire-dawa",
    name: "Dire Dawa",
    title: "Software & Website Development for Businesses in Dire Dawa",
    description: "Business systems and websites for importers, wholesalers, logistics companies, factories and shops in Dire Dawa. Fixed price in birr. Free first chat.",
    intro: [
      "Dire Dawa has been a trading city since the railway to Djibouti first reached it, and it remains the commercial centre of eastern Ethiopia. Importers, wholesalers, transport companies and factories here handle large volumes on thin margins, where one lost delivery note or an unpaid credit sale matters.",
      "ShebaByte builds the systems that keep that work in order, and the websites that present a Dire Dawa business to buyers elsewhere in the country. We work by phone, WhatsApp and video call, and in person where we can.",
    ],
    sectors: [
      { title: "Importers, exporters and wholesalers", text: "Stock by warehouse, sales on credit, customer balances and supplier payments in one place." },
      { title: "Transport and logistics companies", text: "Trips, vehicles, drivers, costs and invoices recorded once and reported clearly." },
      { title: "Factories and workshops", text: "Orders, materials, production and deliveries followed from start to finish." },
      { title: "Shops and supermarkets", text: "Point of sale and stock on the phone or computer you already own." },
      { title: "Hotels and restaurants", text: "Websites that take bookings, and ordering systems for the floor and kitchen." },
      { title: "Clinics and pharmacies", text: "Records, appointments and stock with expiry dates." },
    ],
    how: [
      "We begin with a free phone or video call to understand how goods, money and paperwork move through your business.",
      "You receive a written scope and one fixed price in birr before we start.",
      "The system runs in the browser, so your team in Dire Dawa, a branch elsewhere and an owner who is travelling all see the same figures. We train your staff and support you by phone and WhatsApp.",
    ],
    faqs: [
      { q: "Do you work with businesses in Dire Dawa?", a: "Yes. We are based in Gelan, in the Addis Ababa area, and work with businesses in Dire Dawa by phone, WhatsApp and video call, and in person where we can." },
      { q: "Can one system cover several warehouses or branches?", a: "Yes. We build systems where each location records its own stock and sales and the owner sees everything together." },
      { q: "Can you move our records from spreadsheets?", a: "Yes. We import your existing customers, items and balances so you do not start from an empty system." },
      { q: "How do we pay?", a: "The price is fixed in birr and agreed in writing before we start, so you know the full cost upfront." },
    ],
    guides: ["custom-software-or-ready-made", "pos-inventory-system-shops-ethiopia", "choose-software-company-ethiopia"],
  },
];
