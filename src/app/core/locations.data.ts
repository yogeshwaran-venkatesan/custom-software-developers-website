/**
 * City landing pages (/software-company-<slug>), for local searches such as "software company in Karaikudi".
 * Each city has its own copy (local industries, use cases, FAQs) so pages are not near-duplicates.
 * Rules: no invented clients, offices, addresses or statistics. We are a service-area business (no public office).
 * To add a city: add an entry here; routes, footer links and sitemap entries are listed in PROJECT_GUIDE.md.
 */
export interface CityUseCase {
  title: string;
  body: string;
}

export interface CityPage {
  slug: string;
  /** Name used in headings. */
  city: string;
  /** Other spellings people search with (shown in the copy, and in JSON-LD alternateName). */
  alt: string[];
  /** Region label, e.g. "Sivaganga district, Tamil Nadu" (JSON-LD containedInPlace). */
  region: string;
  /** City (default) or State (e.g. the Kerala page). */
  placeType?: 'City' | 'State';
  /** Optional hero kicker override. */
  kicker?: string;
  /** Hero intro, 1-2 sentences. */
  intro: string;
  /** Short paragraph about local business types (general knowledge, no client claims). */
  local: string;
  useCases: CityUseCase[];
  faqs: { q: string; a: string }[];
  /** Nearby cities to cross-link (slugs). */
  nearby: string[];
}

/** Shown on every city page: we build any kind of software, for any business. */
export const ALL_BUSINESSES = [
  'Retail & wholesale shops', 'Jewellery & textiles', 'Hotels & restaurants', 'Hospitals, clinics & labs', 'Schools, colleges & coaching',
  'Manufacturing & mills', 'Construction & interiors', 'Transport & logistics', 'Real estate', 'Finance, chit & savings schemes',
  'Service businesses', 'Startups & new products',
];

/** "Popular software we build": specific products people search for (long-tail), shown as chips on every city page. */
export const POPULAR_SOFTWARE = [
  'Billing & POS software', 'GST invoicing software', 'Inventory & stock software', 'ERP software', 'CRM software', 'HR, attendance & payroll',
  'Accounting software', 'Jewellery shop software', 'Gold loan software', 'Chit fund & savings scheme software', 'Textile shop software',
  'Restaurant billing & ordering', 'Hotel & resort booking system', 'Hospital & clinic management', 'Lab & diagnostic software',
  'School & college management', 'Coaching centre software', 'Construction & interior project software', 'Real estate CRM',
  'Transport & fleet tracking', 'Delivery & logistics app', 'E-commerce website & app', 'Booking & appointment app',
  'Customer loyalty app', 'Dealer & distributor portal', 'Manufacturing & production ERP', 'Warehouse management',
  'E-learning platform', 'Event & ticket booking', 'Service & AMC tracking', 'AI chatbot for website & WhatsApp',
  'AI voice receptionist', 'AI payment-reminder caller', 'AI document reader & automation', 'Custom SaaS product', 'Any custom software you need',
];

export const ALL_SOFTWARE: { title: string; items: string }[] = [
  { title: 'Websites & online stores', items: 'Business websites, landing pages, e-commerce stores, booking sites, all SEO-ready and fast.' },
  { title: 'Mobile apps (Android & iOS)', items: 'Customer apps, staff and field apps, ordering, booking and delivery apps, offline-ready apps.' },
  { title: 'Business software', items: 'Billing & GST invoicing, inventory, ERP, CRM, HR & payroll, accounts, multi-branch dashboards, portals.' },
  { title: 'AI-integrated technology', items: 'AI chatbots, AI voice receptionists, payment-reminder callers, document reading and workflow automation, added to new or existing software.' },
  { title: 'SaaS & cloud products', items: 'Multi-user SaaS products, cloud hosting, automation and integrations with payments, WhatsApp, SMS and other tools.' },
];

const commonFaqs = (city: string) => [
  {
    q: `What kind of software can you build for a ${city} business?`,
    a: 'Any kind, for any business: websites and online stores, Android and iOS apps, billing, inventory, ERP and CRM software, and AI-integrated tools such as chatbots, voice agents and automated reminders. If you can describe the problem, we can build software for it.',
  },
  {
    q: `Do you need to meet in person to build software for a ${city} business?`,
    a: 'No. Most projects run over phone calls, WhatsApp and screen-share. You see a working build every week on your own phone or browser, and give feedback the same way.',
  },
  {
    q: 'Will I own the source code?',
    a: 'Yes. The source code, database, hosting and every login are handed over in your name at go-live. There is no monthly licence to keep using your own software.',
  },
];

