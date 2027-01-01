// AA-6268 (was LR-09 / AA-5930): the private 50% Family offer is by personal invitation only. Its price lives in the
// catalogue as a programme Offer and is shown to an eligible family after sign-in, never on the public website.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { readPublicPricing } from "../src/lib/pricing/contract.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("no public page carries a private invitation amount", () => {
  for (const path of ["src/app/(public)/pricing/page.tsx", "src/app/(public)/family-and-friends/page.tsx", "src/lib/pricing/index.ts"]) {
    assert.doesNotMatch(read(path), /6\.50?\b|62\.50?\b|privateInvite/, path);
  }
});

test("the Family & Friends page keeps the reviewed promises without a button that implies anyone can claim it", () => {
  const page = read("src/app/(public)/family-and-friends/page.tsx");
  const text = page.slice(page.indexOf('id="ff-invited"'), page.indexOf('id="ff-referrals"')).replace(/\s+/g, " ");
  assert.match(text, /approved for 50% off the Family package automatically, with no form or code/);
  assert.match(text, /next renewal/);
  assert.match(text, /does not include an extra free month/);
  assert.doesNotMatch(text, /href=/);
});

test("a private Offer in the public feed is refused outright", () => {
  const offer = { eligibilityProgramme: "private_50" };
  assert.throws(() => readPublicPricing({ market: "AU", catalogueVersion: "x", refreshAfterSeconds: 60, offers: [offer] }, "AU"), /Private offer/);
});
