/**
 * Čeština (výchozí jazyk). Texty DOSLOVA z finálního designu
 * (Designs/TS-Transport-final.dc.html a TS-Transport-final-Sluzby.dc.html).
 * de.ts a en.ts musí mít přesně stejnou strukturu (typ Dict).
 */
const cs = {
  locale: 'cs',
  htmlLang: 'cs',
  ogLocale: 'cs_CZ',

  meta: {
    home: {
      title: 'Stěhování a přeprava Teplice, nonstop 24/7 | TS Transport',
      description:
        'Stěhování bytů i firem, přeprava po Česku i do Německa, balení, skladování a dovoz vozidel. TS Transport Teplice – volejte nonstop 608 764 854.',
    },
    services: {
      title: 'Přeprava, stěhování, skladování a dovoz aut | TS Transport',
      description:
        'Pozemní, námořní i letecká přeprava, stěhování domácností a firem, balení, skladování na míru a import / export vozidel. TS Transport Teplice, 24/7.',
    },
    sitemap: {
      title: 'Mapa stránek | TS Transport',
      description: 'Přehled všech stránek a sekcí webu TS Transport: přeprava, stěhování, balení, skladování a import / export vozidel – česky, německy i anglicky.',
    },
    notFound: {
      title: 'Stránka nenalezena (404) | TS Transport',
      description: 'Požadovaná stránka neexistuje. Pokračujte na úvod nebo na přehled služeb TS Transport.',
    },
  },

  /** Telefon tak, jak se zobrazuje v hero headeru a v CTA. CZ lokálně, DE/EN mezinárodně. */
  phone: {
    header: '24/7 · 608 764 854',
    cta: '608 764 854',
    footer: '+420 608 764 854',
  },
  /** Štítek jazyka podpory u telefonu. V češtině se nezobrazuje. */
  supportLang: '',

  logoAlt: 'T&S Transport s.r.o.',

  nav: {
    home: 'Úvod',
    services: 'Služby',
    howWeWork: 'Jak pracujeme',
    faq: 'Dotazy',
    contact: 'Kontakt',
  },

  header: {
    logoAriaHome: 'TS Transport — úvod',
    logoAriaOther: 'TS Transport — úvodní stránka',
    mainNavAria: 'Hlavní navigace',
    cta: 'Kontaktujte nás',
    call: 'Zavolat',
    menuOpen: 'Otevřít menu',
    menuClose: 'Zavřít menu',
    menuTitle: 'Menu',
    langSwitcherAria: 'Vybrat jazyk',
  },

  /** Sdílené popisky tlačítek */
  actions: {
    call: 'Zavolat',
    callNonstop: 'Zavolat 24/7',
    writeEmail: 'Napsat e-mail',
    moreAboutService: 'Více o službě',
    ourServices: 'Naše služby',
  },

  /** Pět služeb – sdílené ID, názvy a podpisy (Úvod) */
  services: [
    {
      id: 'preprava',
      n: '01',
      title: 'Přeprava a doručování',
      line: 'Lokální i mezinárodní přeprava zásilek. Většinou doručujeme do 1–2 pracovních dnů.',
      alt: 'Bílá dodávka na silnici v krajině',
    },
    {
      id: 'stehovani',
      n: '02',
      title: 'Stěhování',
      line: 'Domácnosti, firmy i kanceláře – od pečlivého zabalení až po přepravu na nové místo.',
      alt: 'Stěhováci nesou pohovku do bytu',
    },
    {
      id: 'baleni',
      n: '03',
      title: 'Balení a rozbalování',
      line: 'Vaše věci pečlivě zabalíme a zabezpečíme, aby byly během přepravy chráněny – a na místě je i rozbalíme.',
      alt: 'Stěhováci balí vybavení kanceláře',
    },
    {
      id: 'skladovani',
      n: '04',
      title: 'Skladování a logistika',
      line: 'Krátkodobé i dlouhodobé skladování s moderním zabezpečením, kompletace a příprava zásilek.',
      alt: 'Moderní sklad s vysokými regály',
    },
    {
      id: 'vozidla',
      n: '05',
      title: 'Import / export vozidel',
      line: 'Od osobních vozů po těžké nákladní – celní předpisy i lodní dopravu vyřídíme za vás.',
      alt: 'Auta najíždějí na loď v přístavu',
    },
  ],

  home: {
    hero: {
      eyebrow: 'Doprava bez hranic',
      title: 'Vaše zásilky v nejlepších rukou. Přesně, rychle, bezpečně.',
      videoAlt: 'Dodávky a kamiony TS Transport v denním provozu',
    },
    statement: {
      label: 'Pozemní · námořní · letecká přeprava',
      lead: 'Rychle a spolehlivě.',
      rest: 'V Česku i po celém světě.',
      text: 'Přepravu i stěhování přizpůsobíme vašim potřebám – ať jde o pár kilometrů, nebo o druhý konec světa.',
    },
    /** „Služba 01 / 05“ */
    serviceCounter: 'Služba',
    /** Sekce Služby pod hero: vrstvené karty (ServicesStack.astro) */
    servicesStack: {
      title: 'Kompletní logistika pod jednou střechou.',
      listAria: 'Přehled služeb',
    },
    steps: {
      label: 'Jak pracujeme',
      title: 'Čtyři kroky od telefonátu ke dveřím',
      items: [
        { n: '01', title: 'Kontakt zákazníkem', text: 'Spojte se s námi a zjistěte, jak vám můžeme pomoci.', alt: 'Dispečer s headsetem' },
        { n: '02', title: 'Rezervace přepravy', text: 'Jednoduché a rychlé rezervace, přesně na míru vašim potřebám.', alt: 'Koordinátor s tabletem u kamionu' },
        { n: '03', title: 'Zabalení', text: 'Profesionální balení vašich cenností s pečlivostí, kterou si zaslouží.', alt: 'Tým balí krabice' },
        { n: '04', title: 'Přeprava / Doručení', text: 'Bezpečně a efektivně – od dveří ke dveřím.', alt: 'Předání krabice rodině u domu' },
      ],
    },
    feats: {
      title: 'Víc než doprava. Profesionální partner pro bezstarostnou spolupráci.',
      items: [
        { title: 'Vlastní vozový park', text: 'Nákladní vozy a speciální vozidla, pravidelně kontrolovaná a udržovaná.', alt: 'Řada bílých dodávek a kamionů na dvoře' },
        { title: 'Sledování zásilek', text: 'Moderní sledování zásilek a inovativní technologie.', alt: 'Skenování balíku na pásu' },
        { title: 'Pojištění a péče', text: 'Pojištění pro případné škody či ztráty, abyste měli klid.', alt: 'Upevnění zabalené matrace v dodávce' },
        { title: 'Ekologie', text: 'Dbáme na ekologickou udržitelnost a šetrná řešení.', alt: 'Elektrická dodávka u nabíječky' },
        { title: 'Nonstop 24/7', text: 'Jsme k zastižení ve dne i v noci – zavolejte kdykoli.', alt: 'Usměvavý řidič v kabině dodávky' },
        { title: 'Individuální přístup', text: 'Každé zakázce přizpůsobíme řešení – pro firmy i domácnosti.', alt: 'Podání ruky ve skladu' },
      ],
    },
    reviews: {
      label: 'Recenze našich spokojených klientů',
      title: 'Věříme v tvrdou práci a nešetříme úsilím. Majetek klientů přepravujeme bezpečně a s respektem.',
      items: [
        {
          quote:
            '„TS Transport překonal naše očekávání! Jsou rychlí, profesionální a velmi pozorní ke každému detailu. Stěhování bylo bez stresu a komunikace s týmem byla naprosto skvělá.“',
          author: 'Jan Novák · Praha',
        },
        {
          quote:
            '„Nemohu si představit lepší stěhovací zážitek! TS Transport nám pomohl s mezinárodním stěhováním. Šetrně zabalili a přepravili naše cennosti a zajistili hladký průběh celého procesu.“',
          author: 'Lukas Müller · Leipzig',
        },
      ],
      note: 'Recenze jsme obdrželi přímo od našich zákazníků, jejich pravost neověřujeme.',
    },
    faq: [
      { q: 'Kolik stojí přeprava / stěhování?', a: 'Cena závisí na vzdálenosti, množství a velikosti přepravovaných položek a dalších faktorech. Pro přesnou nabídku nás kontaktujte s detaily vašeho stěhování.' },
      { q: 'Jaký užíváte systém přepravy?', a: 'Kombinaci pozemní, námořní a letecké přepravy. Volba závisí na vašich potřebách, termínech a destinaci.' },
      { q: 'Nabízíte také balicí služby?', a: 'Ano. Náš tým pečlivě zabalí vaše věci a zabezpečí je tak, aby byly během stěhování chráněny.' },
      { q: 'Za jak dlouho mi dorazí balíček?', a: 'Záleží na vzdálenosti a zvolené službě. Většinou však doručujeme do 1–2 pracovních dnů.' },
      { q: 'Máte i vlastní vozový park?', a: 'Ano – nákladní vozy i speciální vozidla, pravidelně kontrolovaná a udržovaná pro bezpečnou a spolehlivou přepravu.' },
    ],
  },

  servicesPage: {
    hero: {
      breadcrumbAria: 'Drobečková navigace',
      title: 'Komplexní logistické řešení',
      text: 'Přeprava, stěhování, balení, skladování i import a export vozidel – s individuálním přístupem ke každému klientovi.',
      alt: 'Kamion s nadrozměrným nákladem na dálnici',
    },
    intro: {
      label: 'TS Transport',
      text: 'Jsme váš partner v oblasti komplexních logistických řešení: pozemní, námořní a letecká přeprava balíčků, profesionální stěhování, flexibilní skladování a moderní sledování zásilek. Zaměřujeme se na individuální přístup, ekologickou udržitelnost a inovativní technologie.',
      indexAria: 'Přehled služeb',
    },
    /** Detail služeb v pořadí 01–05 (ID stejná jako `services`) */
    details: [
      {
        id: 'preprava',
        title: 'Rychlá a spolehlivá přeprava',
        alt: 'Bílá dodávka TS Transport na silnici v krajině',
        paragraphs: [
          'Pozemní, námořní a letecká přeprava: nabízíme širokou škálu možností pro rychlou a spolehlivou dopravu balíčků po celém světě. Optimální řešení najdeme pro každou zásilku – ať jde o malý balíček, nebo velkou nákladní přepravu.',
          'Klademe důraz na pružnost a efektivitu. Balíčky většinou doručujeme do 1–2 pracovních dnů.',
        ],
        points: [
          { k: 'Kamionem', v: 'Ideální pro kratší vzdálenosti a nižší náklady.' },
          { k: 'Vlakem', v: 'Železniční přeprava nákladu – spolehlivě a úsporně.' },
          { k: 'Po moři', v: 'Ekonomické řešení pro velké objemy s předními námořními dopravci.' },
          { k: 'Letecky', v: 'Rychlé doručení časově citlivých zásilek do téměř každého koutu světa.' },
        ],
      },
      {
        id: 'stehovani',
        title: 'Profesionální stěhovací služby',
        alt: 'Stěhováci nesou pohovku do nového bytu',
        paragraphs: [
          'Nabízíme bezpečné a efektivní stěhování jak pro firmy, tak pro jednotlivce. Naše týmy zkušených stěhovacích specialistů se postarají o všechny aspekty stěhování – od pečlivého zabalení vašeho majetku až po jeho uskladnění a přepravu.',
          'Všechny stěhovací služby zajišťujeme moderními vozidly a vybavením, které splňují nejvyšší bezpečnostní standardy. Nabízíme i pojištění pro případné škody či ztráty, abyste měli při stěhování klid.',
        ],
        points: [
          { k: 'Domácnosti', v: 'Byty i domy, lokálně i mezinárodně.' },
          { k: 'Firmy', v: 'Firemní a kancelářské stěhování.' },
          { k: 'Pojištění', v: 'Krytí případných škod či ztrát majetku.' },
        ],
      },
      {
        id: 'baleni',
        title: 'Balení a rozbalování',
        alt: 'Ruce v rukavicích balí křehké sklo do krabice',
        paragraphs: [
          'Profesionální balení vašich cenností s pečlivostí, kterou si zaslouží. Náš tým vaše věci pečlivě zabalí a zabezpečí tak, aby byly během stěhování i přepravy chráněny.',
          'Balení nabízíme samostatně i jako součást stěhování nebo skladování – včetně kompletace a přípravy zásilek.',
        ],
        points: [
          { k: 'Balení', v: 'Šetrné zabalení křehkých věcí i nábytku.' },
          { k: 'Zabezpečení', v: 'Ochrana majetku po celou dobu přepravy.' },
          { k: 'Rozbalení', v: 'Na novém místě vše i rozbalíme.' },
        ],
      },
      {
        id: 'skladovani',
        title: 'Skladování na míru',
        alt: 'Moderní sklad s vysokými regály a pracovníkem',
        paragraphs: [
          'Poskytujeme flexibilní skladovací řešení s moderním zabezpečením pro krátkodobé i dlouhodobé uskladnění. Skladovací prostory vyhoví velkým firmám, malým podnikům i jednotlivcům.',
          'Nabízíme i služby, které zjednodušují logistický řetězec: balení, kompletaci, přípravu zásilek či přepravu mezi sklady a distribučními centry. Řešení přizpůsobíme růstu vašeho podnikání i měnícím se potřebám.',
        ],
        points: [
          { k: 'Doba', v: 'Krátkodobé i dlouhodobé uskladnění.' },
          { k: 'Bezpečí', v: 'Moderní zabezpečení skladovacích prostor.' },
          { k: 'Logistika', v: 'Kompletace, příprava zásilek a přeprava mezi sklady.' },
        ],
      },
      {
        id: 'vozidla',
        title: 'Import / export vozidel',
        alt: 'Osobní auta najíždějí na loď v přístavu',
        paragraphs: [
          'Poskytujeme komplexní služby importu a exportu vozidel na globální úrovni. Náš tým odborníků se specializuje na mezinárodní obchod s automobily – od osobních vozů až po těžké nákladní. Každý detail přepravy řídíme tak, aby vozidlo dorazilo do cíle v bezvadném stavu.',
          'Složité a měnící se celní předpisy, daně a logistika mezinárodní lodní dopravy mohou působit obtížně – tyto výzvy vyřešíme za vás, hladce a bez stresu.',
          'Naší nejvyšší prioritou je dodat vozidlo včas a bezpečně. Soustředíme se na detaily, které ostatní často přehlížejí.',
        ],
        points: [
          { k: 'Vozidla', v: 'Od osobních aut po těžké nákladní vozy.' },
          { k: 'Clo', v: 'Celní předpisy a daně vyřídíme za vás.' },
          { k: 'Doprava', v: 'Mezinárodní lodní přeprava vozidel.' },
        ],
      },
    ],
    steps: {
      label: 'Jak pracujeme',
      title: 'Čtyři kroky od telefonátu ke dveřím',
      items: [
        { n: '01', title: 'Kontakt zákazníkem', text: 'Spojte se s námi a zjistěte, jak vám můžeme pomoci.' },
        { n: '02', title: 'Rezervace přepravy', text: 'Jednoduché a rychlé rezervace, přesně na míru vašim potřebám.' },
        { n: '03', title: 'Zabalení', text: 'Profesionální balení vašich cenností s pečlivostí, kterou si zaslouží.' },
        { n: '04', title: 'Přeprava / Doručení', text: 'Bezpečně a efektivně – od dveří ke dveřím, bez zbytečných starostí.' },
      ],
    },
    faq: [
      { q: 'Kolik stojí přeprava / stěhování?', a: 'Cena závisí na vzdálenosti, množství a velikosti přepravovaných položek a dalších faktorech. Pro přesnou nabídku nás kontaktujte s detaily vašeho stěhování.' },
      { q: 'Jaký užíváte systém přepravy?', a: 'Kombinaci pozemní, námořní a letecké přepravy, abychom pro každou situaci poskytli nejefektivnější a nejrychlejší službu. Volba závisí na vašich potřebách, termínech a destinaci.' },
      { q: 'Nabízíte také balicí služby?', a: 'Ano. Náš tým pečlivě zabalí vaše věci a zabezpečí je tak, aby byly během stěhování chráněny.' },
      { q: 'Působíte i mezinárodně?', a: 'Ano, pracujeme i na mezinárodní úrovni. Pomůžeme vám s přepravou a stěhováním, ať se stěhujete po celém světě, nebo jen v rámci státu.' },
      { q: 'Za jak dlouho mi dorazí balíček?', a: 'Záleží na vzdálenosti a zvolené službě. Většinou však doručujeme do 1–2 pracovních dnů.' },
      { q: 'Máte i vlastní vozový park?', a: 'Ano – nákladní vozy i speciální vozidla pro různé stěhovací potřeby, pravidelně kontrolovaná a udržovaná.' },
    ],
  },

  faqSection: {
    label: 'Často kladené dotazy',
    title: 'Na co se nás ptáte',
  },

  cta: {
    label: 'Volejte 24/7',
    text: 'Pro přesnou nabídku nás kontaktujte s detaily vašeho stěhování nebo zásilky.',
    alt: 'Kamion na dálnici za soumraku',
  },

  footer: {
    hoursLabel: 'Otevírací doba',
    hours: 'Nonstop 24/7',
    seatLabel: 'Sídlo firmy',
    phoneLabel: 'Telefon',
    emailLabel: 'E-mail',
    rights: 'Všechna práva vyhrazena',
    claim: 'Vaše zásilky v nejlepších rukou',
    /** {ico} a {file} se doplní z data/site.ts */
    companyId: 'IČO {ico}',
    registry: 'Zapsaná v obchodním rejstříku vedeném Krajským soudem v Ústí nad Labem, spisová značka {file}',
    footerNavAria: 'Navigace v patičce',
    sitemap: 'Mapa stránek',
  },

  notFound: {
    label: 'Chyba 404',
    title: 'Tuto stránku jsme nenašli',
    text: 'Odkaz je možná zastaralý nebo obsahuje překlep. Pokračujte na úvodní stránku nebo na přehled služeb.',
    home: 'Na úvod',
    services: 'Naše služby',
  },

  sitemapPage: {
    label: 'Mapa stránek',
    title: 'Všechny stránky na jednom místě',
    text: 'Rychlý přehled webu TS Transport. Vyberte stránku nebo rovnou konkrétní sekci.',
    pagesLabel: 'Stránky',
    pagesTitle: 'Obsah webu',
    sectionsAria: 'Sekce stránky',
    languagesLabel: 'Jazykové verze',
    xmlLabel: 'Pro vyhledávače',
    xmlText: 'Strojově čitelná mapa stránek ve formátu XML (Google, Seznam, Bing).',
  },

  schema: {
    description:
      'Lokální i mezinárodní přeprava, stěhování domácností a firem, balení, skladování a import / export vozidel. Teplice, nonstop 24/7.',
  },
};

export type Dict = typeof cs;
export default cs as Dict;