export const CITY_PAGES: CityPage[] = [
  {
    slug: 'karaikudi',
    city: 'Karaikudi',
    alt: ['Karaikkudi', 'Chettinad'],
    region: 'Sivaganga district, Tamil Nadu',
    intro:
      'Menvexa Tech Solutions builds custom websites, mobile apps, billing and ERP software and AI voice agents for businesses in Karaikudi and across the Chettinad region.',
    local:
      'Karaikudi runs on family businesses: jewellery and textile shops, Athangudi tile and antique dealers, wholesale traders, heritage hotels and homestays, schools, colleges and clinics. Most still manage stock, credit and customer follow-ups in notebooks or spreadsheets. That is the work we replace with software built around how your shop already runs.',
    useCases: [
      { title: 'Barcode billing & stock for shops', body: 'Fast GST billing at the counter, live stock across godown and showroom, and credit ledgers per customer.' },
      { title: 'Websites for heritage stays & hotels', body: 'Fast, Google-ready websites with room galleries, enquiry and WhatsApp booking, so guests find you before the travel portals.' },
      { title: 'Savings-scheme & chit-style apps', body: 'Member registers, monthly dues, receipts and reminders for jewellery and festival savings schemes.' },
      { title: 'AI payment-reminder calls', body: 'An AI voice agent that calls customers about dues in Tamil or English and logs every reply.' },
    ],
    faqs: [
      {
        q: 'Is Menvexa a software company in Karaikudi?',
        a: 'Yes. Menvexa Tech Solutions is a registered MSME (Udyam) software team serving Karaikudi, Sivaganga district and nearby towns, as well as clients across Tamil Nadu and Kerala.',
      },
      ...commonFaqs('Karaikudi'),
    ],
    nearby: ['singampunari', 'madurai', 'trichy'],
  },
  {
    slug: 'madurai',
    city: 'Madurai',
    alt: ['Madura'],
    region: 'Madurai district, Tamil Nadu',
    intro:
      'Custom software for Madurai businesses: websites and online stores, iOS and Android apps, billing and ERP systems, and AI agents that answer calls and send reminders.',
    local:
      'Madurai has a dense mix of textile and saree wholesalers, jewellery showrooms, hospitals and diagnostic labs, temple-tourism hotels and travel operators, colleges and coaching centres, and food businesses. Busy counters, many branches and repeat customers make them a strong fit for proper billing, multi-branch dashboards and automated follow-ups.',
    useCases: [
      { title: 'Multi-branch billing & ERP', body: 'One system for every branch: billing, stock transfers, staff logins and owner reports on your phone.' },
      { title: 'Clinic & lab appointment systems', body: 'Online booking, patient records, report delivery on WhatsApp and reminder calls for follow-up visits.' },
      { title: 'Hotel & travel websites', body: 'SEO-ready sites with packages, enquiry forms and WhatsApp booking for temple-tourism visitors.' },
      { title: 'Customer & delivery apps', body: 'Ordering apps for food and retail, with a staff app for deliveries and live order status.' },
    ],
    faqs: [
      {
        q: 'Do you build software for businesses in Madurai?',
        a: 'Yes. We work with Madurai businesses on websites, mobile apps, billing and ERP software and AI agents, with weekly progress you can check from your phone.',
      },
      ...commonFaqs('Madurai'),
    ],
    nearby: ['dindigul', 'karaikudi', 'singampunari'],
  },
  {
    slug: 'trichy',
    city: 'Trichy',
    alt: ['Tiruchirappalli', 'Tiruchi', 'Trichinopoly'],
    region: 'Tiruchirappalli district, Tamil Nadu',
    intro:
      'Menvexa Tech Solutions is a custom software team for Trichy (Tiruchirappalli) businesses: websites, mobile apps, ERP and billing systems, SaaS products and AI agents.',
    local:
      'Trichy has a large engineering and fabrication supply chain around BHEL, plus colleges and coaching institutes, hospitals, wholesale markets, jewellery and textile retail. Job tracking, purchase orders, inventory and student or patient records are where custom software saves the most time here.',
    useCases: [
      { title: 'Job-work & fabrication ERP', body: 'Track work orders, raw material, job cards, dispatch and invoices for engineering units and suppliers.' },
      { title: 'Institute & coaching portals', body: 'Admissions, fee collection, attendance, test results and parent updates in one web and mobile app.' },
      { title: 'Inventory & purchase systems', body: 'Purchase orders, supplier ledgers, barcode stock and reorder alerts for wholesale and retail.' },
      { title: 'Business websites that rank', body: 'Fast, mobile-first websites with proper SEO so Trichy customers find you on Google.' },
    ],
    faqs: [
      {
        q: 'Do you work with companies in Trichy (Tiruchirappalli)?',
        a: 'Yes. We build websites, ERP and billing software, mobile apps and AI tools for Trichy businesses and institutions.',
      },
      ...commonFaqs('Trichy'),
    ],
    nearby: ['karaikudi', 'dindigul', 'madurai'],
  },
  {
    slug: 'singampunari',
    city: 'Singampunari',
    alt: ['Singampuneri', 'Singampunari, Sivaganga'],
    region: 'Sivaganga district, Tamil Nadu',
    intro:
      'Websites, billing software and simple apps for shops and businesses in Singampunari, built by Menvexa Tech Solutions, a software team serving Sivaganga district.',
    local:
      'Singampunari\'s economy is shops, wholesale and agri trade, rice mills, schools and small clinics. These businesses rarely need a huge system. They need software that is simple, works on a phone and keeps accounts straight. That is what we build, with you owning the code.',
    useCases: [
      { title: 'Simple GST billing for shops', body: 'Quick counter billing, daily sales summary and stock on your phone, with no monthly software fee.' },
      { title: 'Credit & dues tracking', body: 'Customer-wise credit, payment entries and automatic WhatsApp or call reminders for pending dues.' },
      { title: 'Mill & trade accounts', body: 'Purchase, sales, stock and party ledgers for rice mills and agri traders.' },
      { title: 'A website and Google listing', body: 'A fast website and proper local SEO so people searching nearby can find and call you.' },
    ],
    faqs: [
      {
        q: 'Is there a software company near Singampunari?',
        a: 'Menvexa Tech Solutions serves Singampunari and the rest of Sivaganga district. We handle everything over phone, WhatsApp and screen-share.',
      },
      ...commonFaqs('Singampunari'),
    ],
    nearby: ['karaikudi', 'madurai', 'dindigul'],
  },
  {
    slug: 'dindigul',
    city: 'Dindigul',
    alt: ['Thindukkal'],
    region: 'Dindigul district, Tamil Nadu',
    intro:
      'Custom software for Dindigul businesses: billing and inventory systems, ERP for manufacturers, websites, mobile apps and AI agents, with full source-code ownership.',
    local:
      'Dindigul is known for locks, leather and tanneries, spinning mills, the biryani restaurants it is famous for, and agri trade from the surrounding hills. Manufacturing units need production and dispatch tracking. Restaurants and shops need fast billing, online orders and customer follow-up.',
    useCases: [
      { title: 'Manufacturing & mill ERP', body: 'Production batches, raw material, finished stock, dispatch and invoices for mills, tanneries and lock makers.' },
      { title: 'Restaurant billing & online orders', body: 'Table and parcel billing, kitchen tickets, online ordering and delivery tracking for restaurants.' },
      { title: 'Dealer & distributor portals', body: 'Let dealers place orders, see prices, track dispatch and download invoices themselves.' },
      { title: 'AI voice receptionist', body: 'An AI agent that answers calls, takes orders or bookings and sends details to your WhatsApp.' },
    ],
    faqs: [
      {
        q: 'Do you build ERP or billing software for Dindigul businesses?',
        a: 'Yes. We build custom ERP, billing and inventory software for Dindigul manufacturers, traders and restaurants, shaped around how you already work.',
      },
      ...commonFaqs('Dindigul'),
    ],
    nearby: ['madurai', 'trichy', 'karaikudi'],
  },
  {
    slug: 'chennai',
    city: 'Chennai',
    alt: ['Madras'],
    region: 'Chennai district, Tamil Nadu',
    intro:
      'Menvexa Tech Solutions builds custom software for Chennai businesses and startups: websites and online stores, Android and iOS apps, ERP, billing and CRM systems, SaaS products and AI-integrated solutions.',
    local:
      'Chennai has every kind of business: startups and IT services along OMR, automobile and component manufacturers around Sriperumbudur and Ambattur, hospitals and diagnostic chains, colleges and coaching institutes, retail and textile showrooms in T. Nagar, logistics firms near the port, and thousands of restaurants and service businesses. Many need software that fits their own process instead of a generic tool with monthly fees.',
    useCases: [
      { title: 'SaaS MVPs for startups', body: 'Turn an idea into a working multi-user product with logins, payments and admin panel, with the full code in your name.' },
      { title: 'Manufacturing & supplier ERP', body: 'Purchase, production, quality, dispatch and invoicing for component makers and their vendors.' },
      { title: 'Hospital, clinic & lab systems', body: 'Appointments, patient records, billing, report delivery on WhatsApp and AI reminder calls.' },
      { title: 'Retail, showroom & e-commerce', body: 'Multi-branch billing and stock, plus an online store and app that share the same inventory.' },
    ],
    faqs: [
      {
        q: 'Do you build software for companies in Chennai?',
        a: 'Yes. We build websites, mobile apps, ERP and billing software, SaaS products and AI tools for Chennai businesses and startups, working over calls, WhatsApp and screen-share with weekly builds.',
      },
      ...commonFaqs('Chennai'),
    ],
    nearby: ['coimbatore', 'trichy', 'kerala'],
  },
  {
    slug: 'coimbatore',
    city: 'Coimbatore',
    alt: ['Kovai'],
    region: 'Coimbatore district, Tamil Nadu',
    intro:
      'Custom software for Coimbatore (Kovai) businesses: ERP for mills and manufacturers, billing and inventory, websites and online stores, mobile apps and AI-integrated solutions.',
    local:
      'Coimbatore is a manufacturing city: textile and spinning mills, pump and motor makers, foundries and engineering units, with knitwear exporters in nearby Tiruppur. It also has large hospitals, colleges, jewellery and textile retail. Production tracking, dealer orders, job work and dispatch are where custom software pays for itself fastest here.',
    useCases: [
      { title: 'Mill & factory ERP', body: 'Raw material, production batches, job work, quality, finished stock and dispatch in one system.' },
      { title: 'Dealer & distributor portal', body: 'Dealers place orders, see price lists and stock, track dispatch and download invoices themselves.' },
      { title: 'Service & warranty tracking', body: 'Track installations, AMC visits, spare parts and service engineers for pumps, motors and machines.' },
      { title: 'Export & order management', body: 'Buyer orders, samples, production status and shipment documents for knitwear and textile exporters.' },
    ],
    faqs: [
      {
        q: 'Do you build ERP and software for Coimbatore manufacturers?',
        a: 'Yes. We build custom ERP, billing, dealer portals and mobile apps for Coimbatore and Tiruppur mills, manufacturers and traders, shaped around how your factory already works.',
      },
      ...commonFaqs('Coimbatore'),
    ],
    nearby: ['kerala', 'chennai', 'dindigul'],
  },
  {
    slug: 'kerala',
    city: 'Kerala',
    alt: ['Kochi', 'Cochin', 'Kakkanad', 'Ernakulam', 'Thiruvananthapuram', 'Trivandrum', 'Kozhikode', 'Calicut', 'Thrissur'],
    region: 'Kerala',
    placeType: 'State',
    kicker: 'Software company · Kochi, Kakkanad, Trivandrum, Kozhikode, Thrissur & all of Kerala',
    intro:
      'Menvexa Tech Solutions builds custom software for businesses across Kerala, from Kochi and Kakkanad to Thiruvananthapuram, Kozhikode and Thrissur: websites, mobile apps, ERP and billing software, and AI-integrated solutions.',
    local:
      'Kerala businesses range from resorts, homestays and houseboats to hospitals and Ayurveda centres, spice and seafood exporters, jewellery and gold-loan firms, textile and furniture showrooms, interior designers, schools, gyms and businesses run by NRI families in the Gulf. Many need software that works across branches, in English and Malayalam, and that owners can check from abroad.',
    useCases: [
      { title: 'Resort, homestay & tour booking', body: 'Direct-booking websites and apps with room calendars, packages and WhatsApp enquiries, so you pay less commission.' },
      { title: 'Hospital & Ayurveda centre software', body: 'Appointments, treatment packages, patient records, billing and reminder calls.' },
      { title: 'Gold loan & finance software', body: 'Loans, pledged items, interest, renewals, auctions and due reminders, for one branch or many.' },
      { title: 'Owner dashboards for NRI owners', body: 'Sales, stock and staff reports from every branch on your phone, wherever you are.' },
    ],
    faqs: [
      {
        q: 'Do you build software for businesses in Kochi and the rest of Kerala?',
        a: 'Yes. We work with businesses in Kochi, Kakkanad, Thiruvananthapuram, Kozhikode, Thrissur and across Kerala on websites, mobile apps, ERP, billing and AI solutions.',
      },
      {
        q: 'Can the software be in Malayalam?',
        a: 'Yes. Websites and apps can be built in English and Malayalam (and Tamil), with a language switch for your customers or staff.',
      },
      ...commonFaqs('Kerala'),
    ],
    nearby: ['coimbatore', 'madurai', 'chennai'],
  },
  {
    slug: 'sivaganga',
    city: 'Sivaganga',
    alt: ['Sivagangai', 'Sivagangai district'],
    region: 'Sivaganga district, Tamil Nadu',
    intro:
      'Menvexa Tech Solutions is a software team serving Sivaganga (Sivagangai) town and district: websites, mobile apps, billing and inventory software, ERP and AI-integrated solutions for local businesses.',
    local:
      'Sivaganga is a district headquarters town with shops and wholesale traders, schools and colleges, hospitals and clinics, agri and paddy trade, contractors and small industries. Most of them need simple, reliable software: billing that works on a phone, records that do not get lost, and reminders that get payments in on time.',
    useCases: [
      { title: 'Shop billing & stock', body: 'GST billing at the counter, stock alerts and a daily sales summary on your phone.' },
      { title: 'School & college management', body: 'Admissions, fee collection, attendance, marks and parent messages in one app.' },
      { title: 'Contractor & project tracking', body: 'Track sites, materials, labour, bills and payments for each project.' },
      { title: 'Dues reminders by AI call or WhatsApp', body: 'Automatic reminders for pending payments, with every reply logged for you.' },
    ],
    faqs: [
      {
        q: 'Is there a software company in Sivaganga?',
        a: 'Yes. Menvexa Tech Solutions is a registered MSME (Udyam) software team serving Sivaganga town and the whole district, including Karaikudi, Devakottai, Singampunari, Manamadurai and Ilayangudi.',
      },
      ...commonFaqs('Sivaganga'),
    ],
    nearby: ['karaikudi', 'singampunari', 'madurai'],
  },
  {
    slug: 'pudukkottai',
    city: 'Pudukkottai',
    alt: ['Pudukottai', 'Pudukotai'],
    region: 'Pudukkottai district, Tamil Nadu',
    intro:
      'Custom software for Pudukkottai businesses: websites, Android and iOS apps, billing and inventory software, ERP and AI-integrated solutions, built by Menvexa Tech Solutions.',
    local:
      'Pudukkottai has jewellery and textile shops, rice mills, cashew and agri traders, granite and quarry businesses, seafood trade along the coast, schools, colleges and clinics, and many families with members working in the Gulf. They need billing and stock control, trade accounts, and apps that let owners and family members check the business from anywhere.',
    useCases: [
      { title: 'Jewellery & textile shop software', body: 'Billing, stock by weight or piece, customer savings schemes and old-gold exchange records.' },
      { title: 'Mill & trade accounts', body: 'Purchases, sales, stock, party ledgers and lorry dispatch for rice mills and cashew and agri traders.' },
      { title: 'Owner app for families abroad', body: 'Daily sales, stock and cash reports from your shop on your phone, even from the Gulf.' },
      { title: 'Website & Google presence', body: 'A fast website and local SEO so customers in and around Pudukkottai find and call you.' },
    ],
    faqs: [
      {
        q: 'Do you build software for businesses in Pudukkottai?',
        a: 'Yes. We build websites, mobile apps, billing, inventory and ERP software and AI tools for Pudukkottai businesses, including Aranthangi, Alangudi and Thirumayam.',
      },
      ...commonFaqs('Pudukkottai'),
    ],
    nearby: ['karaikudi', 'trichy', 'sivaganga'],
  },
];

export const cityPath = (slug: string) => `/software-company-${slug}`;
