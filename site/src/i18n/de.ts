/**
 * Deutsch (Hauptmarkt). Struktur identisch mit cs.ts (Typ Dict).
 * SEO: Disposition, Logistik, Verwaltung (Administration), Übersetzung, Dolmetschen.
 */
import type { Dict } from './cs';

const de: Dict = {
  locale: 'de',
  htmlLang: 'de',
  ogLocale: 'de_DE',

  meta: {
    home: {
      title: 'Disposition, Logistik & Verwaltung CZ–DE | TS Transport',
      description:
        'Disposition, Logistik und Verwaltung für Firmen und Spediteure: Tourenplanung, Fahrerkoordination, Rechnungswesen sowie Übersetzen und Dolmetschen Tschechisch ↔ Deutsch. 24/7 erreichbar.',
    },
    services: {
      title: 'Dispositionsdienste, Logistik & Verwaltung | TS Transport',
      description:
        'Disposition und Tourenplanung, Fahrerkoordination, Verwaltung, Rechnungswesen, Übersetzungen und Dolmetschen Tschechisch ↔ Deutsch. Dazu Transport, Umzug, Lagerung und Fahrzeugimport.',
    },
    sitemap: {
      title: 'Seitenübersicht | TS Transport',
      description:
        'Alle Seiten von TS Transport im Überblick: Disposition, Logistik, Verwaltung, Übersetzungen und Zusatzleistungen – auf Deutsch, Tschechisch und Englisch.',
    },
    notFound: {
      title: 'Seite nicht gefunden (404) | TS Transport',
      description: 'Die angeforderte Seite existiert nicht. Weiter zur Startseite oder zur Übersicht der Leistungen von TS Transport.',
    },
  },

  skip: 'Zum Inhalt springen',
  logoAlt: 'Logo T&S Transport s.r.o.',
  brand: {
    sub: 'Disposition · CZ ↔ DE',
    footerSub: 'Disposition · Verwaltung · Übersetzungen',
  },
  phoneDisplay: '+420 608 764 854',

  nav: {
    home: 'Startseite',
    services: 'Leistungen',
    howWeWork: 'Ablauf',
    faq: 'FAQ',
    contact: 'Kontakt',
    mainAria: 'Hauptnavigation',
    mobileAria: 'Mobile Navigation',
  },

  header: {
    logoAriaHome: 'TS Transport – Startseite',
    logoAriaOther: 'TS Transport – zur Startseite',
    contactAria: 'Zum Kontakt',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    langAria: 'Sprache der Website',
    mnavNote: 'Disposition rund um die Uhr · Teplice',
  },

  hero: {
    eyebrow: ['T&S Transport', 'Teplice', 'CZ ↔ DE'],
    lines: ['Disposition, Logistik', 'und Verwaltung.'],
    accent: 'Rund um die Uhr.',
    sub: 'Wir planen Touren, steuern Fahrer und erledigen Papiere sowie die Kommunikation mit Partnern in Tschechien und Deutschland. Alles unter einer Nummer.',
    ctaPrimary: 'Unverbindlich anfragen',
    ctaSecondary: 'Unsere Leistungen',
    telemetry: {
      opsK: 'Betrieb',
      opsV: '24/7 erreichbar',
      langK: 'Sprachen',
      langV: 'Deutsch ↔ Tschechisch',
      seatK: 'Sitz',
      seatV: 'Teplice, CZ',
      phoneK: 'Disposition',
    },
  },

  core: {
    kicker: 'Leistungen',
    title: 'Disposition und Logistik.',
    titleEm: 'Verwaltung und Übersetzungen.',
    tag: 'Hauptleistung',
    panes: [
      {
        id: 'dispecink',
        no: '01',
        badge: '24/7',
        title: 'Dispositionsdienste und Logistik',
        text: 'Unser Unternehmen ist auf Dispositionsdienste, die Planung und Optimierung von Transportrouten, die Koordination von Fahrern und die effiziente Steuerung täglicher Logistikprozesse spezialisiert.',
        more: [
          'Wir übernehmen die Disposition für Sie: Wir planen Touren und Termine, verteilen Aufträge auf Fahrer und Fahrzeuge und behalten laufend im Blick, wo sich die Sendung befindet. Ändert sich etwas, reagieren wir sofort und informieren Sie.',
          'Die Disposition ist rund um die Uhr besetzt – tagsüber, nachts, am Wochenende und an Feiertagen. Fahrer und Kunden haben eine Nummer, unter der immer jemand erreichbar ist.',
        ],
        ticks: [
          { n: '24/7', b: 'Rund um die Uhr', t: ', Tag und Nacht' },
          { n: 'GPS', b: 'Sendungsverfolgung', t: ' in Echtzeit' },
          { n: 'FLT', b: 'Eigener Fuhrpark', t: ', regelmäßig geprüft' },
        ],
        cta: 'Disposition anfragen',
        alt: 'Disponent mit Headset an drei Monitoren mit Europakarte, Route und Fahrzeugstatus',
        live: 'Disposition online',
      },
      {
        id: 'administrativa',
        no: '02',
        badge: 'CZ ↔ DE',
        title: 'Verwaltung, Übersetzen und Dolmetschen',
        text: 'Übersetzungs- und Dolmetscherdienste, Übernahme der Verwaltung und Unterstützung der Kommunikation für tschechische und ausländische Unternehmen.',
        more: [
          'Wir erledigen Dokumente, Verträge, Meldungen und Nachweise. Wir erstellen und prüfen Rechnungen und bereiten Auswertungen vor, damit Sie Ihre Zahlen im Griff haben.',
          'Wir übersetzen und dolmetschen zwischen Tschechisch und Deutsch, weitere Sprachen nach Absprache. Wir unterstützen Sie bei der Kommunikation mit Behörden, Partnern und Kunden in Tschechien.',
        ],
        ticks: [
          { n: 'CZ↔DE', b: 'Übersetzen und Dolmetschen', t: ', weitere Sprachen nach Absprache' },
          { n: 'DOC', b: 'Dokumente', t: ', Verträge, Meldungen und Nachweise' },
          { n: 'RE', b: 'Rechnungswesen', t: ': Erstellung, Prüfung, Reporting' },
        ],
        cta: 'Übersetzung oder Verwaltung anfragen',
        alt: 'Aktenordner mit den Aufschriften Dispositionsdienste, Logistikkoordination, Übersetzen und Dolmetschen, Verwaltung, Rechnungswesen und Unterstützung für Firmen neben einem Laptop mit dem Logo von T&S Transport und Büchern mit der Aufschrift CZ ↔ DE',
        live: '',
      },
    ],
    extrasTitle: 'Zusätzliche Logistikleistungen',
    extras: [
      { id: 'preprava', title: 'Transport', text: 'Regional und international, meist in 1–2 Tagen.', alt: 'Transport und Zustellung von Sendungen' },
      { id: 'stehovani', title: 'Umzüge', text: 'Privathaushalte, Firmen und Büros.', alt: 'Umzug eines Haushalts' },
      { id: 'baleni', title: 'Verpackung', text: 'Sicher verpackt für den Weg.', alt: 'Sorgfältiges Verpacken vor dem Transport' },
      { id: 'skladovani', title: 'Lagerung', text: 'Kurz- und langfristig, mit Kommissionierung.', alt: 'Lagerung und Logistik im Lager' },
      { id: 'vozidla', title: 'Fahrzeugimport / -export', text: 'Inklusive Zollvorschriften und Seetransport.', alt: 'Import und Export von Fahrzeugen' },
    ],
    detailLink: 'Mehr zur Leistung',
  },

  globe: {
    kicker: 'Disposition Teplice → Europa',
    title: 'Disposition und Logistik in ganz Europa.',
    titleL2: 'Verwaltung auf Deutsch und Tschechisch.',
    lead: 'Von unserer Disposition in Teplice steuern wir Fahrer auf Touren durch Europa. Verwaltung, Rechnungswesen und Übersetzungen für Partner in Deutschland und Tschechien erledigen wir für Sie.',
    tagL: ['Disposition', 'Teplice'],
    tagR: ['Verwaltung', 'CZ ↔ DE'],
  },

  steps: {
    kicker: 'Ablauf',
    title: 'So funktioniert die Disposition:',
    titleEm: 'von der Anfrage bis zu den Papieren.',
    stepLabel: 'Schritt',
    items: [
      { n: '01', tag: 'Start', title: 'Anfrage', text: 'Sie rufen an oder schreiben uns, was transportiert, geplant oder erledigt werden soll.', alt: 'Kunde telefoniert mit der Disposition und gibt eine Anfrage auf' },
      { n: '02', tag: 'Plan', title: 'Tourenplanung', text: 'Wir schlagen die optimale Route, Termine und Kapazitäten vor.', alt: 'Disponent zeigt auf einer großen Europakarte die geplante Route' },
      { n: '03', tag: 'Steuerung', title: 'Koordination', text: 'Die Disposition steuert Fahrer und Fahrzeuge und überwacht den Ablauf in Echtzeit.', alt: 'Koordination von Fahrern und Fahrzeugen aus der Disposition' },
      { n: '04', tag: 'Ziel', title: 'Zustellung und Papiere', text: 'Die Sendung ist angekommen, Dokumente, Rechnungen und Übersetzungen sind erledigt.', alt: 'Übergabe der Sendung am Ziel' },
    ],
  },

  faq: {
    kicker: 'Häufige Fragen',
    title: 'Häufige Fragen zu',
    titleEm: 'Disposition und Verwaltung.',
    text: 'Keine Antwort gefunden? Die Disposition ist rund um die Uhr erreichbar.',
    cta: 'Disposition fragen',
    items: [
      { q: 'Für wen arbeiten Sie?', a: 'Für Spediteure, Speditions- und Logistikfirmen sowie andere deutsche und tschechische Unternehmen, die Disposition, Verwaltung oder Kommunikation mit Partnern in Tschechien brauchen.' },
      { q: 'Wie schnell melden Sie sich?', a: 'Die Disposition ist rund um die Uhr telefonisch erreichbar, Tag und Nacht. E-Mails beantworten wir so schnell wie möglich.' },
      { q: 'Wie schicke ich Ihnen Dokumente zur Übersetzung?', a: 'Senden Sie sie einfach per E-Mail an tstransport@post.cz. Wir melden uns mit Termin und Preis.' },
      { q: 'Was kostet das?', a: 'Je nach Umfang. Bei Transport und Umzug zählen Entfernung und Menge. Ein genaues Angebot erstellen wir nach einem kurzen Gespräch.' },
    ],
  },

  cta: {
    kicker: 'Disposition · rund um die Uhr',
    pre: 'Disposition 24/7:',
    text: 'Für ein genaues Angebot rufen Sie uns an oder schreiben Sie uns, was geplant, transportiert oder erledigt werden soll.',
    call: 'Disposition anrufen',
    mail: 'E-Mail schreiben',
  },

  footer: {
    about: 'Dispositionsdienste, Verwaltung sowie Übersetzungen Tschechisch ↔ Deutsch. Transport, Umzug und Lagerung als Zusatzleistungen.',
    contactTitle: 'Kontakt',
    nonstop: '24/7',
    companyTitle: 'Firmendaten',
    firmK: 'Firma',
    icoK: 'IČO',
    dicK: 'USt-IdNr.',
    registryK: 'HR',
    registry: 'Kreisgericht Ústí nad Labem, {file}',
    navTitle: 'Navigation',
    navAria: 'Footer-Navigation',
    rights: 'Alle Rechte vorbehalten',
    sitemap: 'Seitenübersicht',
    backTop: 'TS Transport – nach oben',
  },

  servicesPage: {
    hero: {
      breadcrumbAria: 'Brotkrümelnavigation',
      kicker: 'Leistungen · Teplice · CZ ↔ DE',
      title: 'Dispositionsdienste, Logistik',
      titleEm: 'und Verwaltung.',
      text: 'Disposition, Tourenplanung und Fahrerkoordination. Verwaltung, Rechnungswesen, Übersetzen und Dolmetschen zwischen Tschechisch und Deutsch. Dazu Transport, Umzug, Verpackung, Lagerung und Fahrzeugimport.',
      alt: 'Disponent an Monitoren mit Europakarte und geplanten Routen',
    },
    main: {
      kicker: 'Hauptleistungen',
      title: 'Disposition und Logistik.',
      titleEm: 'Verwaltung und Übersetzungen.',
    },
    extras: {
      kicker: 'Zusatzleistungen',
      title: 'Zusätzliche Logistikleistungen:',
      titleEm: 'Transport, Umzug, Lagerung.',
      indexAria: 'Übersicht der Zusatzleistungen',
    },
    details: [
      {
        id: 'preprava',
        title: 'Schneller und zuverlässiger Transport',
        alt: 'Weißer Transporter von TS Transport auf einer Landstraße',
        paragraphs: [
          'Land-, See- und Luftfracht: Wir bieten Ihnen vielfältige Möglichkeiten für den schnellen und zuverlässigen Paketversand weltweit. Für jede Sendung finden wir die optimale Lösung – ob kleines Paket oder große Frachtladung.',
          'Flexibilität und Effizienz stehen bei uns im Mittelpunkt. Pakete stellen wir in der Regel innerhalb von 1–2 Werktagen zu.',
        ],
        points: [
          { k: 'Per Lkw', v: 'Ideal für kürzere Strecken und geringere Kosten.' },
          { k: 'Per Bahn', v: 'Güterverkehr auf der Schiene – zuverlässig und kostengünstig.' },
          { k: 'Seefracht', v: 'Die wirtschaftliche Lösung für große Mengen – mit führenden Reedereien.' },
          { k: 'Luftfracht', v: 'Schnelle Zustellung zeitkritischer Sendungen in nahezu jeden Winkel der Welt.' },
        ],
      },
      {
        id: 'stehovani',
        title: 'Professioneller Umzugsservice',
        alt: 'Umzugshelfer tragen ein Sofa in eine neue Wohnung',
        paragraphs: [
          'Wir bieten sichere und effiziente Umzüge für Unternehmen wie für Privatpersonen. Unsere erfahrenen Umzugsteams kümmern sich um alle Aspekte Ihres Umzugs – vom sorgfältigen Verpacken Ihres Eigentums bis zur Einlagerung und zum Transport.',
          'Für alle Umzüge setzen wir moderne Fahrzeuge und Ausrüstung ein, die höchste Sicherheitsstandards erfüllen. Zusätzlich bieten wir eine Versicherung gegen eventuelle Schäden oder Verluste – damit Sie Ihrem Umzug entspannt entgegensehen können.',
        ],
        points: [
          { k: 'Haushalte', v: 'Wohnungen und Häuser, regional und international.' },
          { k: 'Firmen', v: 'Firmen- und Büroumzüge.' },
          { k: 'Versicherung', v: 'Absicherung bei Schäden oder Verlust Ihres Eigentums.' },
        ],
      },
      {
        id: 'baleni',
        title: 'Ein- und Auspacken',
        alt: 'Hände in Handschuhen verpacken zerbrechliches Glas in einen Karton',
        paragraphs: [
          'Professionelle Verpackung Ihrer Wertsachen – mit der Sorgfalt, die sie verdienen. Unser Team verpackt und sichert Ihre Sachen so, dass sie bei Umzug und Transport bestens geschützt sind.',
          'Den Verpackungsservice bieten wir einzeln oder als Teil eines Umzugs bzw. einer Einlagerung an – inklusive Kommissionierung und Versandvorbereitung.',
        ],
        points: [
          { k: 'Verpacken', v: 'Schonendes Verpacken von Zerbrechlichem und Möbeln.' },
          { k: 'Sicherung', v: 'Schutz Ihres Eigentums während des gesamten Transports.' },
          { k: 'Auspacken', v: 'Am neuen Ort packen wir auch alles wieder aus.' },
        ],
      },
      {
        id: 'skladovani',
        title: 'Lagerung nach Maß',
        alt: 'Modernes Lager mit Hochregalen und einem Mitarbeiter',
        paragraphs: [
          'Wir bieten flexible Lagerlösungen mit moderner Sicherheitstechnik für die kurz- und langfristige Einlagerung. Unsere Lagerflächen eignen sich für Großunternehmen, kleine Betriebe und Privatpersonen.',
          'Darüber hinaus übernehmen wir Leistungen, die Ihre Lieferkette vereinfachen: Verpackung, Kommissionierung, Versandvorbereitung und Transporte zwischen Lagern und Distributionszentren. Unsere Lösungen wachsen mit Ihrem Unternehmen und passen sich veränderten Anforderungen an.',
        ],
        points: [
          { k: 'Dauer', v: 'Kurz- und langfristige Einlagerung.' },
          { k: 'Sicherheit', v: 'Moderne Sicherung der Lagerflächen.' },
          { k: 'Logistik', v: 'Kommissionierung, Versandvorbereitung und Transporte zwischen Lagern.' },
        ],
      },
      {
        id: 'vozidla',
        title: 'Fahrzeugimport & -export',
        alt: 'Pkw fahren im Hafen auf ein Schiff',
        paragraphs: [
          'Wir bieten umfassende Dienstleistungen rund um den weltweiten Import und Export von Fahrzeugen. Unser Expertenteam ist auf den internationalen Fahrzeughandel spezialisiert – vom Pkw bis zum schweren Lkw. Jedes Detail des Transports steuern wir so, dass Ihr Fahrzeug in einwandfreiem Zustand am Ziel ankommt.',
          'Komplexe und sich ständig ändernde Zollvorschriften, Steuern und die Logistik der internationalen Seefracht können schnell überfordern – diese Herausforderungen lösen wir für Sie, reibungslos und stressfrei.',
          'Unsere oberste Priorität: Ihr Fahrzeug pünktlich und sicher zu liefern. Wir achten auf die Details, die andere oft übersehen.',
        ],
        points: [
          { k: 'Fahrzeuge', v: 'Vom Pkw bis zum schweren Lkw.' },
          { k: 'Zoll', v: 'Zollvorschriften und Steuern erledigen wir für Sie.' },
          { k: 'Transport', v: 'Internationale Verschiffung von Fahrzeugen.' },
        ],
      },
    ],
    faq: [
      { q: 'Was umfasst die Disposition genau?', a: 'Planung und Optimierung von Touren, Verteilung der Aufträge auf Fahrer und Fahrzeuge, Sendungsverfolgung in Echtzeit und Lösung von Änderungen unterwegs. Die Disposition ist rund um die Uhr besetzt.' },
      { q: 'Können Sie die Verwaltung einer ganzen Firma übernehmen?', a: 'Ja, ganz oder teilweise: Dokumente, Verträge, Meldungen, Nachweise und Rechnungswesen. Den Umfang stimmen wir nach Ihrem Bedarf ab.' },
      { q: 'Übersetzen Sie auch andere Sprachen als Deutsch?', a: 'Schwerpunkt ist Tschechisch ↔ Deutsch. Weitere Sprachen nach Absprache.' },
      { q: 'Bieten Sie auch Verpackungsservice an?', a: 'Ja. Unser Team verpackt Ihre Sachen sorgfältig und sichert sie, damit sie bei Transport und Umzug geschützt sind.' },
      { q: 'Wie lange dauert die Zustellung?', a: 'Das hängt von Entfernung und gewählter Leistung ab. Meist stellen wir innerhalb von 1–2 Werktagen zu.' },
      { q: 'Haben Sie einen eigenen Fuhrpark?', a: 'Ja – Lkw und Spezialfahrzeuge, regelmäßig geprüft und gewartet.' },
    ],
  },

  notFound: {
    label: 'Fehler 404',
    title: 'Diese Seite haben wir nicht gefunden',
    text: 'Der Link ist möglicherweise veraltet oder enthält einen Tippfehler. Weiter geht es zur Startseite oder zur Übersicht unserer Leistungen.',
    home: 'Zur Startseite',
    services: 'Unsere Leistungen',
  },

  sitemapPage: {
    label: 'Seitenübersicht',
    title: 'Alle Seiten auf einen Blick',
    text: 'Schneller Überblick über die Website von TS Transport. Wählen Sie eine Seite oder direkt einen Bereich.',
    pagesLabel: 'Seiten',
    pagesTitle: 'Inhalt der Website',
    sectionsAria: 'Bereiche der Seite',
    languagesLabel: 'Sprachversionen',
    xmlLabel: 'Für Suchmaschinen',
    xmlText: 'Maschinenlesbare Sitemap im XML-Format (Google, Bing, Seznam).',
  },

  schema: {
    description:
      'Dispositionsdienste, Logistik und Verwaltung für Firmen und Spediteure: Tourenplanung, Fahrerkoordination, Rechnungswesen, Übersetzen und Dolmetschen Tschechisch ↔ Deutsch. Zusätzlich Transport, Umzug, Lagerung und Fahrzeugimport/-export. Teplice, 24/7.',
    catalog: 'Leistungen von TS Transport',
  },
};

export default de;
