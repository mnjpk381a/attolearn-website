// LR-09 (AA-5930): the private 50% Family offer (Tier 2) on the public pricing page,
// per the 2 November 2026 Management Review (A$6.50/month, A$62.50/year, invitation only).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const lib = read("src/lib/pricing/index.ts");
const page = read("src/app/(public)/pricing/page.tsx");
const { countries } = JSON.parse(read("src/data/pricing.json"));
const au = countries.find((c) => c.code === "AU");

test("Tier 2 is exactly half the Australian Family price and approved for Australia only", () => {
  const block = lib.match(/privateInviteFamily[^=]*=\s*\{([\s\S]*?)\n\};/)[1];
  assert.match(block, /AU: \{ monthly: 6\.5, annual: 62\.5 \}/);
  assert.equal(au.family.monthly / 2, 6.5);
  assert.equal(au.family.annual / 2, 62.5);
  assert.deepEqual([...block.matchAll(/\b([A-Z]{2}):/g)].map((m) => m[1]), ["AU"]);
  assert.match(lib, /return privateInviteFamily\[code\.toUpperCase\(\)\] \?\? null;/);
});

test("the pricing page shows the offer only when the market has an approved Tier 2 price", () => {
  assert.match(page, /const privateInvite = getPrivateInvitePricing\(pricing\.code\);/);
  assert.match(page, /\{privateInvite && \(/);
  assert.match(page, /price\(privateInvite\.monthly\)/);
  assert.match(page, /price\(privateInvite\.annual\)/);
});

test("the offer copy keeps the reviewed promises and makes no public-sale claim", () => {
  const card = page.slice(page.indexOf('data-testid="private-invite-offer"'), page.indexOf("</section>", page.indexOf('data-testid="private-invite-offer"')));
  const text = card.replace(/\s+/g, " ");
  assert.match(text, /By private invitation only/);
  assert.match(text, /personal invitation link/);
  assert.match(text, /applied automatically/);
  assert.match(text, /next renewal/);
  assert.match(text, /no code to enter and no extra free month/);
  assert.doesNotMatch(text, /FamilySignupLink|href=/, "no public button that would imply anyone can claim it");
});

test("prices with cents always show two decimal places", () => {
  assert.match(lib, /Number\.isInteger\(amount\) \? wholeFormat : centsFormat/);
  assert.match(lib, /minimumFractionDigits: 2,\s*maximumFractionDigits: 2/);
  const cents = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  assert.equal(cents.format(6.5), "6.50");
  assert.equal(cents.format(62.5), "62.50");
});
