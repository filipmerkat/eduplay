export type PriceCategory = 'rođendani' | 'dodaci' | 'slobodna_igra' | 'radionice';

export interface PriceItem {
  id: string;
  code: string;
  name: string;
  category: PriceCategory;
  unit: string;
  price: number;
  basePrice: number;
  onSale: boolean;
}

export const ANCHOR_DATE = '10. 9. 2026.';
export const ANCHOR_DATE_CSV = '10.09.2026.';

export const PRICE_LIST: PriceItem[] = [
  // Rođendanski paketi
  {
    id: 'birthday-10',
    code: 'ROD-10',
    name: 'Rođendanski paket – Mala grupa (do 10 djece, 2h)',
    category: 'rođendani',
    unit: 'paket',
    price: 170,
    basePrice: 170,
    onSale: false,
  },
  {
    id: 'birthday-15',
    code: 'ROD-15',
    name: 'Rođendanski paket – Srednja grupa (do 15 djece, 2h)',
    category: 'rođendani',
    unit: 'paket',
    price: 220,
    basePrice: 220,
    onSale: false,
  },
  {
    id: 'birthday-20',
    code: 'ROD-20',
    name: 'Rođendanski paket – Velika grupa (do 20 djece, 2h)',
    category: 'rođendani',
    unit: 'paket',
    price: 250,
    basePrice: 250,
    onSale: false,
  },
  {
    id: 'birthday-25',
    code: 'ROD-25',
    name: 'Rođendanski paket – Maksimalna grupa (do 25 djece, 2h)',
    category: 'rođendani',
    unit: 'paket',
    price: 280,
    basePrice: 280,
    onSale: false,
  },
  {
    id: 'birthday-extra-child',
    code: 'ROD-DOD',
    name: 'Rođendan – Dodatno dijete iznad 25 djece',
    category: 'rođendani',
    unit: 'dijete',
    price: 12,
    basePrice: 12,
    onSale: false,
  },

  // Slavljenički dodaci (fiksne cijene)
  {
    id: 'addon-facepaint',
    code: 'DOD-FP',
    name: 'Face painting s Hanom Peranić Kolić',
    category: 'dodaci',
    unit: 'dijete',
    price: 5,
    basePrice: 5,
    onSale: false,
  },
  {
    id: 'addon-photography',
    code: 'DOD-FOT',
    name: 'Fotografiranje proslave s Elison Benčić (1 sat)',
    category: 'dodaci',
    unit: 'sat',
    price: 80,
    basePrice: 80,
    onSale: false,
  },
  {
    id: 'addon-pinjata',
    code: 'DOD-PIN',
    name: 'Tematska pinjata s punjenjem',
    category: 'dodaci',
    unit: 'kom',
    price: 40,
    basePrice: 40,
    onSale: false,
  },
  {
    id: 'addon-polaroid',
    code: 'DOD-POL',
    name: 'Polaroid slike i album (10 fotografija)',
    category: 'dodaci',
    unit: 'kom',
    price: 30,
    basePrice: 30,
    onSale: false,
  },

  // Slobodna igra
  {
    id: 'freeplay-1c-1h',
    code: 'IGR-1D-1H',
    name: 'Slobodna igra – 1 dijete (1 sat)',
    category: 'slobodna_igra',
    unit: '1 sat',
    price: 7,
    basePrice: 7,
    onSale: false,
  },
  {
    id: 'freeplay-1c-2h',
    code: 'IGR-1D-2H',
    name: 'Slobodna igra – 1 dijete (2 sata)',
    category: 'slobodna_igra',
    unit: '2 sata',
    price: 13,
    basePrice: 13,
    onSale: false,
  },
  {
    id: 'freeplay-1c-3h',
    code: 'IGR-1D-3H',
    name: 'Slobodna igra – 1 dijete (3 sata)',
    category: 'slobodna_igra',
    unit: '3 sata',
    price: 19,
    basePrice: 19,
    onSale: false,
  },
  {
    id: 'freeplay-2c-1h',
    code: 'IGR-2D-1H',
    name: 'Slobodna igra – 2 djece, braća/sestre (1 sat)',
    category: 'slobodna_igra',
    unit: '1 sat',
    price: 13,
    basePrice: 13,
    onSale: false,
  },
  {
    id: 'freeplay-2c-2h',
    code: 'IGR-2D-2H',
    name: 'Slobodna igra – 2 djece, braća/sestre (2 sata)',
    category: 'slobodna_igra',
    unit: '2 sata',
    price: 24,
    basePrice: 24,
    onSale: false,
  },
  {
    id: 'freeplay-2c-3h',
    code: 'IGR-2D-3H',
    name: 'Slobodna igra – 2 djece, braća/sestre (3 sata)',
    category: 'slobodna_igra',
    unit: '3 sata',
    price: 35,
    basePrice: 35,
    onSale: false,
  },

  // Edukativne radionice
  {
    id: 'workshop-ilse-single',
    code: 'RAD-ILS-1',
    name: 'Radionice s Ilse Bošković Duić – pojedinačna radionica',
    category: 'radionice',
    unit: 'radionica',
    price: 25,
    basePrice: 25,
    onSale: false,
  },
  {
    id: 'workshop-ilse-monthly',
    code: 'RAD-ILS-4',
    name: 'Radionice s Ilse Bošković Duić – mjesečni paket (4x radionice)',
    category: 'radionice',
    unit: 'paket (4x)',
    price: 90,
    basePrice: 90,
    onSale: false,
  },
  {
    id: 'workshop-luize-single',
    code: 'RAD-LUI-1',
    name: 'Senzomotoričke radionice s Luize – pojedinačna radionica',
    category: 'radionice',
    unit: 'radionica',
    price: 20,
    basePrice: 20,
    onSale: false,
  },
  {
    id: 'workshop-luize-monthly',
    code: 'RAD-LUI-M',
    name: 'Senzomotoričke radionice s Luize – mjesečni paket',
    category: 'radionice',
    unit: 'mjesečni paket',
    price: 70,
    basePrice: 70,
    onSale: false,
  },
];

