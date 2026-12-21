/** Mapování obrázků (design A2 „řídící centrum“). Zdroj: src/assets/img */
import M1 from '@/assets/img/M1_dispecink.jpg';
import M2 from '@/assets/img/M2_administrativa.jpg';
import S1 from '@/assets/img/S1_preprava-doruceni.webp';
import S2 from '@/assets/img/S2_stehovani-domacnosti.webp';
import S4 from '@/assets/img/S4_skladovani-logistika.webp';
import S5 from '@/assets/img/S5_import-export-vozidel.webp';
import K6 from '@/assets/img/K6_baleni.webp';
import P1 from '@/assets/img/P1_1-kontakt.webp';
import P4 from '@/assets/img/P4_4-doruceni.webp';
import N4 from '@/assets/img/N4_koordinace-ridicu.webp';
import N5 from '@/assets/img/N5_planovani-tras.webp';
import X3 from '@/assets/img/X3_mapa-sveta.webp';
import poster from '@/assets/hero-poster.jpg';
import logo from '@/assets/logo.png';

/** Hlavní služby 01 Dispečink, 02 Administrativa (fotky od klienta) */
export const paneImg = { dispecink: M1, administrativa: M2 } as const;
/** Doplňkové služby (karty na Úvodu i detail na Službách; ID = kotvy na Službách) */
export const extraImg = { preprava: S1, stehovani: S2, baleni: K6, skladovani: S4, vozidla: S5 } as const;
/** Jak pracujeme 01–04 */
export const stepsImg = [P1, N5, N4, P4];
/** Pozice výřezu u fotek na výšku (N4) */
export const stepsPos = ['', '', 'center 35%', ''];
export const ctaImg = X3;
export const servicesHeroImg = M1;
export const heroPoster = poster;
export const logoImg = logo;
