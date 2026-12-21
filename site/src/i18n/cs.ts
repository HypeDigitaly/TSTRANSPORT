/**
 * Čeština (výchozí jazyk). Texty z finálního designu A2 „řídící centrum“ (Designs/v2/A2-zhustena.html)
 * a SEO analýzy (Designs/v2/SEO-analyza.md): dispečink, logistika a administrativa v nadpisech.
 * de.ts a en.ts musí mít přesně stejnou strukturu (typ Dict).
 */
const cs = {
  locale: 'cs',
  htmlLang: 'cs',
  ogLocale: 'cs_CZ',

  meta: {
    home: {
      title: 'Dispečink, logistika a administrativa Teplice | TS Transport',
      description:
        'Dispečerské služby, logistika a administrativa pro firmy a dopravce. Plánování tras, koordinace řidičů, fakturace a překlady čeština ↔ němčina. Teplice, nonstop 24/7.',
    },
    services: {
      title: 'Dispečerské služby, logistika a administrativa | TS Transport',
      description:
        'Dispečink a plánování tras, koordinace řidičů, administrativa, fakturace, překlady a tlumočení čeština ↔ němčina. K tomu přeprava, stěhování, skladování a dovoz vozidel.',
    },
    sitemap: {
      title: 'Mapa stránek | TS Transport',
      description:
        'Přehled všech stránek a sekcí webu TS Transport: dispečink, logistika, administrativa, překlady a doplňkové služby – česky, německy i anglicky.',
    },
    notFound: {
      title: 'Stránka nenalezena (404) | TS Transport',
      description: 'Požadovaná stránka neexistuje. Pokračujte na úvod nebo na přehled služeb TS Transport.',
    },
  },

  skip: 'Přeskočit na obsah',
  logoAlt: 'Logo T&S Transport s.r.o.',
  brand: {
    sub: 'Dispečink · CZ ↔ DE',
    footerSub: 'Dispečink · Administrativa · Překlady',
  },
  /** Telefon, jak ho čtou zákazníci v dané zemi */
  phoneDisplay: '+420 608 764 854',

  nav: {
    home: 'Úvod',
    services: 'Služby',
    howWeWork: 'Jak pracujeme',
    faq: 'FAQ',
    contact: 'Kontakt',
    mainAria: 'Hlavní navigace',
    mobileAria: 'Mobilní navigace',
  },

  header: {
    logoAriaHome: 'TS Transport – úvod',
    logoAriaOther: 'TS Transport – na úvodní stránku',
    contactAria: 'Přejít na kontakt',
    menuOpen: 'Otevřít menu',
    menuClose: 'Zavřít menu',
    langAria: 'Jazyk webu',
    mnavNote: 'Nonstop dispečink · Teplice',
  },

  hero: {
    eyebrow: ['T&S Transport', 'Teplice', 'CZ ↔ DE'],
    lines: ['Dispečink, logistika', 'a administrativa.'],
    accent: 'Nonstop 24/7.',
    sub: 'Plánujeme trasy, řídíme řidiče a vyřizujeme doklady i komunikaci s partnery v Německu. Všechno na jednom telefonu.',
    ctaPrimary: 'Nezávazně poptat',
    ctaSecondary: 'Naše služby',
    telemetry: {
      opsK: 'Provoz',
      opsV: 'Nonstop 24/7',
      langK: 'Jazyky',
      langV: 'Čeština ↔ Němčina',
      seatK: 'Sídlo',
      seatV: 'Teplice, CZ',
      phoneK: 'Dispečink',
    },
  },

  core: {
    kicker: 'Služby',
    title: 'Dispečink a logistika.',
    titleEm: 'Administrativa a překlady.',
    tag: 'Hlavní služba',
    panes: [
      {
        id: 'dispecink',
        no: '01',
        badge: 'Nonstop',
        title: 'Dispečerské služby a logistika',
        text: 'Naše společnost se specializuje na dispečerské služby, plánování a optimalizaci přepravních tras, koordinaci řidičů a efektivní řízení každodenních logistických procesů.',
        more: [
          'Převezmeme dispečink za vás: plánujeme trasy a termíny, rozdělujeme zakázky mezi řidiče a vozidla a průběžně hlídáme, kde se zásilka nachází. Když se něco změní, řešíme to hned a dáme vám vědět.',
          'Dispečink běží nonstop, ve dne i v noci, o víkendech i svátcích. Řidiči i zákazníci mají jedno číslo, na kterém se vždy někdo ozve.',
        ],
        ticks: [
          { n: '24/7', b: 'Nonstop', t: ' ve dne i v noci' },
          { n: 'GPS', b: 'Sledování zásilek', t: ' v reálném čase' },
          { n: 'FLT', b: 'Vlastní vozový park', t: ', pravidelně kontrolovaný' },
        ],
        cta: 'Poptat dispečink',
        alt: 'Dispečer se sluchátky u tří monitorů s mapou Evropy, trasou a stavem vozidel',
        live: 'Dispečink online',
      },
      {
        id: 'administrativa',
        no: '02',
        badge: 'CZ ↔ DE',
        title: 'Administrativa, překlady a tlumočení',
        text: 'Překladatelské a tlumočnické služby, zajištění administrativy a podpora komunikace pro české i zahraniční společnosti.',
        more: [
          'Vyřídíme dokumenty, smlouvy, hlášení a evidenci. Zpracujeme a zkontrolujeme faktury a připravíme přehledy, abyste měli čísla pod kontrolou.',
          'Překládáme a tlumočíme mezi češtinou a němčinou, další jazyky po domluvě. Pomůžeme s komunikací s úřady, partnery i zákazníky v Německu.',
        ],
        ticks: [
          { n: 'CZ↔DE', b: 'Překlady a tlumočení', t: ', další jazyky po domluvě' },
          { n: 'DOC', b: 'Dokumenty', t: ', smlouvy, hlášení a evidence' },
          { n: 'FAK', b: 'Fakturace', t: ': zpracování, kontrola, reporting' },
        ],
        cta: 'Poptat překlad či administrativu',
        alt: 'Šanony s popisky Dispečerské služby, Logistická koordinace, Překlady a tlumočení, Administrativa, Fakturace a Podpora pro firmy vedle notebooku s logem T&S Transport a knih s nápisem CZ ↔ DE',
        live: '',
      },
    ],
    extrasTitle: 'Doplňkové logistické služby',
    extras: [
      { id: 'preprava', title: 'Přeprava', text: 'Lokálně i do zahraničí, většinou do 1–2 dnů.', alt: 'Přeprava a doručování zásilek' },
      { id: 'stehovani', title: 'Stěhování', text: 'Domácnosti, firmy i kanceláře.', alt: 'Stěhování domácnosti' },
      { id: 'baleni', title: 'Balení', text: 'Zabalíme a zabezpečíme na cestu.', alt: 'Pečlivé balení věcí před přepravou' },
      { id: 'skladovani', title: 'Skladování', text: 'Krátkodobě i dlouhodobě, s kompletací zásilek.', alt: 'Skladování a logistika ve skladu' },
      { id: 'vozidla', title: 'Import / export vozidel', text: 'Včetně celních předpisů a lodní dopravy.', alt: 'Import a export vozidel' },
    ],
    detailLink: 'Více o službě',
  },

  globe: {
    kicker: 'Dispečink Teplice → Evropa',
    title: 'Dispečink a logistika po celé Evropě.',
    titleL2: 'Administrativa česky i německy.',
    lead: 'Z dispečinku v Teplicích řídíme řidiče na trasách po Evropě. Administrativu, fakturaci i překlady pro partnery v Česku a Německu vyřídíme za vás.',
    tagL: ['Dispečink', 'Teplice'],
    tagR: ['Administrativa', 'CZ ↔ DE'],
  },

  steps: {
    kicker: 'Jak pracujeme',
    title: 'Jak funguje dispečink:',
    titleEm: 'od poptávky po doklady.',
    stepLabel: 'Krok',
    items: [
      { n: '01', tag: 'Start', title: 'Poptávka', text: 'Zavoláte nebo napíšete, co potřebujete přepravit, naplánovat či vyřídit.', alt: 'Zákazník telefonuje s dispečinkem a zadává poptávku' },
      { n: '02', tag: 'Plán', title: 'Plán trasy', text: 'Navrhneme optimální trasu, termíny a kapacity.', alt: 'Dispečer ukazuje na velké mapě Evropy plánovanou trasu' },
      { n: '03', tag: 'Řízení', title: 'Koordinace', text: 'Dispečink řídí řidiče a vozidla a hlídá průběh v reálném čase.', alt: 'Koordinace řidičů a vozidel z dispečinku' },
      { n: '04', tag: 'Cíl', title: 'Doručení a doklady', text: 'Zásilka je na místě, dokumenty, faktury a překlady vyřízené.', alt: 'Předání zásilky v cíli' },
    ],
  },

  faq: {
    kicker: 'Časté dotazy',
    title: 'Časté dotazy k',
    titleEm: 'dispečinku a administrativě.',
    text: 'Nenašli jste odpověď? Dispečink je na telefonu nonstop.',
    cta: 'Zeptat se dispečinku',
    items: [
      { q: 'Pro koho pracujete?', a: 'Pro dopravce, spediční a logistické firmy i další české a zahraniční společnosti, které potřebují dispečink, administrativu nebo komunikaci s partnery v Německu.' },
      { q: 'Jak rychle se ozvete?', a: 'Dispečink je na telefonu nonstop, ve dne i v noci. Na e-maily odpovídáme co nejdřív.' },
      { q: 'Jak vám pošlu dokumenty k překladu?', a: 'Stačí je poslat e-mailem na tstransport@post.cz. Ozveme se s termínem a cenou.' },
      { q: 'Kolik to stojí?', a: 'Podle rozsahu. U přepravy a stěhování rozhoduje vzdálenost a množství věcí. Přesnou nabídku vám připravíme po krátkém hovoru.' },
    ],
  },

  cta: {
    kicker: 'Linka dispečinku · nonstop',
    pre: 'Nonstop dispečink:',
    text: 'Pro přesnou nabídku nám zavolejte nebo napište, co potřebujete naplánovat, přepravit či vyřídit.',
    call: 'Zavolat dispečink',
    mail: 'Napsat e-mail',
  },

  footer: {
    about: 'Dispečerské služby, administrativa a překlady čeština ↔ němčina. Přeprava, stěhování a skladování jako doplňkové služby.',
    contactTitle: 'Kontakt',
    nonstop: 'nonstop',
    companyTitle: 'Firemní údaje',
    firmK: 'Firma',
    icoK: 'IČO',
    dicK: 'DIČ',
    registryK: 'OR',
    /** {file} se doplní z data/site.ts */
    registry: 'Krajský soud v Ústí nad Labem, {file}',
    navTitle: 'Navigace',
    navAria: 'Navigace v patičce',
    rights: 'Všechna práva vyhrazena',
    sitemap: 'Mapa stránek',
    backTop: 'TS Transport – zpět nahoru',
  },

  servicesPage: {
    hero: {
      breadcrumbAria: 'Drobečková navigace',
      kicker: 'Služby · Teplice · CZ ↔ DE',
      title: 'Dispečerské služby, logistika',
      titleEm: 'a administrativa.',
      text: 'Dispečink, plánování tras a koordinace řidičů. Administrativa, fakturace, překlady a tlumočení mezi češtinou a němčinou. A k tomu přeprava, stěhování, balení, skladování a dovoz vozidel.',
      alt: 'Dispečer u monitorů s mapou Evropy a plánovanými trasami',
    },
    main: {
      kicker: 'Hlavní služby',
      title: 'Dispečink a logistika.',
      titleEm: 'Administrativa a překlady.',
    },
    extras: {
      kicker: 'Doplňkové služby',
      title: 'Doplňkové logistické služby:',
      titleEm: 'přeprava, stěhování, skladování.',
      indexAria: 'Přehled doplňkových služeb',
    },
    /** Detail doplňkových služeb 01–05 (ID se nemění: vedou na ně přesměrování ze starého webu) */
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
    faq: [
      { q: 'Co přesně dispečink zahrnuje?', a: 'Plánování a optimalizaci tras, rozdělení zakázek mezi řidiče a vozidla, sledování zásilek v reálném čase a řešení změn za jízdy. Dispečink běží nonstop.' },
      { q: 'Můžete převzít administrativu celé firmy?', a: 'Ano, celou nebo jen část: dokumenty, smlouvy, hlášení, evidenci a fakturaci. Rozsah domluvíme podle toho, co potřebujete.' },
      { q: 'Překládáte i jiné jazyky než němčinu?', a: 'Hlavní je čeština ↔ němčina. Další jazyky zajistíme po domluvě.' },
      { q: 'Nabízíte také balicí služby?', a: 'Ano. Náš tým pečlivě zabalí vaše věci a zabezpečí je tak, aby byly během přepravy i stěhování chráněny.' },
      { q: 'Za jak dlouho dorazí zásilka?', a: 'Záleží na vzdálenosti a zvolené službě. Většinou doručujeme do 1–2 pracovních dnů.' },
      { q: 'Máte i vlastní vozový park?', a: 'Ano – nákladní vozy i speciální vozidla, pravidelně kontrolovaná a udržovaná.' },
    ],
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
      'Dispečerské služby, logistika a administrativa pro firmy a dopravce: plánování tras, koordinace řidičů, fakturace, překlady a tlumočení čeština ↔ němčina. Doplňkově přeprava, stěhování, skladování a import / export vozidel. Teplice, nonstop 24/7.',
    catalog: 'Služby TS Transport',
  },
};

export type Dict = typeof cs;
export default cs as Dict;
