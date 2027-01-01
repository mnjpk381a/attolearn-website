// AA-6268: the website shows only what the approved catalogue returns for the chosen country. Amounts are synthetic.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { readPublicPricing } from "../src/lib/pricing/contract.ts";

const offer = (over = {}) => ({
  offerCode: "syn_gb", offerVersion: 1, customerType: "FAMILY", packageCode: "family_premium", packageName: "Family", packageKind: "base",
  includedLearners: 3, currencyCode: "GBP", amountMinor: 777, billingPeriod: "month", billingInterval: 1,
  compatibleBaseOfferCode: null, priceIncludesTax: true, taxLabel: "VAT", ...over,
});
const feed = (over = {}) => ({ market: "GB", catalogueVersion: "abc", refreshAfterSeconds: 60, offers: [offer()], ...over });

test("accepts an approved feed for the requested market", () => {
  assert.equal(readPublicPricing(feed(), "GB").offers[0].amountMinor, 777);
  assert.deepEqual(readPublicPricing(feed({ offers: [] }), "GB").offers, []);
});

test("refuses another market's prices", () => {
  assert.throws(() => readPublicPricing(feed({ market: "AU" }), "GB"), /different market/);
});

test("refuses incomplete or malformed prices", () => {
  for (const bad of [{ amountMinor: "777" }, { amountMinor: 7.77 }, { amountMinor: -1 }, { currencyCode: "gbp" }, { priceIncludesTax: null }, { packageKind: "promo" }])
    assert.throws(() => readPublicPricing(feed({ offers: [offer(bad)] }), "GB"), JSON.stringify(bad));
  assert.throws(() => readPublicPricing(feed({ refreshAfterSeconds: 0 }), "GB"));
});

test("never keeps a price longer than a minute", () => {
  assert.equal(readPublicPricing(feed({ refreshAfterSeconds: 9999 }), "GB").refreshAfterSeconds, 60);
});

test("drops anything the contract doesn't name", () => {
  const read = readPublicPricing(feed({ offers: [offer({ offerId: "internal", approvalReference: "internal" })] }), "GB");
  assert.ok(!JSON.stringify(read).includes("internal"));
});

test("no page or component imports the workbook amounts", () => {
  const files = readdirSync(new URL("../src", import.meta.url), { recursive: true }).filter((file) => /\.tsx?$/.test(file));
  for (const file of files)
    assert.doesNotMatch(readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8"), /data\/pricing\.json["']/, file);
});