export const PRICES = {
  birthday10: PRICE_LIST.find((p) => p.id === 'birthday-10')!,
  birthday15: PRICE_LIST.find((p) => p.id === 'birthday-15')!,
  birthday20: PRICE_LIST.find((p) => p.id === 'birthday-20')!,
  birthday25: PRICE_LIST.find((p) => p.id === 'birthday-25')!,
  birthdayExtraChild: PRICE_LIST.find((p) => p.id === 'birthday-extra-child')!,
  addonFacepaint: PRICE_LIST.find((p) => p.id === 'addon-facepaint')!,
  addonPhotography: PRICE_LIST.find((p) => p.id === 'addon-photography')!,
  addonPinjata: PRICE_LIST.find((p) => p.id === 'addon-pinjata')!,
  addonPolaroid: PRICE_LIST.find((p) => p.id === 'addon-polaroid')!,
  freeplay1c1h: PRICE_LIST.find((p) => p.id === 'freeplay-1c-1h')!,
  freeplay1c2h: PRICE_LIST.find((p) => p.id === 'freeplay-1c-2h')!,
  freeplay1c3h: PRICE_LIST.find((p) => p.id === 'freeplay-1c-3h')!,
  freeplay2c1h: PRICE_LIST.find((p) => p.id === 'freeplay-2c-1h')!,
  freeplay2c2h: PRICE_LIST.find((p) => p.id === 'freeplay-2c-2h')!,
  freeplay2c3h: PRICE_LIST.find((p) => p.id === 'freeplay-2c-3h')!,
  workshopIlseSingle: PRICE_LIST.find((p) => p.id === 'workshop-ilse-single')!,
  workshopIlseMonthly: PRICE_LIST.find((p) => p.id === 'workshop-ilse-monthly')!,
  workshopLuizeSingle: PRICE_LIST.find((p) => p.id === 'workshop-luize-single')!,
  workshopLuizeMonthly: PRICE_LIST.find((p) => p.id === 'workshop-luize-monthly')!,
};

/** Formats a numeric EUR value using Croatian decimal comma notation, e.g. "170,00 €" */
export function formatEurDecimal(amount: number): string {
  return `${amount.toFixed(2).replace('.', ',')} €`;
}

/** Formats the statutory anchor price label: "Cijena na 10. 9. 2026.: XX,XX €" */
export function formatAnchorPrice(basePrice: number): string {
  return `Cijena na ${ANCHOR_DATE}: ${formatEurDecimal(basePrice)}`;
}
