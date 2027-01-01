import type { PublicOffer } from "@/lib/pricing/contract";
import type { PricingState } from "@/lib/pricing/usePublicPricing";

/** Why no paid price is on screen. Free accounts never depend on it. */
export function PriceStatus({ state }: { state: PricingState }) {
  const message =
    state.status === "loading"
      ? "Checking current prices…"
      : state.status === "unavailable"
        ? "We can’t show current prices right now. Please try again shortly. You can still start with a free account."
        : "Paid plans are not available for this country yet. You can still start with a free account.";
  return (
    <p role="status" className="mx-auto mt-6 max-w-xl text-center text-sm text-slate-600">
      {message}
    </p>
  );
}

/** "includes GST" or "plus VAT": what the shown amount covers. */
export function taxNote(offer: PublicOffer): string {
  const label = offer.taxLabel ?? "tax";
  return offer.priceIncludesTax ? `includes ${label}` : `plus ${label}`;
}
