"use client";
import { useEffect, useState } from "react";
import { type PublicPricing, readPublicPricing } from "./contract";

export type PricingState =
  | { status: "loading" | "unavailable" | "none"; pricing: null }
  | { status: "ready"; pricing: PublicPricing };

/** Approved prices for one market, refreshed when the catalogue says they may have changed. */
export function usePublicPricing(market: string | null): PricingState {
  const [answer, setAnswer] = useState<{
    market: string;
    pricing: PublicPricing | null;
  } | null>(null);

  useEffect(() => {
    if (!market) return;
    let timer = 0;
    const controller = new AbortController();
    async function load(code: string) {
      let pricing: PublicPricing | null = null;
      try {
        const response = await fetch(`/api/pricing?market=${code}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (response.ok) pricing = readPublicPricing(await response.json(), code);
      } catch {
        // Falls through: an old price is not kept on screen when it can't be confirmed.
      }
      if (controller.signal.aborted) return;
      setAnswer({ market: code, pricing });
      timer = window.setTimeout(
        () => void load(code),
        (pricing?.refreshAfterSeconds ?? 60) * 1000,
      );
    }
    void load(market);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [market]);

  if (!market) return { status: "none", pricing: null };
  // Never show the previous country's prices while the next country loads.
  if (answer?.market !== market) return { status: "loading", pricing: null };
  return answer.pricing
    ? { status: "ready", pricing: answer.pricing }
    : { status: "unavailable", pricing: null };
}
