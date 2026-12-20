# TS Transport: scénáře videa na pozadí Hero sekce

Šest variant: 3× `meta/muse-video-2` (M1–M3) a 3× `bytedance/seedance-2.6` (S1–S3).
Každé video má 14 s a skládá se ze 7 záběrů po 2 s, které se střídají tvrdým střihem. Video běží ve smyčce donekonečna.
Každé video začíná raketou, pokaždé jiným záběrem. Ostatní záběry ukazují služby z webu: balení, sklad, kamiony, lodě, letadla, stěhování a dovoz aut.

## Společná pravidla pro všech 6 videí

- **Vzhled:** fotorealistický, filmový. Stíny tmavě petrolejově modré (#031e25), světla neutrální bílá a k tomu akcenty modré TS (#1884E4). Barvy jsou spíš tlumené, aby video ladilo s černobílým webem v Arc stylu.
- **Tempo:** v každém záběru se kamera výrazně hýbe (najetí, sledování, rychlé otočení), aby video působilo rychle.
- **Bez textu a log:** kamiony, kontejnery i krabice jsou bez nápisů. AI nápisy zkomolí a cizí loga na webu být nesmí.
- **Bez detailů obličejů:** lidé jsou vidět jen jako ruce, siluety a postavy v pohybu.
- **Smyčka:** záběr 7 končí pohybem nebo světlem, které navazuje na raketu v záběru 1, takže přechod na začátek není vidět.
- **Kompozice:** střed obrazu zůstává klidnější, protože tam bude nadpis. Web navíc přidá tmavý překryv (40–60 %).
- **Zvuk:** žádný. Video na pozadí musí hrát ztlumené, takže zvukovou stopu odstraníme.

---

## Meta Muse Video 2

### M1 „Noční směna“: noc a světelné stopy

| # | Záběr (2 s) | Kamera |
|---|---|---|
| 1 | Raketa v noci na rampě, pára, zapalují se motory | pomalé najetí zespodu |
| 2 | Ruce rychle přelepují krabici páskou pod pracovní lampou | detail, mírně z ruky |
| 3 | Vysokozdvižný vozík veze paletu uličkou mezi regály | sleduje vozík zboku |
| 4 | U nakládací rampy se zavírají dveře návěsu bílého kamionu a rozsvítí se světla | z čela vozu |
| 5 | Kamion na dálnici v noci, za ním dlouhé světelné stopy | dron shora, rychlý pohyb vpřed |
| 6 | Do přídě nákladního letadla se nakládají kontejnery, svítí reflektory | široký záběr, pomalý průjezd |
| 7 | Letadlo vzlétá do noci, záblesk přistávacích světel přejde zpět na raketu | sleduje start zespodu |

### M2 „Úsvit v přístavu“: chladné ranní světlo

| # | Záběr (2 s) | Kamera |
|---|---|---|
| 1 | Raketa prorazí vrstvu mraků při východu slunce | sleduje ji zespodu |
| 2 | Balíky se ženou po třídicí lince | detail, rozmazání pohybem |
| 3 | Přístavní jeřáb zvedá kontejner proti rannímu nebi | z podhledu |
| 4 | Kontejnerová loď vyplouvá z přístavu | dron, let nad přídí |
| 5 | Autotransportér s novými auty vyjíždí na silnici (dovoz a vývoz aut) | sleduje ho zboku |
| 6 | Dodávka projíždí ranním městem | nízko u silnice, rychlý průjezd |
| 7 | Balík předaný u dveří, kamera se zvedne k nebi s kondenzační stopou | švenk nahoru, na raketu |

### M3 „Oběžná dráha“: vesmír a automatizace

| # | Záběr (2 s) | Kamera |
|---|---|---|
| 1 | Na oběžné dráze nad Zemí se od rakety oddělí stupeň | pomalé otáčení kolem rakety |
| 2 | Skladoví roboti přejíždějí s regály v mřížce | přímo shora |
| 3 | Robotické rameno obaluje rotující paletu fólií | detail, kamera krouží |
| 4 | Stěhování: nábytek zabalený v dekách se nakládá do dodávky | z interiéru dodávky ven |
| 5 | Kamion přejíždí horský průsmyk, mlha se rozestupuje | dron, let vpřed |
| 6 | Nákladní letadlo pojíždí po dráze, nad ní se tetelí horký vzduch | nízko u podvozku |
| 7 | Noční Země z orbitu se sítí světel měst | pomalý dolet, na raketu |

---

## ByteDance Seedance 2.6

### S1 „Odpočet“: mechanické detaily a přesnost

| # | Záběr (2 s) | Kamera |
|---|---|---|
| 1 | Detail trysky raketového motoru při zážehu, plameny, otřesy | makro, zpomaleně |
| 2 | Červený laser skeneru přejede přes balík | makro |
| 3 | Balíky kloužou po spirálovém skluzu | sleduje je shora |
| 4 | Řada kamionů u ramp, vrata se postupně zvedají | dlouhý boční průjezd |
| 5 | Pneumatiky kamionu na mokrém asfaltu, odstřikuje voda | nízko u kola |
| 6 | Zavírají se hydraulická vrata nákladového prostoru letadla | detail mechanismu |
| 7 | Letadlo stoupá, kamera se otočí do slunce a záblesk přejde na raketu | rychlé otočení kamery |

### S2 „Bez hranic“: Evropa ze vzduchu

| # | Záběr (2 s) | Kamera |
|---|---|---|
| 1 | Raketa vysoko v atmosféře, v pozadí zakřivení Země | sleduje ji z boku |
| 2 | Velké distribuční centrum s kamiony seřazenými v mřížce | dron přímo shora, rychlý přelet |
| 3 | Kamion na alpské dálnici v zasněžené krajině | dron za kamionem |
| 4 | Průlet uličkou mezi stohy kontejnerů | let dronu nízko |
| 5 | Příď kontejnerové lodi rozráží vlny | nízko u hladiny |
| 6 | Silueta letadla proti západu slunce nad světly města | široký záběr, sleduje letadlo |
| 7 | Dodávka zastaví za soumraku a bliknou jí světla | čelní pohled, záblesk přejde na raketu |

### S3 „Rychlost světla“: světlé, čisté záběry v duchu Arc

| # | Záběr (2 s) | Kamera |
|---|---|---|
| 1 | Start rakety za dne proti čistě modré obloze, bílý oblak kouře | švenk nahoru |
| 2 | V bílém minimalistickém studiu se krabice sama složí | statická kamera, trik jako animace po snímcích |
| 3 | Balík prolétne obrazem po pásu | rozmazání pohybem |
| 4 | Bílý kamion v bílém studiu, svítí světla | rychlá jízda kamery kolem vozu |
| 5 | Kontejnerová loď na tyrkysovém moři | dron přímo shora, geometrická kompozice |
| 6 | Kola nákladního letadla se odlepí od ranveje | nízko pod křídlem |
| 7 | Obloha s křížícími se kondenzačními stopami | stoupá vzhůru, navazuje na raketu |

---

## Rozlišení a export pro web

- **Generovat v 720p, formát 16:9.**
  - Muse ani jinak neumí. Seedance v 1080p stojí asi 2,5× víc.
  - Pod tmavým překryvem a při 2s střizích s rozmazaným pohybem rozdíl mezi 720p a 1080p prakticky není vidět.
- **Export:**
  - 1280×720, 25 fps, bez zvukové stopy.
  - H.264 MP4 (CRF ~26, `+faststart`) a k tomu WebM (VP9 nebo AV1), cíl je 3–5 MB na 14 s.
  - Statický obrázek z prvního snímku (JPG/WebP), který se zobrazí, než se video načte.
- **Velké monitory (1440p, 27" a víc):** 720p je tu mírně měkké. Zakryje to překryv a jemné rozostření. Případně vybranou variantu později převzorkujeme na 1080p.
- **Mobil:** stačí `object-fit: cover`, tedy oříznutý střed obrazu. Na pomalých připojeních nebo se zapnutou úsporou dat se místo videa zobrazí jen statický obrázek.

## Odhad ceny

Ceny jsou z OpenRouteru ze dne 19. 12. 2026.

- **Muse Video 2:** 0,08 $ za sekundu, pouze 720p.
- **Seedance 2.6:** účtuje se po tokenech.
  - 720p: 11,70 $ za 1M tokenů.
  - 1080p: 12,80 $ za 1M tokenů.
  - Tokeny = šířka × výška × fps × sekundy / 1024. Počítám s 24 fps, tedy přibližně 0,25 $/s v 720p a 0,62 $/s v 1080p.

| | **A:** celé 14s video na jedno vygenerování (střihy dělá model) | **B:** 7 samostatných klipů po 4 s, z každého vystřihnu nejlepší 2 s |
|---|---|---|
| Muse 720p | 3 × 1,12 $ = **3,36 $** | 3 × 2,24 $ = **6,72 $** |
| Seedance 720p | 3 × 3,54 $ = **10,61 $** | 3 × 7,08 $ = **21,23 $** |
| Seedance 1080p | 3 × 8,71 $ = **26,13 $** | 3 × 17,42 $ = **52,25 $** |

**Doporučuji postup B v 720p: přibližně 28 $.** S rezervou asi 20 % na opravu nepovedených záběrů vychází **kolem 34 $**.
- **Proč B:** rytmus přesně po 2 s, rovnoměrná kvalita záběrů, odpadne slabší začátek a konec každého klipu a nepovedený záběr jde vygenerovat znovu sám.
- **Levnější postup A** stojí asi 14 $. Model ale sám neudrží přesné 2s střihy a celé video je k dispozici jen jako jeden celek.
