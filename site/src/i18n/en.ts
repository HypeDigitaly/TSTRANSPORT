/**
 * English (British English). Localised translation of cs.ts – same structure (type Dict).
 */
import type { Dict } from './cs';

const en: Dict = {
  locale: 'en',
  htmlLang: 'en',
  ogLocale: 'en_GB',

  meta: {
    home: {
      title: 'Dispatch, Logistics & Administration CZ–DE | TS Transport',
      description:
        'Dispatch services, logistics and administration for companies and hauliers: route planning, driver coordination, invoicing, plus Czech ↔ German translation and interpreting. Non-stop 24/7.',
    },
    services: {
      title: 'Dispatch Services, Logistics & Administration | TS Transport',
      description:
        'Dispatch and route planning, driver coordination, administration, invoicing, Czech ↔ German translation and interpreting. Plus freight transport, removals, storage and vehicle import.',
    },
    sitemap: {
      title: 'Sitemap | TS Transport',
      description:
        'Every page and section of the TS Transport website: dispatch, logistics, administration, translation and additional services – in English, Czech and German.',
    },
    notFound: {
      title: 'Page not found (404) | TS Transport',
      description: 'The page you requested does not exist. Head to the home page or browse the TS Transport services.',
    },
  },

  skip: 'Skip to content',
  logoAlt: 'T&S Transport s.r.o. logo',
  brand: {
    sub: 'Dispatch · CZ ↔ DE',
    footerSub: 'Dispatch · Administration · Translation',
  },
  phoneDisplay: '+420 608 764 854',

  nav: {
    home: 'Home',
    services: 'Services',
    howWeWork: 'How we work',
    faq: 'FAQ',
    contact: 'Contact',
    mainAria: 'Main navigation',
    mobileAria: 'Mobile navigation',
  },

  header: {
    logoAriaHome: 'TS Transport – home',
    logoAriaOther: 'TS Transport – go to home page',
    contactAria: 'Go to contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langAria: 'Website language',
    mnavNote: 'Non-stop dispatch · Teplice',
  },

  hero: {
    eyebrow: ['T&S Transport', 'Teplice', 'CZ ↔ DE'],
    lines: ['Dispatch, logistics', 'and administration.'],
    accent: 'Non-stop 24/7.',
    sub: 'We plan routes, run drivers and handle paperwork and communication with partners in the Czech Republic and Germany. All on one phone number.',
    ctaPrimary: 'Get a free quote',
    ctaSecondary: 'Our services',
    telemetry: {
      opsK: 'Operation',
      opsV: 'Non-stop 24/7',
      langK: 'Languages',
      langV: 'Czech ↔ German',
      seatK: 'Based in',
      seatV: 'Teplice, CZ',
      phoneK: 'Dispatch',
    },
  },

  core: {
    kicker: 'Services',
    title: 'Dispatch and logistics.',
    titleEm: 'Administration and translation.',
    tag: 'Core service',
    panes: [
      {
        id: 'dispecink',
        no: '01',
        badge: 'Non-stop',
        title: 'Dispatch services and logistics',
        text: 'Our company specialises in dispatch services, planning and optimising transport routes, coordinating drivers and managing day-to-day logistics processes efficiently.',
        more: [
          'We take dispatch off your hands: we plan routes and schedules, assign jobs to drivers and vehicles and keep track of where each shipment is. When something changes, we deal with it straight away and let you know.',
          'Dispatch runs non-stop – day and night, weekends and public holidays. Drivers and customers have one number where someone always answers.',
        ],
        ticks: [
          { n: '24/7', b: 'Non-stop', t: ', day and night' },
          { n: 'GPS', b: 'Shipment tracking', t: ' in real time' },
          { n: 'FLT', b: 'Own fleet', t: ', regularly inspected' },
        ],
        cta: 'Request dispatch',
        alt: 'Dispatcher with a headset at three monitors showing a map of Europe, a route and vehicle status',
        live: 'Dispatch online',
      },
      {
        id: 'administrativa',
        no: '02',
        badge: 'CZ ↔ DE',
        title: 'Administration, translation and interpreting',
        text: 'Translation and interpreting services, administrative support and help with communication for Czech and international companies.',
        more: [
          'We handle documents, contracts, reports and records. We prepare and check invoices and put together summaries so you stay on top of the numbers.',
          'We translate and interpret between Czech and German, other languages on request. We help with communication with authorities, partners and customers in both countries.',
        ],
        ticks: [
          { n: 'CZ↔DE', b: 'Translation and interpreting', t: ', other languages on request' },
          { n: 'DOC', b: 'Documents', t: ', contracts, reports and records' },
          { n: 'INV', b: 'Invoicing', t: ': preparation, checks, reporting' },
        ],
        cta: 'Request translation or admin',
        alt: 'Binders labelled Dispatch services, Logistics coordination, Translation and interpreting, Administration, Invoicing and Business support next to a laptop with the T&S Transport logo and books marked CZ ↔ DE',
        live: '',
      },
    ],
    extrasTitle: 'Additional logistics services',
    extras: [
      { id: 'preprava', title: 'Freight transport', text: 'Local and international, usually within 1–2 days.', alt: 'Transport and delivery of shipments' },
      { id: 'stehovani', title: 'Removals', text: 'Homes, businesses and offices.', alt: 'Home removal' },
      { id: 'baleni', title: 'Packing', text: 'Packed and secured for the journey.', alt: 'Careful packing before transport' },
      { id: 'skladovani', title: 'Storage', text: 'Short and long term, with order picking.', alt: 'Storage and logistics in a warehouse' },
      { id: 'vozidla', title: 'Vehicle import / export', text: 'Including customs rules and sea freight.', alt: 'Vehicle import and export' },
    ],
    detailLink: 'More about this service',
  },

  globe: {
    kicker: 'Dispatch Teplice → Europe',
    title: 'Dispatch and logistics across Europe.',
    titleL2: 'Administration in Czech and German.',
    lead: 'From our dispatch centre in Teplice we run drivers on routes across Europe. We handle administration, invoicing and translation for partners in the Czech Republic and Germany.',
    tagL: ['Dispatch', 'Teplice'],
    tagR: ['Administration', 'CZ ↔ DE'],
  },

  steps: {
    kicker: 'How we work',
    title: 'How dispatch works:',
    titleEm: 'from enquiry to paperwork.',
    stepLabel: 'Step',
    items: [
      { n: '01', tag: 'Start', title: 'Enquiry', text: 'Call or write to tell us what you need transported, planned or handled.', alt: 'Customer on the phone with dispatch placing an enquiry' },
      { n: '02', tag: 'Plan', title: 'Route planning', text: 'We propose the best route, schedule and capacity.', alt: 'Dispatcher pointing out the planned route on a large map of Europe' },
      { n: '03', tag: 'Control', title: 'Coordination', text: 'Dispatch runs drivers and vehicles and monitors progress in real time.', alt: 'Coordinating drivers and vehicles from dispatch' },
      { n: '04', tag: 'Goal', title: 'Delivery and paperwork', text: 'The shipment has arrived; documents, invoices and translations are done.', alt: 'Handing over the shipment at its destination' },
    ],
  },

  faq: {
    kicker: 'FAQ',
    title: 'Common questions about',
    titleEm: 'dispatch and administration.',
    text: 'Didn’t find your answer? Dispatch is on the phone non-stop.',
    cta: 'Ask dispatch',
    items: [
      { q: 'Who do you work for?', a: 'Hauliers, forwarding and logistics companies and other Czech and international businesses that need dispatch, administration or communication with partners in Germany and the Czech Republic.' },
      { q: 'How quickly will you get back to me?', a: 'Dispatch answers the phone non-stop, day and night. We reply to e-mails as soon as we can.' },
      { q: 'How do I send you documents for translation?', a: 'Just e-mail them to tstransport@post.cz. We will get back to you with a deadline and a price.' },
      { q: 'How much does it cost?', a: 'It depends on the scope. For transport and removals, distance and volume matter most. We will prepare an exact quote after a short call.' },
    ],
  },

  cta: {
    kicker: 'Dispatch line · non-stop',
    pre: 'Non-stop dispatch:',
    text: 'For an exact quote, call or write to us with what you need planned, transported or handled.',
    call: 'Call dispatch',
    mail: 'Send an e-mail',
  },

  footer: {
    about: 'Dispatch services, administration and Czech ↔ German translation. Freight transport, removals and storage as additional services.',
    contactTitle: 'Contact',
    nonstop: '24/7',
    companyTitle: 'Company details',
    firmK: 'Company',
    icoK: 'Company ID',
    dicK: 'VAT',
    registryK: 'Register',
    registry: 'Regional Court in Ústí nad Labem, {file}',
    navTitle: 'Navigation',
    navAria: 'Footer navigation',
    rights: 'All rights reserved',
    sitemap: 'Sitemap',
    backTop: 'TS Transport – back to top',
  },

  servicesPage: {
    hero: {
      breadcrumbAria: 'Breadcrumb',
      kicker: 'Services · Teplice · CZ ↔ DE',
      title: 'Dispatch services, logistics',
      titleEm: 'and administration.',
      text: 'Dispatch, route planning and driver coordination. Administration, invoicing, translation and interpreting between Czech and German. Plus freight transport, removals, packing, storage and vehicle import.',
      alt: 'Dispatcher at monitors showing a map of Europe with planned routes',
    },
    main: {
      kicker: 'Core services',
      title: 'Dispatch and logistics.',
      titleEm: 'Administration and translation.',
    },
    extras: {
      kicker: 'Additional services',
      title: 'Additional logistics services:',
      titleEm: 'transport, removals, storage.',
      indexAria: 'Overview of additional services',
    },
    details: [
      {
        id: 'preprava',
        title: 'Fast, reliable transport',
        alt: 'White TS Transport van on a country road',
        paragraphs: [
          'Road, sea and air freight: we offer a wide range of options for fast and reliable parcel delivery worldwide. We find the best solution for every shipment – whether it is a small parcel or a large freight load.',
          'We put the emphasis on flexibility and efficiency. Most parcels are delivered within 1–2 working days.',
        ],
        points: [
          { k: 'By lorry', v: 'Ideal for shorter distances and lower costs.' },
          { k: 'By rail', v: 'Rail freight – reliable and economical.' },
          { k: 'By sea', v: 'A cost-effective solution for large volumes with leading shipping lines.' },
          { k: 'By air', v: 'Fast delivery of time-critical shipments to almost every corner of the world.' },
        ],
      },
      {
        id: 'stehovani',
        title: 'Professional removal services',
        alt: 'Removal men carrying a sofa into a new flat',
        paragraphs: [
          'We offer safe and efficient removals for businesses and private customers alike. Our teams of experienced removal specialists take care of every aspect of your move – from carefully packing your belongings to storing and transporting them.',
          'All our removal services use modern vehicles and equipment that meet the highest safety standards. We also offer insurance against damage or loss, so you can move with complete peace of mind.',
        ],
        points: [
          { k: 'Households', v: 'Flats and houses, locally and internationally.' },
          { k: 'Businesses', v: 'Commercial and office removals.' },
          { k: 'Insurance', v: 'Cover for any damage to or loss of property.' },
        ],
      },
      {
        id: 'baleni',
        title: 'Packing & unpacking',
        alt: 'Gloved hands packing fragile glassware into a box',
        paragraphs: [
          'Professional packing of your valuables with the care they deserve. Our team will carefully pack your belongings and secure them so they stay protected during the move and in transit.',
          'We offer packing as a stand-alone service or as part of a removal or storage – including order picking and shipment preparation.',
        ],
        points: [
          { k: 'Packing', v: 'Careful wrapping of fragile items and furniture.' },
          { k: 'Protection', v: 'Your property protected throughout the journey.' },
          { k: 'Unpacking', v: 'We unpack everything at your new address too.' },
        ],
      },
      {
        id: 'skladovani',
        title: 'Tailored storage',
        alt: 'Modern warehouse with high racking and a worker',
        paragraphs: [
          'We provide flexible storage solutions with modern security for both short- and long-term storage. Our storage facilities suit large companies, small businesses and private customers alike.',
          'We also offer services that simplify your supply chain: packing, order picking, shipment preparation and transport between warehouses and distribution centres. We adapt our solutions as your business grows and your needs change.',
        ],
        points: [
          { k: 'Duration', v: 'Short- and long-term storage.' },
          { k: 'Security', v: 'Modern security across our storage facilities.' },
          { k: 'Logistics', v: 'Order picking, shipment preparation and transfers between warehouses.' },
        ],
      },
      {
        id: 'vozidla',
        title: 'Vehicle import / export',
        alt: 'Cars driving onto a ship in a port',
        paragraphs: [
          'We provide a complete vehicle import and export service on a global scale. Our team of experts specialises in the international vehicle trade – from cars to heavy goods vehicles. We manage every detail of the journey so that your vehicle arrives in perfect condition.',
          'Complex, ever-changing customs regulations, taxes and the logistics of international shipping can feel daunting – we deal with these challenges for you, smoothly and stress-free.',
          'Our top priority is to deliver your vehicle on time and safely. We focus on the details that others often overlook.',
        ],
        points: [
          { k: 'Vehicles', v: 'From cars to heavy goods vehicles.' },
          { k: 'Customs', v: 'We handle customs regulations and taxes for you.' },
          { k: 'Shipping', v: 'International vehicle shipping by sea.' },
        ],
      },
    ],
    faq: [
      { q: 'What exactly does dispatch include?', a: 'Planning and optimising routes, assigning jobs to drivers and vehicles, real-time shipment tracking and handling changes on the road. Dispatch runs non-stop.' },
      { q: 'Can you take over a whole company’s administration?', a: 'Yes, all of it or just part: documents, contracts, reports, records and invoicing. We agree the scope based on what you need.' },
      { q: 'Do you translate languages other than German?', a: 'Our focus is Czech ↔ German. Other languages are available on request.' },
      { q: 'Do you also offer packing?', a: 'Yes. Our team packs your belongings carefully and secures them so they are protected during transport and removals.' },
      { q: 'How long does delivery take?', a: 'It depends on the distance and the service. We usually deliver within 1–2 working days.' },
      { q: 'Do you have your own fleet?', a: 'Yes – lorries and special vehicles, regularly inspected and maintained.' },
    ],
  },

  notFound: {
    label: 'Error 404',
    title: 'We couldn’t find this page',
    text: 'The link may be out of date or contain a typo. Head to the home page or browse our services.',
    home: 'Back to home',
    services: 'Our services',
  },

  sitemapPage: {
    label: 'Sitemap',
    title: 'Every page in one place',
    text: 'A quick overview of the TS Transport website. Pick a page or jump straight to a section.',
    pagesLabel: 'Pages',
    pagesTitle: 'Website contents',
    sectionsAria: 'Page sections',
    languagesLabel: 'Language versions',
    xmlLabel: 'For search engines',
    xmlText: 'Machine-readable XML sitemap (Google, Bing, Seznam).',
  },

  schema: {
    description:
      'Dispatch services, logistics and administration for companies and hauliers: route planning, driver coordination, invoicing, Czech ↔ German translation and interpreting. Also freight transport, removals, storage and vehicle import & export. Teplice, Czech Republic, non-stop 24/7.',
    catalog: 'TS Transport services',
  },
};

export default en;
