/**
 * Firemní údaje a mapování obrázků. Jediné místo pro kontakty.
 * IČO / OR / sídlo: ARES + veřejný rejstřík (ověřeno 20. 12. 2026).
 * Sídlo změněno 21. 5. 2025 (dříve Doubravská 1615/28, Trnovany); aktuální adresu potvrdil uživatel.
 */
export const company = {
  name: 'T&S Transport s.r.o.',
  brand: 'TS Transport',
  url: 'https://www.tstransport.cz',
  phoneE164: '+420608764854',
  phoneTel: 'tel:+420608764854',
  phoneIntl: '+420 608 764 854',
  email: 'tstransport@post.cz',
  ico: '09696547',
  dic: 'CZ09696547',
  registryFile: 'C 46204',
  address: {
    street: 'Pražská 3259',
    district: '' as string,
    postalCode: '415 01',
    city: 'Teplice',
    country: 'CZ',
  },
  mapUrl: 'https://maps.google.com/?q=Pra%C5%BEsk%C3%A1%203259%2C%20415%2001%20Teplice',
  foundingYear: 2020,
} as const;
