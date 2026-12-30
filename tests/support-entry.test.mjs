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
  assert.match(page, /Please leave out passwords, sign-in codes, card details and personal information about a child/);
});

test("the feedback link opens the website form tagged as website", () => {
  assert.match(read("src/constants/support.ts"), /FEEDBACK_FORM_URL = "\/feedback\?source=website"/);
  assert.match(read("src/app/(public)/feedback/page.tsx"), /<FeedbackForm \/>/);
});

test("the footer Support column has a working help link and no dead Resources link", () => {
  const footer = read("src/components/Footer.tsx");
  assert.match(footer, /\{ label: "Help & feedback", href: FEEDBACK_FORM_URL \}/);
  assert.doesNotMatch(footer, /Resources/);
});
