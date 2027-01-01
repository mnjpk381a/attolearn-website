// Guards the AA-6005 reference record, and that the website shows only live catalogue prices (AA-6268).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { GET } from "../src/app/api/prices/route.ts";
import { formatMinor, paidPlans, readPrices, taxNote } from "../src/lib/pricing/public-prices.ts";

const { countries } = JSON.parse(
  readFileSync(new URL("../docs/pricing/aa-6005-prices.json", import.meta.url), "utf8"),
);
const byCode = Object.fromEntries(countries.map((c) => [c.code, c]));

test("covers all 62 approved countries exactly once", () => {
  assert.equal(countries.length, 62);
  assert.equal(new Set(countries.map((c) => c.code)).size, 62);
  assert.equal(new Set(countries.map((c) => c.name)).size, 62);
});

test("every country has a currency and a full, ascending price ladder", () => {
  for (const c of countries) {
    assert.match(c.code, /^[A-Z]{2}$/, c.name);
    assert.match(c.currency, /^[A-Z]{3}$/, c.name);
    const tutor = [c.tutor.lite, c.tutor.starter, c.tutor.growth, c.tutor.pro];
    const centre = [c.centre.starter, c.centre.growth, c.centre.pro];
    for (const ladder of [tutor, centre, [c.family.monthly, c.family.annual]]) {
      for (const [i, amount] of ladder.entries()) {
        assert.ok(Number.isFinite(amount) && amount > 0, c.name);
        if (i > 0) assert.ok(amount > ladder[i - 1], `${c.name} ladder`);
      }
    }
  }
});

test("matches the figures written into AA-6005", () => {
  assert.deepEqual(byCode.AU.tutor, {
    lite: 19,
    starter: 39,
    growth: 69,
    pro: 119,
  });
  assert.deepEqual(byCode.AU.centre, { starter: 49, growth: 119, pro: 199 });
  assert.equal(byCode.AU.currency, "AUD");
  assert.deepEqual(byCode.PK.tutor, {
    lite: 450,
    starter: 900,
    growth: 1600,
    pro: 2700,
  });
  assert.deepEqual(byCode.PK.centre, {
    starter: 1200,
    growth: 2500,
    pro: 4500,
  });
  assert.equal(byCode.PK.currency, "PKR");
});

test("family pricing is unchanged for the reviewed markets", () => {
  assert.deepEqual(byCode.AU.family, { monthly: 13, annual: 125 });
  assert.deepEqual(byCode.PK.family, { monthly: 300, annual: 2900 });
});

test("Zimbabwe is shown in USD until the workbook sets a currency", () => {
  assert.equal(byCode.ZW.currency, "USD");
});

// --- AA-6268: live catalogue prices only
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const offer = { customerType: "FAMILY", packageCode: "synthetic", packageName: "Synthetic", packageKind: "base", includedLearners: 3, marketCode: "AU", currencyCode: "AUD", amountMinor: 1111, billingPeriod: "month", billingInterval: 1, priceIncludesTax: true, offerVersion: 2 };
const answer = (market, offers) => ({ success: true, data: { market, offers, nextChangeAtUtc: null } });
async function ask(market, reply) {
  const original = globalThis.fetch;
  const targets = [];
  globalThis.fetch = async (target) => { targets.push(String(target)); return reply(); };
  try {
    const response = await GET(new Request(`http://localhost/api/prices?market=${market}`));
    return { response, targets };
  } finally {
    globalThis.fetch = original;
  }
}

test("no price, private offer or other-country fallback is built into the site", () => {
  const files = ["src/lib/pricing/index.ts", "src/lib/pricing/public-prices.ts", "src/lib/pricing/usePublicPrices.ts", "src/components/pricing/TutorCentrePlans.tsx", "src/app/(public)/family-and-friends/page.tsx"];
  for (const file of files) assert.doesNotMatch(read(file), /aa-6005-prices|DEFAULT_COUNTRY|monthly: \d|private_50|[^\w](?:6\.50?|62\.50?)[^\w]/, file);
  assert.deepEqual(Object.keys(JSON.parse(read("src/data/countries.json"))[0]), ["code", "name"]);
});

test("the price route asks only for the chosen country and keeps the catalogue's cache limit", async () => {
  const { response, targets } = await ask("au", () => Response.json(answer("AU", [offer]), { headers: { "Cache-Control": "public, max-age=7" } }));
  assert.equal(response.status, 200);
  assert.match(targets[0], /\/commerce\/public\/prices\?market=AU$/);
  assert.equal(response.headers.get("cache-control"), "public, max-age=7");
});

test("an unreachable or failing catalogue gives no price and is never cached", async () => {
  for (const reply of [() => { throw new Error("offline"); }, () => Response.json({}, { status: 500 }), () => new Response("<html>")]) {
    const { response } = await ask("AU", reply);
    assert.equal(response.status, 502);
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
  const { response, targets } = await ask("Australia", () => Response.json({}));
  assert.equal(response.status, 400);
  assert.equal(targets.length, 0);
});

test("prices for another market, or incomplete ones, are refused", () => {
  assert.equal(readPrices(answer("NZ", []), "AU"), null);
  assert.equal(readPrices(answer("AU", [{ ...offer, marketCode: "NZ" }]), "AU"), null);
  assert.equal(readPrices(answer("AU", [{ ...offer, amountMinor: undefined }]), "AU"), null);
  assert.deepEqual(readPrices(answer("JP", []), "JP").offers, []);
});

test("only paid base plans of the chosen audience and period are shown as plans", () => {
  const prices = readPrices(answer("AU", [offer, { ...offer, amountMinor: 0 }, { ...offer, packageKind: "addon" }, { ...offer, billingPeriod: "year" }, { ...offer, customerType: "ORGANISATION" }]), "AU");
  assert.deepEqual(paidPlans(prices, "FAMILY", "month"), [offer]);
  assert.deepEqual(paidPlans(null, "FAMILY", "month"), []);
});

test("amounts follow each currency's own decimals, and tax is stated", () => {
  assert.equal(formatMinor("AUD", 1300), "AUD 13");
  assert.equal(formatMinor("AUD", 1111), "AUD 11.11");
  assert.equal(formatMinor("JPY", 1200), "JPY 1,200");
  assert.equal(formatMinor("KWD", 4500), "KWD 4.500");
  assert.match(taxNote({ ...offer, priceIncludesTax: false }), /Plus tax/);
});
