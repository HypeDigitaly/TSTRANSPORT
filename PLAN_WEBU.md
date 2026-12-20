# TS Transport: finální plán produkčního webu

> Stav: **finalizováno a ověřeno** (20. 12. 2026). Všechna rozhodnutí jsou odsouhlasená uživatelem.
> Stack: **Astro + React ostrůvky + Tailwind v4 + shadcn**, jazyky **CZ / DE / EN**, hosting **Netlify**.

---

## 1. Cíl

Postavit produkční web TS Transport, který **1:1 kopíruje finální design** z artefaktu
„TS Transport — finální design webu“ (https://claude.ai/artifact/5eAWyRShy7sRbc8Lj47mhf).
Shodu je nutné dodržet v layoutu, typografii, barvách, textech, obrázcích a hover efektech.

Web navíc musí:
- fungovat na všech zařízeních (mobil, tablet, laptop, desktop, velké monitory),
- mít 3 jazyky: **čeština výchozí**, **němčina** (hlavní trh) a **angličtina**, s přepínačem v hlavičce,
- jít snadno rozšířit o React komponenty z **21st.dev**, kontaktní formulář nebo sběr leadů,
- nasadit se na **Netlify** s maximálním skóre v SEO, rychlosti a Core Web Vitals.

## 2. Plán v kostce

- 🏗️ **Technologie:** Astro, React jen pro komponenty z 21st.dev, Tailwind v4, Netlify. Web ve složce `site/`.
- 🎨 **Design:** při 1440 px přesně jako artefakt. Tablet a mobil se donavrhnou ve stejném stylu.
- 📌 **Hlavička:** při načtení přesně podle designu. Po odscrollování se shora vysune tenká tmavá lišta s tlačítkem **Zavolat**.
- 🌍 **Jazyky:**
  - CZ bez prefixu, `/de/` a `/en/`, všechno přeložené,
  - přepínač z 21st.dev v hlavičce,
  - u telefonu štítek „Wir sprechen Deutsch“ (DE) a „We speak English“ (EN).
- 🖼️ **Obsah:**
  - texty a fotky z designu, původní logo, hero video E zmenšené,
  - IČO a zápis v obchodním rejstříku v patičce,
  - pod recenzemi zákonem vyžadovaná poznámka.
- 🔁 **Přechod ze starého webu:** 11 starých WordPress URL se přesměruje (301). `/sluzby/` zůstává stejná.
- 🚀 **SEO a rychlost:**
  - hreflang a vlastní sitemap s propojenými jazykovými verzemi,
  - JSON-LD o firmě a FAQ,
  - obrázky v AVIF a WebP, písmo uložené přímo na webu,
  - cíl Lighthouse 95–100.
- 📊 **Měření:** bez cookies a bez cookie lišty (Cloudflare Web Analytics).
- 📝 **Formulář:** zatím ne. Architektura je na něj připravená.
- ✏️ **Úpravy obsahu:** bez CMS. Texty v `src/i18n/*.ts`, změny dělá vývojář nebo Claude.

## 3. Odsouhlasená rozhodnutí

| Téma | Rozhodnutí |
|---|---|
| Stack | **Astro (aktuální stabilní) + `@astrojs/react` + Tailwind v4 + shadcn** (`components.json`, alias `@/`, `src/components/ui`, `@/lib/utils`) + `@astrojs/netlify`, `output: 'static'` |
| Proč Astro | Statické HTML a skoro žádný JS (nejlepší rychlost a SEO), nativně na Netlify. React komponenty z 21st.dev fungují jako ostrůvky (`client:idle` / `client:visible`). Shodné s agenturní šablonou |
| 21st.dev komponenty | Instalace `npx shadcn@latest add "https://21st.dev/r/<autor>/<komponenta>"`. U komponent pro Next.js nahradit `next/image` → `<img>`/Astro `<Image>` a `next/link` → `<a>`. Sdílený stav mezi ostrůvky přes nanostores, ne přes React context |
| Základ projektu | Čistý Astro projekt. Z `C:\Users\Pavli\Desktop\HypeDigitaly\GIT\New_Web_Template_v1` převzít jen `netlify.toml` (bezpečnostní a cache hlavičky), vzor `sitemap.xml.ts` a `robots.txt.ts`, vzor `BaseHead`/`StructuredData` |
| Responzivita | ≥1440 px přesně podle designu. Laptop, tablet a mobil dodesignovat (kap. 7) |
| Hlavička | Při načtení 1:1 s designem. Po odscrollování hero se vysune kompaktní přilepená lišta `#031e25`: logo, odkazy nebo hamburger, přepínač, tlačítko **Zavolat**. Vanilla JS + IntersectionObserver, respektuje `prefers-reduced-motion` |
| Logo | Původní modré kulaté logo z designu. Jedna komponenta `Logo.astro`, aby šlo později vyměnit jedním souborem. Favicony vygenerovat z něj |
| Formulář | **Teď ne** (i když ho starý web má). Připravit `netlify/functions/` a `.env.example` |
| Doména | `https://www.tstransport.cz`, `trailingSlash: 'always'`, zachovat `/sluzby/` |
| Jazyky | `cs` výchozí bez prefixu, `de`, `en`. Lokalizované slugy: `/sluzby/`, `/de/leistungen/`, `/en/services/`. **Bez** automatického přesměrování podle jazyka prohlížeče |
| Přepínač jazyků | 21st.dev `LanguageSwitcherPill` (kód v příloze A), vzhledově sladěný s designem (kap. 6) |
| Kontakt v DE/EN | Telefon mezinárodně `+420 608 764 854`. Štítek „Wir sprechen Deutsch“ / „We speak English“ u telefonu (hero, CTA, footer) |
| Patička | Doplnit IČO a zápis v OR (spisová značka, krajský soud) malým písmem do spodního řádku. Údaje dohledat v ARES/OR a **dát uživateli ke kontrole** |
| Recenze | Ponechat obě. Pod ně poznámka 12px šedě, ve 3 jazycích: „Recenze jsme obdrželi přímo od našich zákazníků, jejich pravost neověřujeme.“ Recenze nedávat do schema |
| Analytika | Cloudflare Web Analytics (bez cookies, zdarma), zapíná se env proměnnou `PUBLIC_CF_ANALYTICS_TOKEN`. Bez cookie lišty |
| Úpravy obsahu | Bez CMS. Všechny texty v `src/i18n/{cs,de,en}.ts` |
| Repo | Web v `site/` (Netlify `base = "site"`). Těžké pracovní soubory do `.gitignore`. **Commit a push jen na pokyn uživatele** |

## 4. Zdroje (analyzováno a ověřeno)

- **Zdroj pravdy designu:** `Designs/TS-Transport-final.dc.html` (Úvod) a `Designs/TS-Transport-final-Sluzby.dc.html` (Služby).
  Jsou **bajtově shodné** s artefaktem (`project/Main.dc.html`, `project/Sluzby.dc.html`, SHA-256 ověřeno).
  Náhledová šířka 1440 px. `Designs/_archiv/*` se **nepoužívá**.
- Artefakt jde v případě potřeby číst přes MCP `claude-artifacts` (`read_file`, slug `2594f065-868d-4d85-8f3c-343a9639c306`,
  cesty `project/Main.dc.html`, `project/Sluzby.dc.html`).
- **Design systém:** `Inspirace/MainDesignStyle.txt` (Arc, „industrial white gallery“). Kdyby se lišil od finálního designu, platí **design**.
- **Texty:** přesně z design souborů. `Sources/Texts/01.txt` a `02.txt` jsou jen původní delší verze ze starého webu.
- **Kontakty:** +420 608 764 854 (nonstop 24/7), tstransport@post.cz,
  Doubravská 1615/28, Trnovany, 415 01 Teplice. Firma: T&S Transport s.r.o.

### Design tokeny (z finálního designu)
- **Barvy:** `#e5e7eb` (bone, canvas), `#ffffff`, `#0a0a0a` (text), `#031e25` (deep current), `#1d1d1e`, `#4b5563`, `#374151`, `#9ca3af`.
- **Overlaye na fotkách:** `rgba(3,30,37,.34)` služby, `.35` mezinárodně, `.42` hero, `.5` hero Služeb, `.52` CTA.
- **Písmo:** Inter 300/400/500/600, `font-feature-settings:'ss01','tnum'`. Display 300 s tracking −.043em, štítky 11–12px uppercase .15–.185em.
- **Tvary:** obrázky `border-radius:32px`, tlačítka `999px` (pill), výška tlačítek min 44px.
- **Layout:** obsah max 1200px, footer max 1360px, boční odsazení 40px. Breakpoint designu 760px.
- **Velikosti:** všechny `clamp()` převzít beze změny.
- **CSS tříd převzít doslova** z `<style>` v design souborech: `.lbl`, `.btn` + `.bw .bo .bk .bd`, `.ihb` (Interactive Hover Button:
  tečka se rozroste a text vyjede, 300 ms), `.faq`, `.sl`, `.svc`, `.pts`, `a:hover` underline, `prefers-reduced-motion`.

### Struktura stránek
- **Úvod (`/`):** Hero 880px s videem + header (logo, 4 odkazy, `24/7 · 608 764 854`, `.ihb` „Kontaktujte nás“) + nadpis + 2 tlačítka
  + pravý seznam 5 služeb → Statement → 5× full-bleed služba (720px, „Služba 0X / 05“, obří nadpis, 2 tlačítka) →
  Způsoby přepravy (tmavá, 6 karet 4:3) → Jak pracujeme (bílá, 4 kroky s fotkami 3:4) → Působíme i mezinárodně (760px, X3) →
  Víc než doprava (tmavá, 6 karet 4:5) → Recenze (2 bílé karty) → FAQ (5, první otevřená) → CTA Kontakt (860px) → Footer.
- **Služby (`/sluzby/`):** Hero 640px (X6) + drobečková navigace → Intro + rozcestník 5 pill tlačítek → 5 detailních sekcí
  (obrázek 4:5 střídavě vlevo a vpravo, pozadí střídavě `#e5e7eb` a `#fff`, seznam `.pts`) → Jak pracujeme (tmavá, bez fotek) → FAQ (6) → CTA → Footer.
- Odkazy `Sluzby.dc.html#id` → `/sluzby/#id`, `Main.dc.html` → `/` (v DE/EN ekvivalentní URL).
- **ID sekcí jsou ve všech jazycích stejná:** `top`, `preprava`, `stehovani`, `baleni`, `skladovani`, `vozidla`, `postup`, `faq`, `kontakt`.

### Mapování assetů (`/_blob/<id>` → lokální soubor; podle `Designs/assets_urls.md`)
Obrázky z `BackgroundImages/web/**.webp` (16:9 = 2560×1440, 3:4 = 1440×1920).

| Použití | Lokální soubor |
|---|---|
| Logo (header 56px, footer 96px) | `Sources/Images/logo_old_fulllogo_nobuffer-removebg-preview.png` (496×503 RGBA) |
| Hero video + poster (varianta **E · Denní provoz**) | `HeroVideo/final/hero_E_denni-provoz.{mp4,webm}` + `hero_E_denni-provoz_poster.jpg` (1280×720, 24,1 s, 6,4 / 4,3 MB) |
| Úvod: služby 01–05 | `sluzby/S1_preprava-doruceni`, `S2_stehovani-domacnosti`, **`S3_firemni-stehovani` (= „Balení a rozbalování“)**, `S4_skladovani-logistika`, `S5_import-export-vozidel` |
| Způsoby přepravy | `karty-preprava/K1_letecky` … `K6_baleni` |
| Jak pracujeme | `jak-pracujeme/P1_1-kontakt` … `P4_4-doruceni` |
| Víc než doprava | `karty-proc-my/B1–B4`, `navic/X7_kariera-ridic` (Nonstop 24/7), `navic/X1_pro-firmy` (Individuální přístup) |
| Působíme i mezinárodně | `navic/X3_mapa-sveta` |
| CTA Kontakt (obě stránky) | `recenze-cta/C1_cta-24-7` |
| Služby: hero | `navic/X6_specialni-nadrozmer` |
| Služby: detail 01 / 02 / 03 / 04 / 05 | `S1` / `S2` / **`karty-preprava/K6_baleni`** / `S4` / `S5` |

Alt texty převzít z designu a přeložit.

## 5. Architektura `site/`

```
TSTRANSPORT/
  netlify.toml            base = "site", publish = "dist", NODE_VERSION, hlavičky, cache, redirecty, 404 pravidla
  .gitignore              .env, node_modules, site/dist, .netlify, BackgroundImages/original/,
                          BackgroundImages/test_snimky_z_videa/, HeroVideo/clips/, Inspirace/*.mp4
  PLAN_WEBU.md            tento plán
  site/
    astro.config.mjs      site 'https://www.tstransport.cz', trailingSlash 'always',
                          i18n { defaultLocale 'cs', locales ['cs','de','en'], routing { prefixDefaultLocale: false } },
                          integrations [react()], adapter netlify(), output 'static', compressHTML
    components.json       shadcn (aliasy @/components, @/components/ui, @/lib/utils; css src/styles/global.css)
    tsconfig.json         paths "@/*" → "./src/*", jsx react-jsx
    .env.example          PUBLIC_CF_ANALYTICS_TOKEN=, (budoucí) RESEND_API_KEY=
    public/
      video/              hero-e2-1080.{webm,mp4}, hero-e2-720.{webm,mp4}, hero-e2-m.{webm,mp4} (výřez na výšku pro telefony)
      favicon.*, apple-touch-icon.png, og/og-{cs,de,en}.jpg (1200×630)
    netlify/functions/    prázdné (připraveno pro formulář)
    src/
      i18n/               cs.ts, de.ts, en.ts (VŠECHNY texty, alt texty, meta, aria popisky)
                          routes.ts (mapa ekvivalentních URL: home, services, 404)
                          utils.ts (getLocale, t(), getAlternates() pro hreflang a přepínač)
      data/site.ts        kontakty, IČO/OR, adresa, otevírací doba, pořadí služeb, mapování obrázků
      assets/             zkopírované WebP + logo (astro:assets → AVIF/WebP srcset)
      styles/global.css   @import "tailwindcss"; @theme (tokeny); shadcn proměnné; @font-face; třídy z designu doslova
      lib/utils.ts        cn() (clsx + tailwind-merge)
      components/
        ui/language-switcher-pill.tsx    21st.dev, beze změn (příloha A)
        LanguageSwitcher.tsx             wrapper: locales CZ·DE·EN, classNames v designu, navigace
        Header.astro                     hero varianta (1:1) + StickyHeader (kompaktní lišta)
        MobileMenu.astro                 hamburger + overlay, vanilla inline skript
        Logo.astro, Button.astro, HoverButton.astro (.ihb), Faq.astro, CtaKontakt.astro, Footer.astro
        BaseHead.astro (meta, canonical, hreflang, OG), StructuredData.astro (JSON-LD), Analytics.astro
        sections/home/      Hero, Statement, ServicesFullBleed, TransportModes, HowWeWork, International, Features, Reviews
        sections/services/  ServicesHero, Intro, ServiceDetail, StepsDark
        pages/              HomePage.astro, ServicesPage.astro, NotFoundPage.astro (přijímají locale)
      layouts/BaseLayout.astro
      pages/
        index.astro, sluzby/index.astro
        de/index.astro, de/leistungen/index.astro, de/404.astro
        en/index.astro, en/services/index.astro, en/404.astro
        404.astro
        sitemap.xml.ts      vlastní sitemap s xhtml:link alternates z routes.ts
        robots.txt.ts
```

Klíčové implementační detaily:
- **Fonty:** Inter self-hosted (`@fontsource-variable/inter`, subsety latin + latin-ext), preload hlavního souboru, `font-display: swap`.
  **Ověřit, že font obsahuje OpenType `ss01` a `tnum`.** Google Fonts CDN se nepoužije (GDPR a rychlost).
- **Tailwind preflight:** zkontrolovat, že nemění vzhled oproti designu (nadpisy, `button`, `img`, `ul/ol`, `a`).
  Design má vlastní reset jen `*{box-sizing}` a `body{margin:0}`.
- **FAQ:** nativní `<details name="faq-<stránka>">` (exkluzivní akordeon, nulový JS), první položka `open`, ikona +/− přes CSS.
  Vizuál 1:1 s `.faq` (22px/300, padding 24px, hairline `#e5e7eb`). Skrýt výchozí marker.
- **Hero video:**
  - LCP prvek je poster (`<Picture>` AVIF/WebP, `fetchpriority="high"`, bez lazy).
  - `<video muted loop playsinline preload="none" aria-hidden>`. Malý skript po `load` vybere 540p (<760 px) nebo 720p, načte zdroj a po `playing` udělá fade-in.
  - Při `prefers-reduced-motion: reduce` nebo `navigator.connection.saveData` zůstane jen poster.
  - Přeenkódování ffmpeg: VP9 webm + H.264 mp4 (`-movflags +faststart`, `-an`). Cíl ≤2,5 MB pro 720p a ≤1,2 MB pro 540p.
- **Obrázky:** `astro:assets` `<Picture formats={['avif','webp']}>` se `srcset`/`sizes`. Full-bleed šířky 640–2560, karty 400–960.
  `loading="lazy"` vše mimo první obrazovku, vždy `width`/`height` (proti CLS).
- **JS rozpočet:** přepínač (React + motion, `client:idle`) + inline skripty pro menu, sticky lištu a video (dohromady <3 KB). Nic dalšího.

## 6. Přepínač jazyků

- Komponenta: 21st.dev `LanguageSwitcherPill` (příloha A), uložená beze změn v `src/components/ui/language-switcher-pill.tsx`.
  Závislost `motion`, `cn` z `@/lib/utils`.
- Varianta podle uživatelova výběru: 3 položky v pilulce, **CZ · DE · EN** (kódy `cs`, `de`, `en`), bez vlajek.
- **Sladění s designem** (přes `classNames`):
  - dráha `rgba(255,255,255,.12)` + 1px `rgba(255,255,255,.3)`,
  - indikátor bílý, aktivní text `#0a0a0a`, neaktivní bílý,
  - popisky 11px, 600, uppercase, tracking .15em, celková výška 44px.
  - Na světlém pozadí (sticky lišta je tmavá, takže pravděpodobně netřeba) varianta s `#0a0a0a`.
- **Chování:** `client:idle` (SSR HTML je vidět hned). `onLocaleChange` → animace (~200 ms) → `location.assign()` na ekvivalentní URL
  podle `routes.ts`, se zachováním `#hash`. `aria-label` přeložený.
- **Umístění:** desktop v hero headeru (mezi telefonem a „Kontaktujte nás“) a v sticky liště. Tablet v headeru. Mobil v menu.

## 7. Responzivní návrh (dodesignování)

| Šířka | Chování |
|---|---|
| ≥1440 | přesně design. Širší monitory: stejný layout, obsah max 1200/1360 px, full-bleed sekce se roztáhnou |
| 1200–1439 | design s plynulými `clamp()`. Kompletní header (4 odkazy, telefon, přepínač, CTA) |
| 760–1199 | header: logo + přepínač + hamburger. Gridy 3→2 sloupce, kroky 4→2, footer 4→2, recenze 2 vedle sebe nebo 1. Seznam služeb v hero pod nadpisem na plnou šířku |
| <760 | header: logo + hamburger. Menu přes celou obrazovku `#031e25` (odkazy 32px/300, telefon + štítek jazyka, přepínač, CTA). Gridy 1 sloupec. Hero `100svh` (min 600 px), seznam služeb skrytý. Full-bleed služby `min(640px, 90svh)`, nadpisy clamp od 40 px. Odsazení sekcí 180/140/120 → 96/80, boky 40 → 20 px. FAQ 22 → 18 px. Detail služeb: obrázek 4/5 → 4/3. Velké číslo v CTA od 40 px (DE/EN `+420` je delší) |

- Hamburger podle design systému: 2 linky 1px, šířka 18 px, tap target 44 px. `aria-expanded`, `aria-controls`, zámek scrollu, Esc zavře, focus trap.
- **Sticky lišta** (všechny šířky): výška ~64 px, `#031e25`, vysune se po opuštění hero (IntersectionObserver), skryje se zpět nad hero.
- Dlouhá německá slova: `hyphens:auto` + správné `lang`. Zkontrolovat nadpisy služeb (120px display) v DE.
- Kontrast bílého textu na fotkách s overlayem .34 ověřit ručně. Případně na mobilu overlay mírně ztmavit.

## 8. SEO, právo, výkon

- **Meta:** každá stránka × jazyk má unikátní `title` a `description`. CZ jsou převzaté z designu, DE/EN lokalizované pro SEO
  (DE: Spedition, Umzug, Umzugsfirma Tschechien–Deutschland, Lagerung, Fahrzeugimport/-export, 24/7).
- **Odkazy a značky:** `canonical`, `<html lang>`, `hreflang` cs/de/en + **`x-default` → `/en/`** (hlavní trh je DE, ne CZ).
- **OG/Twitter:** `og:locale` + alternates, obrázek 1200×630 (poster + logo) pro každý jazyk.
- **Nadpisy:** jedno `h1` na stránku (hero), sekce `h2`, karty `h3` jako v designu.
- **JSON-LD:**
  - `MovingCompany` (LocalBusiness): název, logo, adresa, telefon, e-mail, `openingHoursSpecification` 24/7, `areaServed` CZ/DE/EU, `url`, IČO jako `identifier`,
  - `FAQPage` na obou stránkách (obsah shodný s viditelným FAQ),
  - `BreadcrumbList` na Službách,
  - recenze ne (self-serving).
- **Sitemap:** vlastní `sitemap.xml.ts` (`@astrojs/sitemap` neprováže různé slugy) s `xhtml:link` alternates. `robots.txt` s odkazem na sitemap.
- **404:** ve 3 jazycích v designu. `netlify.toml`: `/de/* → /de/404/ 404`, `/en/* → /en/404/ 404`.
- **301 přesměrování ze starého webu** (WordPress na Cloudways, 11 URL):

  | Stará URL | Nová |
  |---|---|
  | `/sluzby` | `/sluzby/` |
  | `/o-nas/` | `/` |
  | `/kontakt/` | `/#kontakt` |
  | `/local-moves/`, `/corporate-moves/` | `/sluzby/#stehovani` |
  | `/storage/` | `/sluzby/#skladovani` |
  | `/category/*`, `/sample-page/`, `/welcome-to-cloudways/` | `/` |
  | `/wp-admin/*`, `/wp-content/*`, `/feed/*` | `/` (nebo 410) |

- **Právo:**
  - IČO a OR v patičce (§ 435 ZOK),
  - poznámka u recenzí (zákon o ochraně spotřebitele, Omnibus),
  - analytika bez cookies, takže bez cookie lišty,
  - stránka „Ochrana osobních údajů“ se přidá až s formulářem.
- **Bezpečnostní hlavičky** ze šablony: HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, CSP.
  CSP: `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com`, `connect-src 'self' https://cloudflareinsights.com`,
  `media-src 'self'`, `font-src 'self'`. `'unsafe-inline'` je potřeba kvůli inline skriptům Astro ostrůvků.
- **Cache:** `/_astro/*` a `/video/*` `max-age=31536000, immutable`. HTML bez dlouhé cache.
- **Cíle:** Lighthouse mobil výkon ≥95, SEO/A11y/Best Practices 100, LCP < 2 s, CLS < 0,05, INP < 200 ms.

## 9. Postup implementace

1. **Scaffold `site/`:**
   - Astro + `@astrojs/react` + Tailwind v4 (`@tailwindcss/vite`), `shadcn init` (Astro), `motion`, `clsx`, `tailwind-merge`, `@astrojs/netlify`, `@fontsource-variable/inter`, TypeScript, `astro check`,
   - `netlify.toml` v kořeni a `.gitignore`.
2. **Assety:**
   - zkopírovat použité WebP a logo do `src/assets`,
   - favicony z loga (32 px, 180 px apple-touch, 192/512),
   - přeenkódovat hero video E do `public/video` (720p + 540p, webm + mp4),
   - poster jako zdroj pro `<Picture>`.
3. **`global.css`:** tokeny v `@theme`, shadcn proměnné, `@font-face`/fontsource, doslovné CSS tříd z designu. Ověřit preflight a `ss01`/`tnum`.
4. **i18n:**
   - `cs.ts` s texty doslova z designu, `routes.ts`, `utils.ts`,
   - pak `de.ts` a `en.ts`: plné překlady včetně meta, alt textů, aria popisků, poznámky u recenzí a štítků jazyka podpory.
5. **Úvod 1:1** při 1440 px, sekce po sekci.
6. **Služby 1:1** při 1440 px. Sdílené komponenty (Header, Footer, CTA, FAQ) vytáhnout jednou.
7. **Hlavička a navigace:**
   - přepínač jazyků (příloha A + wrapper),
   - sticky lišta,
   - mobilní menu.
8. **SEO:** BaseHead (meta, canonical, hreflang, OG), JSON-LD, `sitemap.xml.ts`, `robots.txt.ts`, 404 ×3, redirecty, Analytics komponenta.
9. **Responzivita** podle kap. 7, kontrola DE textů.
10. **IČO a OR:** dohledat v ARES / obchodním rejstříku, doplnit do `data/site.ts` a **ukázat uživateli ke kontrole**.
11. **Ověření** podle kap. 10. Opravy.
12. **Předání:**
    - otevřít složku `site/` v Průzkumníku (`Start-Process explorer.exe "<cesta>"`),
    - shrnout výsledky (Lighthouse, screenshoty),
    - uvést, co čeká na uživatele (kap. 11).
    - **Necommitovat bez pokynu.**

## 10. Ověření

- **Věrnost 1:1:**
  - `npm run build && npm run preview`, screenshoty celé stránky při 1440 px (Playwright nebo Claude in Chrome),
  - porovnat sekci po sekci se screenshoty artefaktu: rozměry sekcí, typografie, mezery, barvy, overlaye,
  - zkontrolovat hover `.ihb` a `.btn` a otevřené FAQ,
  - spot-check computed styles (font-size, weight, letter-spacing, line-height, padding) u nadpisů, štítků a tlačítek.
- **Responzivita:**
  - 360, 390, 768, 1024, 1280, 1440 a 1920 px pro CZ i DE (nejdelší texty),
  - žádný horizontální scroll ani překryvy,
  - menu a sticky lišta fungují myší i klávesnicí, Esc zavře menu.
- **i18n:**
  - všech 6 stránek vrací 200 a 404 stránky vrací 404,
  - přepínač vede na ekvivalentní URL včetně `#hash`,
  - správné `lang`, canonical a hreflang (vzájemné odkazy + `x-default`),
  - v DE/EN nesmí zůstat čeština (grep na diakritiku `ěščřžýáíéůú` v `dist/de` a `dist/en` mimo jména a adresy).
- **SEO a výkon:**
  - Lighthouse mobil i desktop na všech 6 stránkách,
  - validace JSON-LD (validator.schema.org / Rich Results Test),
  - kontrola `sitemap.xml` (alternates) a `robots.txt`,
  - `astro check` bez chyb.
- **Netlify:** `netlify build` lokálně nebo deploy preview. Ověřit hlavičky (CSP neblokuje fonty, video, ostrůvek ani analytiku) a otestovat všechny 301 redirecty (`curl -I`).

## 11. Spuštění (až po schválení uživatelem)

1. Napojit GitHub repo na Netlify (base `site`) a zkontrolovat deploy preview.
2. Uživatel web schválí.
3. Přepnout DNS `tstransport.cz` z Cloudways na Netlify. **Pozor:** zachovat MX a e-mailové záznamy. E-mail je na post.cz, ale doména může mít další záznamy.
4. HTTPS (Let's Encrypt na Netlify), `www` jako primární doména a přesměrování z verze bez `www`.
5. Google Search Console: ověřit doménu, odeslat sitemap, zkontrolovat indexaci všech jazyků. 2–4 týdny hlídat chyby 404.
6. Google Business Profile: aktualizovat odkaz na web.
7. Cloudflare Web Analytics: založit web a vložit token do env proměnné na Netlify.

**Potřebné přístupy od uživatele:**
- Netlify účet/tým,
- DNS domény tstransport.cz (dnes Cloudways),
- Cloudflare účet,
- potvrzení IČO a OR,
- kontrola DE překladu rodilým mluvčím.

## 12. Mimo rozsah (do budoucna)

- Kontaktní formulář nebo sběr leadů: Netlify Function + Resend (vzor v `New_Web_Template_v1`) nebo Netlify Forms. Pak přidat i stránku „Ochrana osobních údajů“.
- GA4 nebo Meta Pixel (vyžaduje cookie lištu s consent mode v2).
- Nové logo (kola v `Logo/round1`, `Logo/round2`), výměna v `Logo.astro`.
- Další stránky (O nás, lokální SEO stránky pro DE trh, blog), CMS.

---

## Příloha A: komponenta přepínače jazyků (21st.dev, vložit beze změn)

Soubor `site/src/components/ui/language-switcher-pill.tsx`, závislost `npm i motion`.

```tsx
"use client";

/**
 * LanguageSwitcherPill
 *
 * A segmented, pill-shaped locale picker with a spring-animated indicator.
 * Built as a WAI-ARIA radio group: arrow keys move between locales (mirrored
 * in right-to-left layouts), Home/End jump to the ends, and only the selected
 * pill is in the tab order.
 *
 * Works controlled (`locale` + `onLocaleChange`) or uncontrolled
 * (`defaultLocale`). Themed entirely with shadcn/ui CSS variables, so it
 * follows light and dark mode out of the box. Respects `prefers-reduced-motion`.
 *
 * Dependencies: `motion` (npm), `cn` from `@/lib/utils` (shadcn).
 */

import * as React from "react";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface Locale {
  /** BCP 47 code, e.g. "en", "fr-CA", "ar". */
  code: string;
  /** Text shown in the pill. Defaults to `code`. */
  label?: string;
  /** Flag emoji shown when `showFlags` is set. Derived from the code if omitted. */
  flag?: string;
  /** Force the label's text direction. Derived from the code if omitted. */
  rtl?: boolean;
}

/** Per-part class overrides, merged after the defaults. */
export interface LanguageSwitcherPillClassNames {
  root?: string;
  item?: string;
  activeItem?: string;
  indicator?: string;
  flag?: string;
}

export interface LanguageSwitcherPillProps
  extends Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange"> {
  locales: Locale[];
  locale?: string;
  defaultLocale?: string;
  onLocaleChange?: (code: string) => void;
  variant?: "default" | "outline";
  size?: "sm" | "default" | "lg";
  showFlags?: boolean;
  disabled?: boolean;
  "aria-label"?: string;
  classNames?: LanguageSwitcherPillClassNames;
}

const RTL_LANGUAGES = new Set(["ar", "he", "fa", "ur", "ps", "sd", "yi"]);
const RTL_SCRIPTS = new Set(["arab", "hebr", "thaa", "nkoo", "adlm", "syrc"]);

function isRtl(code: string): boolean {
  const [lang, ...rest] = code.toLowerCase().split("-");
  const script = rest.find((subtag) => /^[a-z]{4}$/.test(subtag));
  if (script) return RTL_SCRIPTS.has(script);
  return RTL_LANGUAGES.has(lang);
}

const LANGUAGE_FLAGS: Record<string, string> = {
  en: "🇺🇸", fr: "🇫🇷", es: "🇪🇸", de: "🇩🇪", it: "🇮🇹", pt: "🇵🇹", nl: "🇳🇱",
  ja: "🇯🇵", ko: "🇰🇷", zh: "🇨🇳", hi: "🇮🇳", ar: "🇸🇦", he: "🇮🇱", ru: "🇷🇺",
  tr: "🇹🇷", pl: "🇵🇱", sv: "🇸🇪", uk: "🇺🇦", vi: "🇻🇳", th: "🇹🇭", id: "🇮🇩",
};

function getFlag(code: string): string {
  const region = code.split("-").find((subtag, i) => i > 0 && /^[a-z]{2}$/i.test(subtag));
  if (region) {
    return String.fromCodePoint(
      ...[...region.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65),
    );
  }
  return LANGUAGE_FLAGS[code.split("-")[0].toLowerCase()] ?? "🌐";
}

function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const onChangeRef = React.useRef(onChange);
  React.useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const setValue = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChangeRef.current?.(next);
    },
    [isControlled],
  );

  return [isControlled ? value : internal, setValue];
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const TRACK_VARIANTS = {
  default: "bg-muted",
  outline: "border border-input bg-background shadow-sm",
} as const;

const INDICATOR_VARIANTS = {
  default: "bg-background shadow-sm ring-1 ring-border",
  outline: "bg-accent",
} as const;

const TRACK_SIZES = {
  sm: "gap-0.5 p-0.5",
  default: "gap-0.5 p-1",
  lg: "gap-1 p-1",
} as const;

const ITEM_SIZES = {
  sm: "h-6 gap-1 px-2.5 text-xs",
  default: "h-7 gap-1.5 px-3 text-sm",
  lg: "h-9 gap-2 px-4 text-sm",
} as const;

export const LanguageSwitcherPill = React.forwardRef<HTMLDivElement, LanguageSwitcherPillProps>(
  function LanguageSwitcherPill(
    {
      locales,
      locale: localeProp,
      defaultLocale,
      onLocaleChange,
      variant = "default",
      size = "default",
      showFlags = false,
      disabled = false,
      classNames,
      className,
      dir: dirProp,
      "aria-label": ariaLabel = "Select language",
      ...rest
    },
    forwardedRef,
  ) {
    const [locale, setLocale] = useControllableState(
      localeProp,
      defaultLocale ?? locales[0]?.code ?? "",
      onLocaleChange,
    );

    const rootRef = React.useRef<HTMLDivElement>(null);
    const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const layoutId = React.useId();

    React.useImperativeHandle(forwardedRef, () => rootRef.current as HTMLDivElement);

    const selected = locales.some((item) => item.code === locale)
      ? locale
      : (locales[0]?.code ?? "");

    const [inheritedDir, setInheritedDir] = React.useState<"ltr" | "rtl">("ltr");
    useIsomorphicLayoutEffect(() => {
      if (dirProp || !rootRef.current) return;
      const computed = window.getComputedStyle(rootRef.current).direction;
      if (computed === "rtl" || computed === "ltr") setInheritedDir(computed);
    }, [dirProp]);
    const direction = dirProp === "rtl" || dirProp === "ltr" ? dirProp : inheritedDir;

    const select = (code: string) => {
      if (!disabled) setLocale(code);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const count = locales.length;
      const forward = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
      const backward = direction === "rtl" ? "ArrowRight" : "ArrowLeft";

      let next: number;
      if (event.key === "Home") next = 0;
      else if (event.key === "End") next = count - 1;
      else if (event.key === forward || event.key === "ArrowDown") next = (index + 1) % count;
      else if (event.key === backward || event.key === "ArrowUp") next = (index - 1 + count) % count;
      else return;

      event.preventDefault();
      const target = locales[next];
      if (!target) return;
      select(target.code);
      buttonRefs.current[next]?.focus();
    };

    return (
      <MotionConfig reducedMotion="user">
        <LayoutGroup id={layoutId}>
          <div
            ref={rootRef}
            dir={dirProp}
            role="radiogroup"
            aria-label={ariaLabel}
            aria-disabled={disabled || undefined}
            data-disabled={disabled ? "" : undefined}
            className={cn(
              "relative inline-flex max-w-full flex-row items-center overflow-x-auto rounded-full",
              TRACK_VARIANTS[variant],
              TRACK_SIZES[size],
              disabled && "opacity-50",
              classNames?.root,
              className,
            )}
            {...rest}
          >
            {locales.map((item, index) => {
              const isActive = item.code === selected;
              const rtl = item.rtl ?? isRtl(item.code);

              return (
                <button
                  key={item.code}
                  ref={(element) => {
                    buttonRefs.current[index] = element;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  data-state={isActive ? "checked" : "unchecked"}
                  tabIndex={isActive ? 0 : -1}
                  disabled={disabled}
                  lang={item.code}
                  dir={rtl ? "rtl" : "ltr"}
                  onClick={() => select(item.code)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={cn(
                    "relative inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-full font-medium outline-none transition-colors duration-200",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    "disabled:pointer-events-none",
                    ITEM_SIZES[size],
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
                    classNames?.item,
                    isActive && classNames?.activeItem,
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="indicator"
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-full",
                        INDICATOR_VARIANTS[variant],
                        classNames?.indicator,
                      )}
                      transition={{ type: "spring", bounce: 0.18, duration: 0.45 }}
                    />
                  )}
                  {showFlags && (
                    <span aria-hidden="true" className={cn("relative leading-none", classNames?.flag)}>
                      {item.flag ?? getFlag(item.code)}
                    </span>
                  )}
                  <span className="relative">{item.label ?? item.code}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </MotionConfig>
    );
  },
);

export default LanguageSwitcherPill;
```

> Pozn.: oproti originálu jsou zkrácené jen JSDoc komentáře u props a demo. Logika je beze změny.
> Původní demo (`demo.tsx`) se do projektu nevkládá.
