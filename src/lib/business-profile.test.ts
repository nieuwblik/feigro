import { describe, expect, it } from 'vitest';
import {
  BUSINESS_ADDRESS_LINE,
  BUSINESS_ADDRESS_MAPS_URL,
  GOOGLE_BUSINESS_PROFILE_URL,
  KVK_NUMBER
} from './business-profile';
import { generateLocalBusinessSchema, generateOrganizationSchema } from './structured-data';

describe('FEIGRO Google business profile', () => {
  it('identifies the listing supplied by the owner', () => {
    expect(GOOGLE_BUSINESS_PROFILE_URL).toContain('0x9bc94068b7eadab:0x71901b1d16ad7592');
  });
  it('links both company schemas to the supplied listing', () => {
    const url = 'https://www.google.com/maps/place//data=!4m3!3m2!1s0x9bc94068b7eadab:0x71901b1d16ad7592!12e1?source=g.page.m.nd._&laa=nmx-reviews-dialog';
    expect(generateOrganizationSchema().sameAs).toEqual([url]);
    expect(generateLocalBusinessSchema().sameAs).toEqual([url]);
  });
});

describe('FEIGRO vestigingsgegevens', () => {
  it('toont het KvK-nummer zoals de eigenaar het opgeeft', () => {
    expect(KVK_NUMBER).toBe('42187320');
  });
  it('toont het adres zoals de eigenaar het opgeeft', () => {
    expect(BUSINESS_ADDRESS_LINE).toBe('De Zwaan 40, 1601 MS Enkhuizen');
  });
  it('linkt het adres naar Google Maps', () => {
    expect(BUSINESS_ADDRESS_MAPS_URL).toBe(
      'https://www.google.com/maps/search/?api=1&query=De%20Zwaan%2040%2C%201601%20MS%20Enkhuizen'
    );
  });
  it('gebruikt het nieuwe adres in beide bedrijfsschema’s', () => {
    for (const schema of [generateOrganizationSchema(), generateLocalBusinessSchema()]) {
      expect(schema.address).toMatchObject({
        streetAddress: 'De Zwaan 40',
        postalCode: '1601 MS',
        addressLocality: 'Enkhuizen'
      });
    }
  });
});
