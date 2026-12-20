# TS Transport: finální scénář videa na pozadí Hero sekce

Smyčka trvá **11 s** a má **7 záběrů**. Úvodní záběr s raketou je dlouhý 2 s, ostatních šest po 1,5 s.
Video vede od vesmíru až ke dveřím zákazníka a pak se smyčkou vrací zpátky do vesmíru.
Obsahuje všechny druhy dopravy ze zdrojových textů:
- letecká doprava
- námořní doprava
- železniční doprava
- kamiony
- import a export vozidel
- dodávky
- stěhování a balení

## Záběry

| # | Délka | Doprava | Záběr | Návrh promptu (EN) |
|---|---|---|---|---|
| 1 | 2,0 s | **Vesmír a raketa** | Raketa letí vesmírem nad noční Zemí se sítí světel měst, motory září | Cinematic shot, a sleek white rocket flying through space above the night side of Earth, city lights glowing below, engine plume glowing blue, camera tracking alongside, dark teal-navy tones, photoreal |
| 2 | 1,5 s | **Letecká** | Nákladní letadlo stoupá nocí s rozsvícenými světly na křídlech | Large unmarked white cargo jet climbing through the night sky, wing lights blinking, low angle tracking shot, cold blue tones |
| 3 | 1,5 s | **Námořní** | Kontejnerová loď za soumraku, dron letí nad přídí | Aerial drone shot flying fast over a container ship at blue hour, rows of plain containers, wake on dark water, no text |
| 4 | 1,5 s | **Železniční** | Nákladní vlak s kontejnery projíždí nocí, světla se rozmazávají pohybem | Freight train with plain containers speeding through the night, motion blur, side tracking shot, cold blue light |
| 5 | 1,5 s | **Kamion** | Bílý kamion na noční dálnici, za ním světelné stopy | Top-down drone shot of a white unmarked semi-truck on a night highway, long light trails, fast forward motion |
| 6 | 1,5 s | **Import a export vozidel** | Autotransportér s auty jede po silnici za soumraku | Car transporter truck carrying new cars driving on a highway at dusk, tracking shot from the side, unmarked, cinematic |
| 7 | 1,5 s | **Dodávka, stěhování a balení** | Bílá dodávka u domu, otevřené zadní dveře, uvnitř zabalené krabice a nábytek, kamera se zvedne k noční obloze | White unmarked delivery van parked at night, rear doors open revealing neatly packed moving boxes and wrapped furniture, camera tilts up to the starry sky |

Pohyb kamery k obloze na konci záběru 7 navazuje na vesmír v záběru 1, takže smyčka nemá viditelný šev.

## Pravidla pro všechny záběry

- **Barvy:** noc nebo modrá hodina, stíny tmavě petrolejové (#031e25), akcenty modré TS (#1884E4).
- **Nápisy a loga:** žádné.
- **Lidé:** žádné detaily tváří.
- **Zvuk:** žádný.
- **Kompozice:** střed obrazu klidnější, protože tam bude nadpis.

## Výroba a cena

**Výroba:**
- Každý záběr se vygeneruje jako klip dlouhý 4 s, což je nejkratší délka, kterou modely umí.
- Z každého klipu se vystřihne nejlepší úsek dlouhý 1,5–2 s.
- Výstup: 720p, 16:9.

**Tři varianty bez dalšího generování:** z každého 4s klipu jde použít jiný úsek a lze měnit pořadí záběrů 2–7. Raketa zůstává vždy první.

**Postup a cena:**

| Krok | Muse Video 2 (0,08 $/s) | Seedance 2.6 (~0,25 $/s) |
|---|---|---|
| 1. Test: raketa a kamion v obou modelech | 0,64 $ | ~2,02 $ |
| 2. Zbylých 5 záběrů ve vítězném modelu | 1,60 $ | ~5,06 $ |
| **Celkem** | **~4,26 $**, pokud vyhraje Muse | **~7,72 $**, pokud vyhraje Seedance |

S rezervou na 2–3 přegenerování vychází celkem **asi 5–11 $**.

**Web:** MP4 a WebM, bez zvuku, kolem 2 MB, plus statický obrázek pro dobu před načtením videa.

---

## Kolo 2: lidé v procesu a prolínačky podle inspiračního videa

Vychází ze schváleného videa `Inspirace/landingPage_HeroSection_VideoInspiration.mp4`.

**Co jsem z inspirace převzal:**
- obsah záběrů: start rakety, astronaut, objednávka po telefonu, nakládání, loď, přístav, vlak, dodávka shora, kurýr s deskou na klip, předání balíku a stěhování sedačky;
- prolínačky místo tvrdých střihů;
- skuteční lidé s viditelnými tvářemi.

**Varianty:** každá má 14 záběrů, prolínačky 0,5 s a smyčku, jejíž konec plynule přejde na začátek.

| Varianta | Atmosféra | Délka | Pořadí záběrů |
|---|---|---|---|
| **C2 · Noc s lidmi** | rozšířená varianta C, noc | 21,5 s | raketa → astronaut → telefonní objednávka → pás → balení → nakládání dodávky → letadlo → loď → vlak → kamion → autotransportér → stěhování sedačky → předání u dveří → dodávka a hvězdy |
| **D · Ranní směna** | úsvit, samé nové záběry | 23,1 s | raketa při východu slunce → vykládka vozíkem → třídění a skenování → balení nábytku → kurýr s deskou na klip → nakládání letadla → přístavní jeřáb → vlak na mostě → kamion v kopcích → auto na autotransportér → kurýr zavírá dodávku → dodávka shora → stěhování po schodech → předání a obloha |
| **E · Denní provoz** | den, samé nové záběry, nejblíž inspiraci | 24,1 s | start z rampy → oběžná dráha → dispečer 24/7 → vychystání z regálu → fóliování palety → zavření kamionu → kamion na dálnici → kontejner na vlak → přístav shora → přistání letadla → auto z autotransportéru → stěhování křesla → usměvavý kurýr → předání v kanceláři a obloha |

**Cena kola 2:** 12,61 $ (33 klipů z Muse a 2 rakety ze Seedance).
**Celkem za video:** 16,89 $.
