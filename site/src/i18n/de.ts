/**
 * Deutsch (Hauptmarkt). Struktur identisch mit cs.ts (Typ Dict).
 */
import type { Dict } from './cs';

const de: Dict = {
  locale: 'de',
  htmlLang: 'de',
  ogLocale: 'de_DE',

  meta: {
    home: {
      title: 'Umzug & Spedition Tschechien–Deutschland 24/7 | TS Transport',
      description:
        'Umzüge und Transporte zwischen Tschechien und Deutschland, Verpackung, Lagerung und Fahrzeugimport. TS Transport – 24/7 erreichbar, wir sprechen Deutsch.',
    },
    services: {
      title: 'Spedition, Umzug, Lagerung & Fahrzeugimport | TS Transport',
      description:
        'Land-, See- und Luftfracht, Privat- und Firmenumzüge, Verpackung, Lagerung nach Maß sowie Fahrzeugimport und -export. TS Transport aus Teplice – 24/7.',
    },
    sitemap: {
      title: 'Seitenübersicht | TS Transport',
      description: 'Alle Seiten von TS Transport im Überblick: Spedition, Umzug, Verpackung, Lagerung sowie Fahrzeugimport und -export – auf Deutsch, Tschechisch, Englisch.',
    },
    notFound: {
      title: 'Seite nicht gefunden (404) | TS Transport',
      description:
        'Die gewünschte Seite existiert leider nicht. Weiter zur Startseite oder zur Übersicht der Leistungen von TS Transport – Spedition, Umzug und Lagerung.',
    },
  },

  phone: {
    header: '24/7 · +420 608 764 854',
    cta: '+420 608 764 854',
    footer: '+420 608 764 854',
  },
  supportLang: 'Wir sprechen Deutsch',

  logoAlt: 'T&S Transport s.r.o.',

  nav: {
    home: 'Start',
    services: 'Leistungen',
    howWeWork: 'Ablauf',
    faq: 'FAQ',
    contact: 'Kontakt',
  },

  header: {
    logoAriaHome: 'TS Transport — Startseite',
    logoAriaOther: 'TS Transport — zur Startseite',
    mainNavAria: 'Hauptnavigation',
    cta: 'Kontakt aufnehmen',
    call: 'Anrufen',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    menuTitle: 'Menü',
    langSwitcherAria: 'Sprache wählen',
  },

  actions: {
    call: 'Anrufen',
    callNonstop: 'Anrufen 24/7',
    writeEmail: 'E-Mail schreiben',
    moreAboutService: 'Mehr erfahren',
    ourServices: 'Unsere Leistungen',
  },

  services: [
    {
      id: 'preprava',
      n: '01',
      title: 'Transport & Zustellung',
      line: 'Regionaler und internationaler Sendungstransport. Die Zustellung erfolgt meist innerhalb von 1–2 Werktagen.',
      alt: 'Weißer Transporter auf einer Landstraße',
    },
    {
      id: 'stehovani',
      n: '02',
      title: 'Umzüge',
      line: 'Privathaushalte, Firmen und Büros – vom sorgfältigen Verpacken bis zum Transport an den neuen Ort.',
      alt: 'Umzugshelfer tragen ein Sofa in eine Wohnung',
    },
    {
      id: 'baleni',
      n: '03',
      title: 'Ein- & Auspacken',
      line: 'Wir verpacken und sichern Ihre Sachen sorgfältig, damit sie beim Transport geschützt sind – und packen vor Ort auch wieder aus.',
      alt: 'Umzugshelfer verpacken Büroausstattung',
    },
    {
      id: 'skladovani',
      n: '04',
      title: 'Lagerung & Logistik',
      line: 'Kurz- und langfristige Lagerung mit moderner Sicherheitstechnik, Kommissionierung und Versandvorbereitung.',
      alt: 'Modernes Lager mit Hochregalen',
    },
    {
      id: 'vozidla',
      n: '05',
      title: 'Fahrzeugimport / -export',
      line: 'Vom Pkw bis zum schweren Lkw – Zollformalitäten und Verschiffung übernehmen wir für Sie.',
      alt: 'Autos fahren im Hafen auf ein Schiff',
    },
  ],

  home: {
    hero: {
      eyebrow: 'Transport ohne Grenzen',
      title: 'Ihre Sendungen in besten Händen. Pünktlich, schnell, sicher.',
      videoAlt: 'Transporter und Lkw von TS Transport im täglichen Einsatz',
    },
    statement: {
      label: 'Land · See · Luft',
      lead: 'Schnell und zuverlässig.',
      rest: 'In Tschechien, Deutschland und weltweit.',
      text: 'Transport und Umzug ganz nach Ihren Bedürfnissen – ob ein paar Kilometer oder ans andere Ende der Welt.',
    },
    serviceCounter: 'Leistung',
    servicesStack: {
      title: 'Komplette Logistik unter einem Dach.',
      listAria: 'Leistungsübersicht',
    },
    steps: {
      label: 'So arbeiten wir',
      title: 'Vier Schritte vom Anruf bis vor Ihre Tür',
      items: [
        { n: '01', title: 'Kontaktaufnahme', text: 'Melden Sie sich bei uns – wir zeigen Ihnen, wie wir helfen können.', alt: 'Disponent mit Headset' },
        { n: '02', title: 'Transport buchen', text: 'Einfach und schnell gebucht – genau auf Ihren Bedarf zugeschnitten.', alt: 'Koordinator mit Tablet neben einem Lkw' },
        { n: '03', title: 'Verpacken', text: 'Professionelle Verpackung Ihrer Wertsachen – mit der Sorgfalt, die sie verdienen.', alt: 'Team verpackt Umzugskartons' },
        { n: '04', title: 'Transport / Zustellung', text: 'Sicher und effizient – von Tür zu Tür.', alt: 'Übergabe eines Kartons an eine Familie vor dem Haus' },
      ],
    },
    feats: {
      title: 'Mehr als Transport. Ihr professioneller Partner für eine sorgenfreie Zusammenarbeit.',
      items: [
        { title: 'Eigener Fuhrpark', text: 'Lkw und Spezialfahrzeuge, regelmäßig geprüft und gewartet.', alt: 'Reihe weißer Transporter und Lkw auf dem Betriebshof' },
        { title: 'Sendungsverfolgung', text: 'Moderne Sendungsverfolgung und innovative Technologien.', alt: 'Scannen eines Pakets auf dem Förderband' },
        { title: 'Versichert & sorgfältig', text: 'Versicherungsschutz bei Schäden oder Verlust – damit Sie beruhigt sein können.', alt: 'Sicherung einer verpackten Matratze im Transporter' },
        { title: 'Umweltbewusst', text: 'Wir setzen auf ökologische Nachhaltigkeit und umweltschonende Lösungen.', alt: 'Elektrotransporter an der Ladesäule' },
        { title: 'Nonstop 24/7', text: 'Wir sind Tag und Nacht erreichbar – rufen Sie jederzeit an.', alt: 'Lächelnder Fahrer im Führerhaus eines Transporters' },
        { title: 'Individuelle Betreuung', text: 'Für jeden Auftrag die passende Lösung – für Unternehmen wie für Privatkunden.', alt: 'Handschlag im Lager' },
      ],
    },
    reviews: {
      label: 'Bewertungen unserer zufriedenen Kunden',
      title: 'Wir glauben an harte Arbeit und scheuen keine Mühe. Das Eigentum unserer Kunden transportieren wir sicher und mit Respekt.',
      items: [
        {
          quote:
            '„TS Transport hat unsere Erwartungen übertroffen! Schnell, professionell und mit viel Liebe zum Detail. Der Umzug verlief völlig stressfrei, und die Kommunikation mit dem Team war einfach hervorragend.“',
          author: 'Jan Novák · Prag',
        },
        {
          quote:
            '„Ein besseres Umzugserlebnis kann ich mir nicht vorstellen! TS Transport hat uns bei unserem internationalen Umzug unterstützt. Unsere Wertsachen wurden schonend verpackt und transportiert, und der gesamte Ablauf verlief reibungslos.“',
          author: 'Lukas Müller · Leipzig',
        },
      ],
      note: 'Die Bewertungen haben wir direkt von unseren Kunden erhalten; ihre Echtheit überprüfen wir nicht.',
    },
    faq: [
      { q: 'Was kostet ein Transport / Umzug?', a: 'Der Preis hängt von der Entfernung, der Menge und Größe der zu transportierenden Gegenstände sowie weiteren Faktoren ab. Für ein genaues Angebot kontaktieren Sie uns bitte mit den Details zu Ihrem Umzug.' },
      { q: 'Welche Transportarten nutzen Sie?', a: 'Eine Kombination aus Land-, See- und Luftfracht. Die Wahl hängt von Ihren Anforderungen, Terminen und dem Zielort ab.' },
      { q: 'Bieten Sie auch einen Verpackungsservice an?', a: 'Ja. Unser Team verpackt Ihre Sachen sorgfältig und sichert sie so, dass sie während des Umzugs geschützt sind.' },
      { q: 'Wie schnell kommt mein Paket an?', a: 'Das hängt von der Entfernung und dem gewählten Service ab. In der Regel stellen wir jedoch innerhalb von 1–2 Werktagen zu.' },
      { q: 'Haben Sie einen eigenen Fuhrpark?', a: 'Ja – Lkw und Spezialfahrzeuge, die regelmäßig geprüft und gewartet werden, für einen sicheren und zuverlässigen Transport.' },
    ],
  },

  servicesPage: {
    hero: {
      breadcrumbAria: 'Breadcrumb-Navigation',
      title: 'Logistiklösungen aus einer Hand',
      text: 'Transport, Umzug, Verpackung, Lagerung sowie Fahrzeugimport und -export – mit individueller Betreuung für jeden Kunden.',
      alt: 'Lkw mit übergroßer Ladung auf der Autobahn',
    },
    intro: {
      label: 'TS Transport',
      text: 'Wir sind Ihr Partner für umfassende Logistiklösungen: Paketversand per Land-, See- und Luftfracht, professionelle Umzüge, flexible Lagerung und moderne Sendungsverfolgung. Dabei setzen wir auf individuelle Betreuung, ökologische Nachhaltigkeit und innovative Technologien.',
      indexAria: 'Leistungsübersicht',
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
    steps: {
      label: 'So arbeiten wir',
      title: 'Vier Schritte vom Anruf bis vor Ihre Tür',
      items: [
        { n: '01', title: 'Kontaktaufnahme', text: 'Melden Sie sich bei uns – wir zeigen Ihnen, wie wir helfen können.' },
        { n: '02', title: 'Transport buchen', text: 'Einfach und schnell gebucht – genau auf Ihren Bedarf zugeschnitten.' },
        { n: '03', title: 'Verpacken', text: 'Professionelle Verpackung Ihrer Wertsachen – mit der Sorgfalt, die sie verdienen.' },
        { n: '04', title: 'Transport / Zustellung', text: 'Sicher und effizient – von Tür zu Tür, ganz ohne unnötige Sorgen.' },
      ],
    },
    faq: [
      { q: 'Was kostet ein Transport / Umzug?', a: 'Der Preis hängt von der Entfernung, der Menge und Größe der zu transportierenden Gegenstände sowie weiteren Faktoren ab. Für ein genaues Angebot kontaktieren Sie uns bitte mit den Details zu Ihrem Umzug.' },
      { q: 'Welche Transportarten nutzen Sie?', a: 'Eine Kombination aus Land-, See- und Luftfracht – so bieten wir in jeder Situation den effizientesten und schnellsten Service. Die Wahl hängt von Ihren Anforderungen, Terminen und dem Zielort ab.' },
      { q: 'Bieten Sie auch einen Verpackungsservice an?', a: 'Ja. Unser Team verpackt Ihre Sachen sorgfältig und sichert sie so, dass sie während des Umzugs geschützt sind.' },
      { q: 'Sind Sie auch international tätig?', a: 'Ja, wir arbeiten auch international. Wir unterstützen Sie bei Transport und Umzug – ob Sie um die halbe Welt ziehen oder nur innerhalb des Landes.' },
      { q: 'Wie schnell kommt mein Paket an?', a: 'Das hängt von der Entfernung und dem gewählten Service ab. In der Regel stellen wir jedoch innerhalb von 1–2 Werktagen zu.' },
      { q: 'Haben Sie einen eigenen Fuhrpark?', a: 'Ja – Lkw und Spezialfahrzeuge für unterschiedlichste Umzugsanforderungen, regelmäßig geprüft und gewartet.' },
    ],
  },

  faqSection: {
    label: 'Häufig gestellte Fragen',
    title: 'Was Sie uns oft fragen',
  },

  cta: {
    label: 'Rufen Sie an – 24/7',
    text: 'Für ein genaues Angebot kontaktieren Sie uns mit den Details zu Ihrem Umzug oder Ihrer Sendung.',
    alt: 'Lkw auf der Autobahn in der Abenddämmerung',
  },

  footer: {
    hoursLabel: 'Öffnungszeiten',
    hours: 'Rund um die Uhr · 24/7',
    seatLabel: 'Firmensitz',
    phoneLabel: 'Telefon',
    emailLabel: 'E-Mail',
    rights: 'Alle Rechte vorbehalten',
    claim: 'Ihre Sendungen in besten Händen',
    companyId: 'IČO (Firmen-ID) {ico}',
    registry: 'Eingetragen im Handelsregister beim Kreisgericht Ústí nad Labem, Aktenzeichen {file}',
    sitemap: 'Seitenübersicht',
    footerNavAria: 'Footer-Navigation',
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
      'Regionale und internationale Spedition, Umzüge für Privathaushalte und Firmen, Verpackung, Lagerung sowie Fahrzeugimport und -export. Teplice, 24/7 erreichbar.',
  },
};

export default de;
