import countries from "@/data/countries.json";

/** Countries a visitor can choose. Being listed does not mean paid plans are on sale there. */
export const pricingCountries: { /** ISO 3166-1 alpha-2 */ code: string; name: string }[] = countries;

const codes = new Set(pricingCountries.map((country) => country.code));

export function isListedCountry(code: string | null | undefined): code is string {
  return !!code && codes.has(code.toUpperCase());
}

export const PRICING_COUNTRY_STORAGE_KEY = "attolearn.pricing.country";
