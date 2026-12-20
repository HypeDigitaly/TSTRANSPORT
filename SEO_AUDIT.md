# SEO audit TS Transport (tstransport.cz)

Datum: 20. 12. 2026 · Rozsah: technické SEO, rychlost, klíčová slova, meta popisky, sdílení (OG), ikony, strukturovaná data, sitemap, AI vyhledávače.

## 1. Shrnutí

| Oblast | Před | Po |
|---|---|---|
| Lighthouse SEO | 100 | 100 |
| Lighthouse Přístupnost / Best Practices | 100 / 100 | 100 / 100 |
| **Kanonická doména** | ❌ canonical, hreflang, sitemap a og:url mířily na `www.`, které přesměrovává na `tstransport.cz` | ✅ vše na `https://tstransport.cz` |
| Náhled ve WhatsAppu | ❌ ve čtverci jen raketa, logo uříznuté | ✅ logo uprostřed (WhatsApp ořezává čtverec ze středu) |
| Favicona | ❌ celé logo s textem po obvodu → v 16–32 px nečitelné; apple-touch-icon průhledná (iOS dá černé pozadí) | ✅ monogram T v tmavém kruhu, čitelný na světlém i tmavém panelu |
| Title | ❌ úvod CZ 72 znaků (Google ořízne), klíčová slova až uprostřed | ✅ 22–60 znaků, klíčové slovo na začátku |
| Strukturovaná data | MovingCompany, FAQ, Breadcrumb | + WebSite (název webu ve výsledcích Google), WebPage, ContactPoint, katalog 5 služeb, propojení přes @id |
| Sitemap | XML bez čitelné verze, lastmod = datum buildu | XML + **čitelná HTML mapa stránek** ve 3 jazycích, lastmod = datum posledního commitu |
| AI vyhledávače | nic | `/llms.txt` (ChatGPT, Perplexity, Gemini, Claude) |

## 2. Co bylo opraveno

### 2.1 Kritické: doména s www vs. bez www
- Netlify má jako primární doménu `tstransport.cz` a `www` na ni přesměrovává (301).
- Web ale v `canonical`, `hreflang`, `sitemap.xml` i `og:url` uváděl `https://www.tstransport.cz`.
- Google by tak dostával protichůdné signály: canonical ukazuje na URL, která přesměrovává zpět.
- **Oprava:** `site` v `astro.config.mjs` a `company.url` → `https://tstransport.cz`. Poznámka v `netlify.toml`.

### 2.2 Náhled při sdílení (WhatsApp, Messenger, Facebook, LinkedIn, X)
- 6 nových obrázků 1200×630: úvod + služby × CZ/DE/EN (`site/public/og/`).
- Logo je uprostřed, takže je vidět i ve čtvercovém náhledu WhatsAppu a iMessage.
- Text pod logem je lokalizovaný s klíčovými slovy, dole telefon a doména.
- Každá stránka má vlastní obrázek, `og:image:type`, `secure_url`, `alt` a `twitter:image:alt`.
- URL má `?v=2`. Po změně obrázků zvýšit `OG_VERSION` v `BaseHead.astro`, jinak sítě drží starý náhled v cache.
- Generátor: `python scripts/make-og.py`.

