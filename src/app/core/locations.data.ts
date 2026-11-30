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
  district: string;
  /** Hero intro, 1-2 sentences. */
  intro: string;
  /** Short paragraph about local business types (general knowledge, no client claims). */
  local: string;
  useCases: CityUseCase[];
  faqs: { q: string; a: string }[];
  /** Nearby cities to cross-link (slugs). */
  nearby: string[];
}

const commonFaqs = (city: string) => [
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
    district: 'Sivaganga',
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
    district: 'Madurai',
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
    district: 'Tiruchirappalli',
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
    district: 'Sivaganga',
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
    district: 'Dindigul',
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
];

export const cityPath = (slug: string) => `/software-company-${slug}`;
