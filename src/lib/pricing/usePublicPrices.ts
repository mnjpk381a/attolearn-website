"use client";
import { useCallback, useEffect, useState } from "react";
import { type PublicPrices, readPrices } from "./public-prices";

const REFRESH_MS = 60_000;

type State =
  | { status: "none" | "loading" | "error"; prices: null }
  | { status: "ready"; prices: PublicPrices };

/** Live prices for one market. Refreshes each minute and when a scheduled price starts, so an open page never keeps an old one. */
export function usePublicPrices(market: string | null): State & { retry: () => void } {
  const [answer, setAnswer] = useState<{ market: string; prices: PublicPrices | null } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => {
    setAnswer(null);
    setAttempt((value) => value + 1);
  }, []);

  useEffect(() => {
    if (!market) return;
    const controller = new AbortController();
    let timer: number | undefined;
    async function load() {
      let prices: PublicPrices | null = null;
      try {
        const response = await fetch(`/api/prices?market=${market}`, { signal: controller.signal });
        if (response.ok) prices = readPrices(await response.json(), market!);
      } catch {
        // Shown as unavailable below; never replaced by a remembered price.
      }
      if (controller.signal.aborted) return;
      setAnswer({ market: market!, prices });
      const untilChange = prices?.nextChangeAtUtc ? Date.parse(prices.nextChangeAtUtc) - Date.now() + 1000 : Infinity;
      timer = window.setTimeout(load, Math.max(1000, Math.min(REFRESH_MS, untilChange)));
    }
    void load();
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [market, attempt]);

  if (!market) return { status: "none", prices: null, retry };
  if (answer?.market !== market) return { status: "loading", prices: null, retry };
  return answer.prices ? { status: "ready", prices: answer.prices, retry } : { status: "error", prices: null, retry };
}
