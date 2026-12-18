// LR-07 (AA-5928): website help entry points reach the existing staff feedback inbox (AA-5980).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the contact page no longer posts to a route that does not exist", () => {
  const page = read("src/app/(public)/contact/page.tsx");
  assert.doesNotMatch(page, /\/api\/contact/);
  assert.doesNotMatch(page, /<form/);
  assert.match(page, /href=\{FEEDBACK_FORM_URL\}/);
  assert.match(page, /mailto:info@attolearn\.com/);
  assert.match(page, /don&apos;t include passwords, sign-in codes, payment card details or information about a child/);
});

test("the feedback link opens the portal form tagged as website", () => {
  assert.match(read("src/constants/support.ts"), /`\$\{AttoLearnAppUrl\}\/feedback\?source=website`/);
  assert.match(read("src/constants/plans.ts"), /AttoLearnAppUrl = "https:\/\/al\.attolearn\.com"/);
});

test("the footer Support column has a working help link and no dead Resources link", () => {
  const footer = read("src/components/Footer.tsx");
  assert.match(footer, /<a href=\{FEEDBACK_FORM_URL\}[^>]*>\s*Help &amp; feedback/);
  assert.doesNotMatch(footer, /Resources/);
});
