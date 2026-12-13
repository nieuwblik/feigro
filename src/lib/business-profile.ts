// The exact Google listing supplied by FEIGRO; shared by review buttons and SEO.
export const GOOGLE_BUSINESS_PROFILE_URL = 'https://www.google.com/maps/place//data=!4m3!3m2!1s0x9bc94068b7eadab:0x71901b1d16ad7592!12e1?source=g.page.m.nd._&laa=nmx-reviews-dialog';

/**
 * Vestigingsadres zoals FEIGRO het zelf publiceert. Eén bron voor footer,
 * structured data en eventuele andere vermeldingen, zodat ze nooit afwijken.
 */
export const BUSINESS_ADDRESS = {
  street: 'De Zwaan 40',
  postalCode: '1601 MS',
  city: 'Enkhuizen',
  country: 'Nederland'
} as const;

/** Geformatteerd adres zoals het op de site staat. */
export const BUSINESS_ADDRESS_LINE = `${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.postalCode} ${BUSINESS_ADDRESS.city}`;

/**
 * Klikbare link naar de locatie op Google Maps. De generic search-URL werkt
 * voor elk adres, ook als de listing zelf een andere pin heeft.
 */
export const BUSINESS_ADDRESS_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_ADDRESS_LINE)}`;

/** KvK-nummer zoals FEIGRO het zelf publiceert. */
export const KVK_NUMBER = '42187320';