### 2.3 Favicony a ikony
- Ze stávajícího loga je vyříznutý jen kruh s monogramem T, tahy jsou zesílené.
- Je v tmavém kruhu v barvě webu (#031e25). Text po obvodu se v malé velikosti přečíst nedá.
- Sada: `favicon.ico` (16/32/48), PNG 16/32/96 (Google chce násobek 48 px), `apple-touch-icon` 180 s plným pozadím, PWA 192/512 + maskable.
- Generátor: `python scripts/make-icons.py`.
- `site.webmanifest` doplněn o `id`, `start_url`, `lang`, `description` a maskable ikonu.

### 2.4 Title a description (klíčové slovo na začátku, délka pro Google)

| Stránka | Title | Znaků |
|---|---|---|
| CZ úvod | Stěhování a přeprava Teplice, nonstop 24/7 \| TS Transport | 57 |
| CZ služby | Přeprava, stěhování, skladování a dovoz aut \| TS Transport | 58 |
| DE úvod | Umzug & Spedition Tschechien–Deutschland 24/7 \| TS Transport | 60 |
| DE služby | Spedition, Umzug, Lagerung & Fahrzeugimport \| TS Transport | 58 |
| EN úvod | Removals & Freight Czech Republic, 24/7 \| TS Transport | 54 |
| EN služby | Freight, Removals, Storage & Vehicle Import \| TS Transport | 58 |

Description mají 143–157 znaků. Obsahují službu, region (Teplice / ČR ↔ DE) a výzvu k akci s telefonem.

### 2.5 Další technické úpravy
- `robots` meta: `max-image-preview:large` (velké obrázky v Discover a výsledcích), `max-snippet:-1`.
- JSON-LD v jednom `@graph`: MovingCompany (ContactPoint 24/7, jazyky, katalog služeb s odkazy na sekce, IČO/DIČ, slogan), WebSite, WebPage, FAQPage, BreadcrumbList.
- Recenze záměrně **ne**: vlastní recenze na vlastním webu Google nezobrazí a může je brát jako spam.
- `sitemap.xml`: `priority`, `lastmod` z gitu (Google ignoruje lastmod, který se mění při každém buildu).
- HTML mapa stránek: `/mapa-stranek/`, `/de/seitenuebersicht/`, `/en/sitemap/`. Odkaz je v patičce.
  - Chrome ruší podporu XSLT, takže „hezky naformátované XML“ už spolehlivě nefunguje. HTML stránka funguje všude.
- `/llms.txt`: popis firmy, služby, stránky a FAQ pro AI asistenty. Generuje se z textů webu.
- Ověřovací meta pro Google / Seznam / Bing přes env proměnné (`.env.example`).
- CSS je vložené přímo v HTML (odpadá blokující požadavek, LCP v testu 3,4 → 3,1 s).
- Cache hlavičky pro ikony (týden).

### 2.6 Kontrola všech 12 stránek (automaticky z buildu)
- ✅ právě 1× H1 na stránce
- ✅ canonical + 4× hreflang (cs, de, en, x-default), vzájemně provázané
- ✅ validní JSON-LD
- ✅ žádné nefunkční interní odkazy, všechny OG obrázky existují
- ✅ 404 stránky mají `noindex, follow`
- ✅ všechny obrázky mají alt (dekorativní hero poster má prázdný alt, což je správně)

## 3. Rychlost (Lighthouse, mobil)

| Stránka | Výkon | LCP | CLS |
|---|---|---|---|
| CZ úvod (živě, před) | 69 | 2,4 s (simul.) | 0 |
| CZ úvod (lokálně, po) | 74–80 | 3,1 s (simul.) / **0,6 s skutečně** | 0 |
| DE služby (po) | 86 | | 0 |
| Mapa stránek | 97 | | 0 |

- **Skutečné vykreslení** hlavního nadpisu je za **0,6 s** (naměřené FCP = LCP).
- Vyšší „simulované“ LCP je artefakt Lighthouse: do výpočtu započítá všechny JS skripty.
- Google řadí podle reálných dat uživatelů (CrUX), ne podle simulace.
- CLS je všude 0.
- **Hlavní brzda** na úvodu: rotující glóbus (React + WebGL), který se připravuje hned po načtení (TBT 300–600 ms v testu).
  - Je to vědomé rozhodnutí, aby stránka necukla při scrollu k sekci.
  - Volitelně: `client:visible={{ rootMargin: '1200px' }}` sníží TBT, ale glóbus se pak připraví až během scrollu.
- Hero video (mobil 2,6 MB) se načítá až po `load`, takže LCP neovlivní. Při Save-Data a reduced-motion se nenačte vůbec.

## 4. Klíčová slova (mapa)

| Trh | Hlavní | Doplňková |
|---|---|---|
| CZ | stěhování Teplice, přeprava Teplice, autodoprava Teplice | stěhování do Německa, mezinárodní stěhování, skladování Teplice, dovoz auta z Německa, stěhování firem |
| DE | Umzug Tschechien, Spedition Tschechien | Umzug Tschechien Deutschland, Umzugsfirma Tschechien, Fahrzeugimport Tschechien, Lagerung Tschechien |
| EN | removals Czech Republic, moving company Czech Republic | international removals, freight Czech Republic Germany, vehicle import Czech Republic |

Kde jsou použitá: title, description, OG text, JSON-LD (služby), alt texty, `llms.txt`.

## 5. Co zbývá: úkoly pro vás (seřazeno podle dopadu)

1. **Nasadit** (commit + push). Do té doby WhatsApp ukazuje starý náhled.
   - Po nasazení vyčistit cache náhledů: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) → „Scrape Again“ (platí i pro WhatsApp a Messenger).
2. **Google Search Console:** ověřit doménu přes DNS (`tstransport.cz`) a odeslat `https://tstransport.cz/sitemap.xml`. 2–4 týdny hlídat chyby a 404.
3. **Firmy.cz + Seznam Webmaster:** v ČR má Seznam pořád velký podíl.
   - Založit nebo převzít profil na Firmy.cz.
   - Ověřit web (`PUBLIC_SEZNAM_VERIFICATION`) a odeslat sitemap.
4. **Google Business Profile:** firma s adresou v Teplicích. Kategorie „Stěhovací služba“ + „Přepravní služba“, fotky, otevírací doba 24/7.
   - Pak doplnit odkaz do `sameAs` v `StructuredData.astro`.
   - Totéž pro Facebook / Instagram / LinkedIn, pokud existují.
5. **Recenze na Googlu** (ne na webu): požádat spokojené zákazníky. Největší faktor pro lokální výsledky a mapy.
6. **Bing Webmaster Tools:** import z Search Console jedním kliknutím (Bing pohání i ChatGPT search).
7. **Netlify:** zkontrolovat, že primární doména zůstává `tstransport.cz` (bez www). Kdyby se přepnula na www, musí se změnit `site` v `astro.config.mjs`.

## 6. Doporučení do budoucna (obsah = největší růstový potenciál)

- **H1 na úvodu** je slogan („Vaše zásilky v nejlepších rukou…“) bez klíčového slova. Ponechán podle designu.
  - Pokud bude změna designu povolena: doplnit do štítku nad H1 např. „Stěhování a přeprava · Teplice“ a zahrnout ho do H1.
- **Samostatné stránky služeb** místo jedné stránky s kotvami:
  - `/stehovani-teplice/`, `/stehovani-do-nemecka/`, `/dovoz-aut/`
  - DE: `/de/umzug-tschechien-deutschland/`, `/de/fahrzeugimport/`
  - Každá stránka cílí na jedno klíčové slovo. Dnes se o všech 5 služeb dělí 2 URL.
- **Lokální stránky pro DE trh** (Dresden, Chemnitz, Leipzig ↔ Teplice): hlavní trh je DE.
- **Ceník / orientační ceny** a **kalkulačka stěhování**: nejčastější dotaz (FAQ „Kolik stojí…“), silný magnet na vyhledávání.
- **Kontaktní formulář** (zvýší konverze z organiky).
- **Blog / rádce** (např. „Stěhování do Německa – co vyřídit“, „Dovoz auta z Německa krok za krokem“) pro dlouhá klíčová slova a AI odpovědi.
