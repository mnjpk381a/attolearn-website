import countries from "@/data/pricing-countries.json";

// AA-6268: this file holds the country list and formatting only. Prices come from the approved commercial
// catalogue through /api/pricing. Never add an amount here; src/data/pricing.json is the workbook record (AA-6005)
// and is not shown to visitors.

export type PricingCountry = { code: string; name: string };

export const pricingCountries: PricingCountry[] = countries;

const codes = new Set(pricingCountries.map((country) => country.code));

export function isListedCountry(
  code: string | null | undefined,
): code is string {
  return !!code && codes.has(code.toUpperCase());
}

function minorDigits(currency: string): number {
  return (
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).resolvedOptions().maximumFractionDigits ?? 2
  );
}

/**
 * 1900 AUD → "AUD 19", 1250 AUD → "AUD 12.50", 1500 JPY → "JPY 1,500": currency code first, as the page has always
 * shown. Whole amounts have no decimals; anything else shows the currency's own decimals.
 */
export function formatMinorPrice(currency: string, amountMinor: number): string {
  const digits = minorDigits(currency);
  const whole = amountMinor % 10 ** digits === 0;
  const format = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: whole ? 0 : digits,
    maximumFractionDigits: whole ? 0 : digits,
  });
  return `${currency} ${format.format(amountMinor / 10 ** digits)}`;
}

export const PRICING_COUNTRY_STORAGE_KEY = "attolearn.pricing.country";
