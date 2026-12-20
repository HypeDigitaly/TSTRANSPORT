# TS Transport – plán background obrázků

Zdroj: `Inspirace/landingPage_MainDesign_Inspiration.mp4` (Arc web), `Inspirace/MainDesignStyle.txt`, `Sources/Texts/01.txt`, `02.txt`.

## 1. Služby TS Transport (ze zdrojových textů)

| # | Služba | Co to je |
|---|---|---|
| 1 | Přeprava / doručování | lokální + mezinárodní, balíky, 1–2 dny |
| 2 | Letecká přeprava | rychlé, časově citlivé zásilky |
| 3 | Námořní přeprava | velké objemy, levněji |
| 4 | Pozemní přeprava | kamion + železnice |
| 5 | Stěhování | firmy, kanceláře, domácnosti, i mezinárodní |
| 6 | Balení a rozbalování | pečlivé zabalení cenností |
| 7 | Skladování | krátkodobé i dlouhodobé, zabezpečené sklady |
| 8 | Logistika a dodávky | kompletace, příprava zásilek, přeprava mezi sklady |
| 9 | Import / export vozidel | osobní auta až nákladní, celní agenda |
| + | Vlastní vozový park | nákladní a speciální vozy |
| + | Non-stop 24/7 | telefon 608 764 854 |

## 2. Sekce webu podle Arc designu (pořadí)

| # | Sekce (Arc) | Sekce TS Transport | Obrázek? |
|---|---|---|---|
| 1 | Hero – full-screen video | Hero video „Rychlost a spolehlivost“ | ✅ hotové video |
| 2 | Bílý pruh s větou | „Kompletní profesionální logistická služba.“ | ❌ jen text |
| 3 | Sport / Coast / Work – full-screen foto, velký nadpis nahoře, tlačítka dole | 4 hlavní služby, každá přes celou obrazovku | ✅ 4× 16:9 |
| 4 | Tmavý pruh #031e25 + karusel karet | „Jak to dopravíme“ – 6 karet typů přepravy | ✅ 6× 3:4 |
| 5 | Full-screen slideshow s lidmi („Endless possibility…“) | „Jak pracujeme“ – 4 kroky | ✅ 4× 16:9 |
| 6 | (light) | Recenze | ⚪ volitelně 1× |
| 7 | (light) | FAQ | ❌ jen text |
| 8 | Full-screen CTA | „Volejte 24/7“ | ✅ 1× 16:9 |
| 9 | Plovoucí mini karta „Book a demo“ | „Nezávazná poptávka“ | ♻️ ořez z jiného obrázku |

## 3. Obrázky + krátké prompty

### Sekce 3 – hlavní služby (16:9, full-screen)

| ID | Služba | Co v obrázku | Prompt (EN) |
|---|---|---|---|
| S1 | Přeprava a doručení | bílá dodávka jede po silnici v krajině, nízký úhel | white unmarked delivery van driving on a winding road through green hills, low angle, motion |
| S2 | Stěhování | 2 stěhováci nesou gauč do světlého bytu | two movers in plain work uniforms carrying a sofa into a bright modern apartment, boxes around |
| S3 | Skladování | velký čistý sklad, vysoké regály, skladník s vozíkem | vast clean modern warehouse, tall pallet racks, worker with forklift, soft daylight from skylights |
| S4 | Import / export vozidel | auta na autotransportéru, přístav při západu slunce | car carrier truck loaded with new cars at a seaport at golden hour, ship in background |

### Sekce 4 – karty typů přepravy (3:4, na výšku)

| ID | Karta | Co v obrázku | Prompt (EN) |
|---|---|---|---|
| K1 | Letecky | nákladní letadlo, nakládání palet | cargo plane on apron, pallets loaded into open nose, dusk |
| K2 | Po moři | kontejnerová loď shora | aerial top-down container ship on deep teal sea, white wake |
| K3 | Kamionem | kamion na dálnici shora | aerial truck on empty highway through forest |
| K4 | Vlakem | nákladní vlak na mostě | freight train crossing a stone bridge, aerial, morning mist |
| K5 | Expres balíky | kurýr předává balík u dveří | courier handing a parcel to a smiling customer at the door |
| K6 | Balení | ruce balí křehké věci do fólie | hands wrapping fragile items in bubble wrap into a cardboard box, close-up |

### Sekce 5 – Jak pracujeme (16:9, lidé)

