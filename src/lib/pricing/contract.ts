// AA-6268: the approved public prices for one market, as returned by the API's GET /public/pricing.
// Anything that doesn't match exactly is refused: the page then shows no price rather than a wrong one.

export type PublicOffer = {
  offerCode: string;
  offerVersion: number;
  customerType: "FAMILY" | "INDIVIDUAL_TUTOR" | "ORGANISATION";
  packageCode: string;
  packageName: string;
  packageKind: "free" | "base" | "addon";
  includedLearners: number;
  currencyCode: string;
  amountMinor: number;
  billingPeriod: "none" | "month" | "year";
  billingInterval: number;
  compatibleBaseOfferCode: string | null;
  priceIncludesTax: boolean | null;
  taxLabel: string | null;
};

export type PublicPricing = {
  market: string;
  catalogueVersion: string;
  refreshAfterSeconds: number;
  offers: PublicOffer[];
};

const isCount = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
const oneOf = <T extends string>(value: unknown, allowed: readonly T[]): T => {
  if (!allowed.includes(value as T)) throw new Error("Unexpected pricing value");
  return value as T;
};
const text = (value: unknown): string => {
  if (typeof value !== "string" || !value.trim())
    throw new Error("Missing pricing text");
  return value;
};
const textOrNull = (value: unknown) =>
  value === null || value === undefined ? null : text(value);

function readOffer(value: unknown): PublicOffer {
  const item = value as Record<string, unknown>;
  if (!item || typeof item !== "object") throw new Error("Invalid offer");
  // A private invitation price must never reach a public page, whatever the source says.
  if (item.eligibilityProgramme) throw new Error("Private offer in public pricing");
  if (
    !isCount(item.amountMinor) ||
    !isCount(item.offerVersion) ||
    !isCount(item.includedLearners) ||
    !isCount(item.billingInterval) ||
    !/^[A-Z]{3}$/.test(String(item.currencyCode))
  )
    throw new Error("Invalid offer amount");
  if (item.amountMinor > 0 && typeof item.priceIncludesTax !== "boolean")
    throw new Error("Price without a tax basis");
  return {
    offerCode: text(item.offerCode),
    offerVersion: item.offerVersion,
    customerType: oneOf(item.customerType, ["FAMILY", "INDIVIDUAL_TUTOR", "ORGANISATION"]),
    packageCode: text(item.packageCode),
    packageName: text(item.packageName),
    packageKind: oneOf(item.packageKind, ["free", "base", "addon"]),
    includedLearners: item.includedLearners,
    currencyCode: String(item.currencyCode),
    amountMinor: item.amountMinor,
    billingPeriod: oneOf(item.billingPeriod, ["none", "month", "year"]),
    billingInterval: item.billingInterval,
    compatibleBaseOfferCode: textOrNull(item.compatibleBaseOfferCode),
    priceIncludesTax:
      typeof item.priceIncludesTax === "boolean" ? item.priceIncludesTax : null,
    taxLabel: textOrNull(item.taxLabel),
  };
}

export function readPublicPricing(value: unknown, market: string): PublicPricing {
  const data = value as Record<string, unknown>;
  if (!data || typeof data !== "object" || !Array.isArray(data.offers))
    throw new Error("Invalid pricing response");
  // Another market's prices are never an acceptable answer.
  if (data.market !== market) throw new Error("Pricing for a different market");
  const refresh = data.refreshAfterSeconds;
  if (!isCount(refresh) || refresh < 1) throw new Error("Invalid refresh time");
  return {
    market,
    catalogueVersion: text(data.catalogueVersion),
    refreshAfterSeconds: Math.min(refresh, 60),
    offers: data.offers.map(readOffer),
  };
}
