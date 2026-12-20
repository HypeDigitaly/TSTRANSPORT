# Handover prompt: implementace webu TS Transport

Zkopíruj celý blok níže do nové session Claude Code spuštěné ve složce
`C:\Users\Pavli\Desktop\HypeDigitaly\GIT\TSTRANSPORT`.

---

```
Tvým úkolem je IMPLEMENTOVAT produkční web TS Transport podle finálního, schváleného plánu.
Plán je hotový a všechna rozhodnutí jsou odsouhlasená. Znovu je neotevírej a neptej se na ně.

## 1. Než začneš (povinné čtení)
1. Přečti CELÝ plán: `PLAN_WEBU.md` v kořeni repa. Je to jediný zdroj pravdy pro rozhodnutí, architekturu, postup a ověření.
2. Přečti oba design soubory celé. Jsou bajtově shodné s finálním artefaktem:
   - `Designs/TS-Transport-final.dc.html` (Úvod)
   - `Designs/TS-Transport-final-Sluzby.dc.html` (Služby)
   Formát .dc.html: HTML s `{{proměnnými}}`, `<sc-for>` a `<sc-if>`. Data jsou ve třídě Component ve <script type="text/x-dc"> na konci souboru.
   Obrázky `/_blob/<id>` přeložíš na lokální soubory podle `Designs/assets_urls.md` a tabulky v plánu (kap. 4).
3. Pro tokeny a doplnění designu (mobil, tablet) použij `Inspirace/MainDesignStyle.txt`. Při rozporu platí design soubory.
4. Pro vzory převzatelné do projektu se podívej do `C:\Users\Pavli\Desktop\HypeDigitaly\GIT\New_Web_Template_v1\astro-src`
   (netlify.toml, src/pages/sitemap.xml.ts, robots.txt.ts, components/BaseHead.astro, StructuredData.astro). Nic dalšího z šablony nepřebírej.

## 2. Co postavit (shrnutí plánu)
- Astro (aktuální stabilní) + @astrojs/react + Tailwind v4 + shadcn + @astrojs/netlify, `output: 'static'`. Projekt do složky `site/`.
- 2 stránky × 3 jazyky:
  - CZ výchozí bez prefixu: `/`, `/sluzby/`
  - DE: `/de/`, `/de/leistungen/`
  - EN: `/en/`, `/en/services/`
  - 404 ve 3 jazycích.
- Při 1440 px PŘESNĚ 1:1 s designem: texty, CSS tříd doslova, clamp() hodnoty, barvy, overlaye, radiusy, hover `.ihb`/`.btn`.
- Responzivita: dodesignovat mobil, tablet a laptop podle kap. 7 plánu (hamburger, celoobrazovkové menu `#031e25`, gridy 3→2→1).
- Sticky kompaktní lišta `#031e25` s tlačítkem Zavolat, která se vysune po odscrollování hero.
- Přepínač jazyků:
  - 21st.dev `LanguageSwitcherPill`, kód v příloze A plánu, vložit do `src/components/ui/`,
  - CZ · DE · EN sladěné s designem,
  - React ostrůvek `client:idle`, naviguje na ekvivalentní URL a zachová #hash.
- Všechny texty v `src/i18n/{cs,de,en}.ts`. DE a EN přelož kompletně: meta, alt texty, aria popisky.
  DE je hlavní trh, takže překlad musí být přirozený a SEO-lokalizovaný.
  V DE a EN telefon `+420 608 764 854` a štítek „Wir sprechen Deutsch“ / „We speak English“.
- Patička: doplň IČO a zápis v OR (dohledej v ARES / obchodním rejstříku pro „T&S Transport s.r.o.“, Doubravská 1615/28, Teplice).
- Pod recenzemi poznámka 12px šedě ve 3 jazycích: „Recenze jsme obdrželi přímo od našich zákazníků, jejich pravost neověřujeme.“
- Hero video E:
  - přeenkódovat ffmpegem (720p ≤2,5 MB, 540p ≤1,2 MB, webm + mp4, bez zvuku),
  - poster jako LCP `<Picture>`,
  - video `preload="none"`, načítá se skriptem po `load`,
  - při reduced-motion nebo Save-Data jen poster.
- SEO:
  - canonical, hreflang + `x-default` → `/en/`,
  - OG obrázky, JSON-LD (MovingCompany, FAQPage, BreadcrumbList),
  - VLASTNÍ `sitemap.xml.ts` s alternates (ne @astrojs/sitemap), robots.txt,
  - 301 redirecty ze starého WordPressu (tabulka v kap. 8).
- Inter self-hosted (`@fontsource-variable/inter`). Ověř, že funguje `font-feature-settings:'ss01','tnum'`.
- Analytika: Cloudflare Web Analytics přes env `PUBLIC_CF_ANALYTICS_TOKEN`, bez cookie lišty.
- NEDĚLAT: kontaktní formulář, CMS, cookie lištu, GA4, nové logo. Jen připravit `netlify/functions/` a `.env.example`.

## 3. Postup
Jdi podle kap. 9 plánu (kroky 1–12) a veď si task list.
Nezávislé části můžeš paralelizovat přes subagenty (např. překlady DE/EN, přeenkódování videa, sekce Úvodu vs. Služeb).
Každý subagent ale musí dostat konkrétní soubory a pravidla 1:1 z plánu. Výsledky subagentů vždy zkontroluj sám.

## 4. Kontrolní body: zastav se a ukaž uživateli
- **A) Po kroku 6** (Úvod + Služby v CZ při 1440 px):
  - pošli screenshoty porovnané se screenshoty artefaktu (artefakt otevři přes Claude in Chrome: https://claude.ai/artifact/5eAWyRShy7sRbc8Lj47mhf),
  - vypiš všechny zjištěné odchylky,
  - počkej na OK.
- **B) IČO a OR:** ukaž dohledané údaje a nech je potvrdit.
- **C) Na konci:**
  - výsledky ověření z kap. 10 (Lighthouse čísla pro všech 6 stránek, responzivní screenshoty CZ+DE, kontrola hreflang/sitemap/redirectů),
  - seznam toho, co čeká na uživatele (přístupy z kap. 11, kontrola DE překladu rodilým mluvčím).

## 5. Pravidla
- Komunikuj česky, krátce a jasně (ADHD formát: krátké odrážky, tabulky, žádná vata).
- Doplňující otázky klad PO JEDNÉ přes AskUserQuestion, a jen pokud je rozhodnutí opravdu na uživateli a plán ho neřeší.
- Design je zákon: při 1440 px nic „nevylepšuj“. Odchylky jsou povolené jen ty, které plán výslovně uvádí
  (sticky lišta, přepínač jazyků, štítky jazyka, IČO, poznámka u recenzí, responzivní úpravy).
- Necommituj a nepushuj bez výslovného pokynu uživatele. Nic nenasazuj na Netlify a neměň DNS.
- Velké pracovní soubory (`BackgroundImages/original`, `HeroVideo/clips`, `Inspirace/*.mp4`) nekopíruj do `site/` a dej je do `.gitignore`.
  Do `site/` patří jen skutečně použité assety.
- Kdykoli vytvoříš nebo uložíš soubory (build, screenshoty, exporty), otevři danou složku v Průzkumníku Windows:
  `Start-Process explorer.exe "<cesta ke složce>"`.
- Úspěch hlas jen s důkazem (výstup buildu, screenshot, Lighthouse). Když něco selže nebo přeskočíš, řekni to na rovinu.

Začni přečtením `PLAN_WEBU.md` a obou design souborů a pak založ task list podle kap. 9.
```
