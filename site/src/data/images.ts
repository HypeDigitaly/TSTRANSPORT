/** Mapování obrázků (plán kap. 4). Zdroj: BackgroundImages/web → src/assets/img */
import S1 from '@/assets/img/S1_preprava-doruceni.webp';
import S2 from '@/assets/img/S2_stehovani-domacnosti.webp';
import S3 from '@/assets/img/S3_firemni-stehovani.webp';
import S4 from '@/assets/img/S4_skladovani-logistika.webp';
import S5 from '@/assets/img/S5_import-export-vozidel.webp';
import K6 from '@/assets/img/K6_baleni.webp';
import P1 from '@/assets/img/P1_1-kontakt.webp';
import P2 from '@/assets/img/P2_2-rezervace.webp';
import P3 from '@/assets/img/P3_3-zabaleni.webp';
import P4 from '@/assets/img/P4_4-doruceni.webp';
import B1 from '@/assets/img/B1_vozovy-park.webp';
import B2 from '@/assets/img/B2_sledovani-zasilek.webp';
import B3 from '@/assets/img/B3_pojisteni-pece.webp';
import B4 from '@/assets/img/B4_ekologie.webp';
import X1 from '@/assets/img/X1_pro-firmy.webp';
import X6 from '@/assets/img/X6_specialni-nadrozmer.webp';
import X7 from '@/assets/img/X7_kariera-ridic.webp';
import C1 from '@/assets/img/C1_cta-24-7.webp';
import poster from '@/assets/hero-poster.jpg';
import logo from '@/assets/logo.png';

/** Úvod: karty služeb 01–05 (S3 = „Balení a rozbalování“) */
export const homeServiceImg = { preprava: S1, stehovani: S2, baleni: S3, skladovani: S4, vozidla: S5 } as const;
/** Služby: detail 01–05 (03 = K6_baleni) */
export const detailImg = { preprava: S1, stehovani: S2, baleni: K6, skladovani: S4, vozidla: S5 } as const;
export const stepsImg = [P1, P2, P3, P4];
export const featsImg = [B1, B2, B3, B4, X7, X1];
export const ctaImg = C1;
export const servicesHeroImg = X6;
export const heroPoster = poster;
export const logoImg = logo;
