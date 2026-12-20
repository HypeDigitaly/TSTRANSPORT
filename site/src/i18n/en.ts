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
      title: 'Removals & Freight Czech Republic, 24/7 | TS Transport',
      description:
        'Home and office removals, freight across the Czech Republic, Germany and Europe, packing, storage and vehicle import & export. Call 24/7: +420 608 764 854.',
    },
    services: {
      title: 'Freight, Removals, Storage & Vehicle Import | TS Transport',
      description:
        'Road, sea and air freight, home & office removals, international moves, packing, flexible storage and vehicle import & export. Teplice, Czech Republic, 24/7.',
    },
    sitemap: {
      title: 'Sitemap | TS Transport',
      description: 'All pages and sections of the TS Transport website: freight transport, removals, packing, storage and vehicle import & export – in English, Czech and German.',
    },
    notFound: {
      title: 'Page not found (404) | TS Transport',
      description:
        'Sorry, this page does not exist. Head back to the TS Transport home page or browse our freight transport, removals, storage and vehicle import services.',
    },
  },

  /** Phone as displayed in the hero header and CTA – international format. */
  phone: {
    header: '24/7 · +420 608 764 854',
    cta: '+420 608 764 854',
    footer: '+420 608 764 854',
  },
  /** Support language label shown next to the phone number. */
  supportLang: 'We speak English',

  logoAlt: 'T&S Transport s.r.o.',

  nav: {
    home: 'Home',
    services: 'Services',
    howWeWork: 'How we work',
    faq: 'FAQ',
    contact: 'Contact',
  },

  header: {
    logoAriaHome: 'TS Transport — home',
    logoAriaOther: 'TS Transport — home page',
    mainNavAria: 'Main navigation',
    cta: 'Contact us',
    call: 'Call us',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    menuTitle: 'Menu',
    langSwitcherAria: 'Select language',
  },

  /** Shared button labels */
  actions: {
    call: 'Call us',
    callNonstop: 'Call 24/7',
    writeEmail: 'Send an e-mail',
    moreAboutService: 'More about this service',
    ourServices: 'Our services',
  },

  /** Five services – shared IDs, titles and taglines (Home) */
  services: [
    {
      id: 'preprava',
      n: '01',
      title: 'Transport & Delivery',
      line: 'Local and international shipping. Most deliveries arrive within 1–2 working days.',
      alt: 'White van driving along a country road',
    },
    {
      id: 'stehovani',
      n: '02',
      title: 'Removals',
      line: 'Homes, businesses and offices – from careful packing to transport to your new address.',
      alt: 'Removal men carrying a sofa into a flat',
    },
    {
      id: 'baleni',
      n: '03',
      title: 'Packing & Unpacking',
      line: 'We pack and secure your belongings carefully so they stay protected in transit – and unpack them on arrival.',
      alt: 'Removal team packing office equipment',
    },
    {
      id: 'skladovani',
      n: '04',
      title: 'Storage & Logistics',
      line: 'Short- and long-term storage with modern security, order picking and shipment preparation.',
      alt: 'Modern warehouse with high racking',
    },
    {
      id: 'vozidla',
      n: '05',
      title: 'Vehicle Import / Export',
      line: 'From cars to heavy goods vehicles – we handle customs regulations and shipping for you.',
      alt: 'Cars driving onto a ship in a port',
    },
  ],

  home: {
    hero: {
      eyebrow: 'Transport without borders',
      title: 'Your shipments in the best hands. Precise, fast, secure.',
      videoAlt: 'TS Transport vans and lorries in everyday operation',
    },
    statement: {
      label: 'Road · sea · air freight',
      lead: 'Fast and reliable.',
      rest: 'At home and around the world.',
      text: 'Transport and removals tailored to your needs – from a short hop to the other side of the world.',
    },
    /** “Service 01 / 05” */
    serviceCounter: 'Service',
    servicesStack: {
      title: 'Complete logistics under one roof.',
      listAria: 'Service overview',
    },
    steps: {
      label: 'How we work',
      title: 'Four steps from phone call to doorstep',
      items: [
        { n: '01', title: 'Get in touch', text: 'Contact us and find out how we can help you.', alt: 'Dispatcher wearing a headset' },
        { n: '02', title: 'Book your transport', text: 'Quick and simple booking, tailored exactly to your needs.', alt: 'Coordinator with a tablet next to a lorry' },
        { n: '03', title: 'Packing', text: 'Professional packing of your valuables with the care they deserve.', alt: 'Team packing boxes' },
        { n: '04', title: 'Transport / Delivery', text: 'Safe and efficient – from door to door.', alt: 'Handing a box to a family outside their house' },
      ],
    },
    feats: {
      title: 'More than transport. A professional partner for worry-free cooperation.',
      items: [
        { title: 'Our own fleet', text: 'Lorries and specialist vehicles, regularly inspected and maintained.', alt: 'Row of white vans and lorries in a yard' },
        { title: 'Shipment tracking', text: 'Modern shipment tracking and innovative technology.', alt: 'Scanning a parcel on a conveyor belt' },
        { title: 'Insurance & care', text: 'Insurance against damage or loss, for your peace of mind.', alt: 'Strapping a wrapped mattress inside a van' },
        { title: 'Sustainability', text: 'We care about sustainability and eco-friendly solutions.', alt: 'Electric van at a charging point' },
        { title: 'Non-stop 24/7', text: 'We are available day and night – call us any time.', alt: 'Smiling driver in a van cab' },
        { title: 'Personal approach', text: 'We tailor the solution to every job – for businesses and households alike.', alt: 'Handshake in a warehouse' },
      ],
    },
    reviews: {
      label: 'Reviews from our satisfied customers',
      title: 'We believe in hard work and spare no effort. We transport our customers’ belongings safely and with respect.',
      items: [
        {
          quote:
            '“TS Transport exceeded our expectations! They are fast, professional and pay close attention to every detail. The move was stress-free and communication with the team was absolutely brilliant.”',
          author: 'Jan Novák · Prague',
        },
        {
          quote:
            '“I couldn’t imagine a better moving experience! TS Transport helped us with our international move. They carefully packed and transported our valuables and made sure the whole process ran smoothly.”',
          author: 'Lukas Müller · Leipzig',
        },
      ],
      note: 'We received these reviews directly from our customers; we do not verify their authenticity.',
    },
    faq: [
      { q: 'How much does transport / a removal cost?', a: 'The price depends on the distance, the number and size of the items being transported and other factors. For an accurate quote, contact us with the details of your move.' },
      { q: 'Which modes of transport do you use?', a: 'A combination of road, sea and air freight. The choice depends on your needs, deadlines and destination.' },
      { q: 'Do you also offer packing services?', a: 'Yes. Our team will carefully pack your belongings and secure them so they stay protected during the move.' },
      { q: 'How long will my parcel take to arrive?', a: 'It depends on the distance and the service you choose. In most cases, however, we deliver within 1–2 working days.' },
      { q: 'Do you have your own fleet?', a: 'Yes – lorries and specialist vehicles, regularly inspected and maintained for safe and reliable transport.' },
    ],
  },

  servicesPage: {
    hero: {
      breadcrumbAria: 'Breadcrumb',
      title: 'Complete logistics solutions',
      text: 'Transport, removals, packing, storage and vehicle import & export – with a personal approach to every customer.',
      alt: 'Lorry carrying an oversized load on a motorway',
    },
    intro: {
      label: 'TS Transport',
      text: 'We are your partner for complete logistics solutions: road, sea and air parcel transport, professional removals, flexible storage and modern shipment tracking. We focus on a personal approach, environmental sustainability and innovative technology.',
      indexAria: 'Services overview',
    },
    /** Service details in order 01–05 (same IDs as `services`) */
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
    steps: {
      label: 'How we work',
      title: 'Four steps from phone call to doorstep',
      items: [
        { n: '01', title: 'Get in touch', text: 'Contact us and find out how we can help you.' },
        { n: '02', title: 'Book your transport', text: 'Quick and simple booking, tailored exactly to your needs.' },
        { n: '03', title: 'Packing', text: 'Professional packing of your valuables with the care they deserve.' },
        { n: '04', title: 'Transport / Delivery', text: 'Safe and efficient – from door to door, without any unnecessary hassle.' },
      ],
    },
    faq: [
      { q: 'How much does transport / a removal cost?', a: 'The price depends on the distance, the number and size of the items being transported and other factors. For an accurate quote, contact us with the details of your move.' },
      { q: 'Which modes of transport do you use?', a: 'A combination of road, sea and air freight, so that we can provide the most efficient and fastest service for every situation. The choice depends on your needs, deadlines and destination.' },
      { q: 'Do you also offer packing services?', a: 'Yes. Our team will carefully pack your belongings and secure them so they stay protected during the move.' },
      { q: 'Do you also operate internationally?', a: 'Yes, we also work internationally. We can help with your transport and removal, whether you are moving across the world or just within the country.' },
      { q: 'How long will my parcel take to arrive?', a: 'It depends on the distance and the service you choose. In most cases, however, we deliver within 1–2 working days.' },
      { q: 'Do you have your own fleet?', a: 'Yes – lorries and specialist vehicles for a wide range of removal needs, regularly inspected and maintained.' },
    ],
  },

  faqSection: {
    label: 'Frequently asked questions',
    title: 'What you ask us',
  },

  cta: {
    label: 'Call us 24/7',
    text: 'For an accurate quote, contact us with the details of your move or shipment.',
    alt: 'Lorry on a motorway at dusk',
  },

  footer: {
    hoursLabel: 'Opening hours',
    hours: 'Non-stop 24/7',
    seatLabel: 'Registered office',
    phoneLabel: 'Phone',
    emailLabel: 'E-mail',
    rights: 'All rights reserved',
    claim: 'Your shipments in the best hands',
    /** {ico} and {file} are filled in from data/site.ts */
    companyId: 'Company ID (IČO) {ico}',
    registry: 'Registered in the Commercial Register of the Regional Court in Ústí nad Labem, file no. {file}',
    sitemap: 'Sitemap',
    footerNavAria: 'Footer navigation',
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
      'Local and international freight transport, home and business removals, packing, storage and vehicle import & export. Teplice, Czech Republic, non-stop 24/7.',
  },
};

export default en;
