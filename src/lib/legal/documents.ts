// AA-6100: AttoLearn's legal documents, in the order the footer lists them.
//
// `lastUpdated` is the date shown on each page. Change it only when legal has approved a new text and that text goes
// live in the same release. The current dates are when the published wording first went live on this site
// (4 August 2026): none of the wording has changed since. Legal confirms or replaces them on approval
// (docs/AA-6100-legal-review.md).
export type LegalDocument = {
  key: "terms" | "privacy" | "refund" | "cancellation" | "delivery";
  /** The page heading and the footer label. */
  title: string;
  path: string;
  /** ISO date, YYYY-MM-DD. */
  lastUpdated: string;
};

export const LEGAL_DOCUMENTS: readonly LegalDocument[] = [
  {
    key: "terms",
    title: "Terms of Use",
    path: "/termsofservice",
    lastUpdated: "2026-08-04",
  },
  {
    key: "privacy",
    title: "Privacy Policy",
    path: "/privacypolicy",
    lastUpdated: "2026-08-04",
  },
  {
    key: "refund",
    title: "Refund Policy",
    path: "/refundpolicy",
    lastUpdated: "2026-08-04",
  },
  {
    key: "cancellation",
    title: "Cancellation Policy",
    path: "/cancellationpolicy",
    lastUpdated: "2026-08-04",
  },
  {
    key: "delivery",
    title: "Shipping and Delivery Policy",
    path: "/shippingdeliverypolicy",
    lastUpdated: "2026-08-04",
  },
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-08-04" → "4 August 2026". Fixed format so the server and browser always agree. */
export function formatLegalDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) throw new Error(`Legal date must be YYYY-MM-DD, got "${iso}"`);
  const [, year, month, day] = match;
  const monthName = MONTHS[Number(month) - 1];
  if (!monthName || Number(day) < 1 || Number(day) > 31)
    throw new Error(`Invalid legal date "${iso}"`);
  return `${Number(day)} ${monthName} ${year}`;
}

export function legalDocument(key: LegalDocument["key"]): LegalDocument {
  const doc = LEGAL_DOCUMENTS.find((d) => d.key === key);
  if (!doc) throw new Error(`Unknown legal document "${key}"`);
  return doc;
}
