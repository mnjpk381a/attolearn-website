// Prices on this site come only from AttoLearn's approved, published catalogue (AA-6268).
// There is no stored copy and no other country's price to fall back to.

export type PublicOffer = {
  customerType: "FAMILY" | "INDIVIDUAL_TUTOR" | "ORGANISATION";
  packageCode: string;
  packageName: string;
  packageKind: "base" | "addon";
  includedLearners: number;
  marketCode: string;
  currencyCode: string;
  amountMinor: number;
  billingPeriod: string;
  billingInterval: number;
  priceIncludesTax: boolean | null;
  offerVersion: number;
};

export type PublicPrices = {
  market: string;
  offers: PublicOffer[];
  nextChangeAtUtc: string | null;
};

/** Accepts only a complete answer for the market that was asked for. */
export function readPrices(value: unknown, market: string): PublicPrices | null {
  const body = value as { success?: boolean; data?: Partial<PublicPrices> } | null;
  const data = body?.data;
  if (body?.success !== true || data?.market !== market || !Array.isArray(data.offers)) return null;
  const complete = data.offers.every(
    (offer) =>
      offer.marketCode === market &&
      /^[A-Z]{3}$/.test(offer.currencyCode) &&
      Number.isSafeInteger(offer.amountMinor) &&
      offer.amountMinor >= 0,
  );
  return complete ? { market, offers: data.offers, nextChangeAtUtc: data.nextChangeAtUtc ?? null } : null;
}

/** Paid plans of one audience, cheapest first. */
export function paidPlans(prices: PublicPrices | null, customerType: PublicOffer["customerType"], period: "month" | "year"): PublicOffer[] {
  return (prices?.offers ?? [])
    .filter((offer) => offer.customerType === customerType && offer.packageKind === "base" && offer.amountMinor > 0 && offer.billingPeriod === period && offer.billingInterval === 1)
    .sort((a, b) => a.amountMinor - b.amountMinor);
}

/** "AUD 11", "AUD 11.50", "JPY 1,200", "KWD 4.500": code first, and cents only when there are any. */
export function formatMinor(currency: string, amountMinor: number): string {
  const digits = new Intl.NumberFormat("en-US", { style: "currency", currency }).resolvedOptions().maximumFractionDigits ?? 2;
  const shown = amountMinor % 10 ** digits === 0 ? 0 : digits;
  return `${currency} ${new Intl.NumberFormat("en-US", { minimumFractionDigits: shown, maximumFractionDigits: shown }).format(amountMinor / 10 ** digits)}`;
}

export function taxNote(offer: PublicOffer): string {
  return offer.priceIncludesTax ? "Tax included" : "Plus tax, shown before you pay";
}