| ID | Krok | Co v obrázku | Prompt (EN) |
|---|---|---|---|
| P1 | Kontakt | dispečerka s headsetem, úsměv | smiling dispatcher with headset at bright logistics office, screens blurred |
| P2 | Rezervace | koordinátor s tabletem u kamionu | logistics coordinator with tablet next to a truck at loading dock |
| P3 | Zabalení | tým balí krabice v bytě | packing team in plain uniforms taping boxes in a living room |
| P4 | Doručení | předání krabice u nového domu | mover handing a box to a happy family at their new house door |

### Sekce 6 + 8

| ID | Sekce | Co v obrázku | Prompt (EN) |
|---|---|---|---|
| R1 | Recenze (volitelně) | rodina mezi krabicemi v novém bytě | happy family unpacking boxes in a new sunny apartment |
| C1 | CTA 24/7 | kamion v noci na dálnici, světla | truck on highway at blue hour, light trails, calm sky with space for text |

## 4. Společný styl (přidat ke každému promptu)

```
photorealistic, cinematic, natural daylight, muted teal-navy color grade, Arc-style clean composition,
calm empty area for headline text, subject centered, no text, no logos, no watermarks,
unmarked vehicles and plain workwear, real people with natural faces, ultra sharp, 8K detail
```

## 5. Technika

- Rozlišení: cíl 2560×1440 (16:9) a 1440×1920 (3:4), export WebP.
- Subjekt uprostřed, aby šel ořez na mobil (9:16).
- Nahoře klidná plocha (nadpis), dole klidná plocha (tlačítka) – jako Arc.
- Celkem: 4 + 6 + 4 + 1 (+1 volitelně) = **15–16 obrázků**.

## 6. Snímky z videa vs. nové obrázky (test)

- Videa jsou 1280×720 = 0,9 Mpx. Pozadí potřebuje 2560×1440 = 3,7 Mpx (4× víc).
- Test: snímky e11 a d02 zvětšené na 2560 → rozmazané, pohybová neostrost, rozmazané obličeje.
- Karty 3:4 z 16:9 videa: max 405×540 px → nepoužitelné.
- Verdikt: **hybrid** – snímek z videa jako referenční obrázek → image model vygeneruje novou ostrou fotku ve 2K/4K se stejnou scénou a barvami.
- Ukázky: `test_snimky_z_videa/`

## 7. Kontrola zdrojů – co chybělo (doplněno)

| Ve zdrojích | Bylo v plánu? | Nový obrázek |
|---|---|---|
| Firemní a kancelářské stěhování | ❌ | S3 – stěhováci nesou stoly/PC v kanceláři, přepravky |
| Mezinárodní stěhování (recenze Leipzig) | ⚠️ | do S2 – stěhovací kamion na dálnici v Evropě |
| Rozbalování | ⚠️ volitelně | R1 – nyní doporučeno (rodina rozbaluje v novém bytě) |
| Kompletace, příprava zásilek, mezi sklady | ❌ | do S4 – skenování a třídění balíků ve skladu |
| Sledování zásilek | ❌ | B2 – kurýr skenuje balík čtečkou |
| Vlastní vozový park + speciální vozidla | ❌ | B1 – řada kamionů a dodávek na dvoře |
| Pojištění, šetrná manipulace | ❌ | B3 – opatrné balení piana/obrazu do deky |
| Ekologie a moderní technologie | ❌ | B4 – elektrická dodávka u nabíječky |
| Import/export i těžkých nákladních vozů, cla | ⚠️ | do S5 – auta najíždějí na loď (ro-ro) v přístavu |

### Aktualizovaný seznam (21 obrázků)

| Sekce | Obrázky |
|---|---|
| Hlavní služby 16:9 | S1 Přeprava a doručení · S2 Stěhování domácností · S3 Firemní stěhování · S4 Skladování a logistika · S5 Import/export vozidel |
| Karty přepravy 3:4 | K1 Letecky · K2 Po moři · K3 Kamionem · K4 Vlakem · K5 Expres balíky · K6 Balení |
| Proč my 3:4 (nová sekce, jako Arc „More power…“) | B1 Vlastní vozový park · B2 Sledování zásilek · B3 Pojištění a péče · B4 Ekologie |
| Jak pracujeme 16:9 | P1 Kontakt · P2 Rezervace · P3 Zabalení · P4 Doručení |
| Recenze 16:9 | R1 Rozbalování v novém bytě |
| CTA 16:9 | C1 Volejte 24/7 |
