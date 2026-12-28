export const AFFILIATE_COUNTRY_STORAGE_KEY = "attolearn-affiliate-country-v2";

export const affiliateCountries = [
  { code: "AU", label: "Australia" },
  { code: "GB", label: "United Kingdom" },
  { code: "US", label: "United States" },
  { code: "CA", label: "Canada" },
  { code: "NZ", label: "New Zealand" },
  { code: "SG", label: "Singapore" },
  { code: "PK", label: "Pakistan" },
  { code: "OTHER", label: "Another country" },
] as const;

export type AffiliateCountry = (typeof affiliateCountries)[number]["code"];

export function isAffiliateCountry(value: string | null | undefined): value is AffiliateCountry {
  return affiliateCountries.some((country) => country.code === value);
}
