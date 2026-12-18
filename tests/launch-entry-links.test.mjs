// LR-09 (AA-5930): the website entry points a UAT tester starts from must reach the real AttoLearn portal.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const live = (src) => src.replace(/\{\/\*[\s\S]*?\*\/\}/g, ""); // ignore commented-out JSX

const familyPages = [
  "src/app/(public)/families/page.tsx",
  "src/app/(public)/pricing/page.tsx",
  "src/app/(public)/home-education/page.tsx",
  "src/app/(public)/adaptive-learning/page.tsx",
  "src/app/(public)/safety-and-trust/page.tsx",
  "src/components/HomePageClient.tsx",
  "src/components/PreFooterCTA.tsx",
];

test("portal link constants point at AttoLearn signup, sign-in and the demo", () => {
  const plans = read("src/constants/plans.ts");
  assert.match(plans, /FamilySignupLink = `\$\{AttoLearnAppUrl\}\/signup\?role=parent`/);
  assert.match(plans, /SignInLink = `\$\{AttoLearnAppUrl\}\/`/);
  assert.match(plans, /TryDemoLink = `\$\{AttoLearnAppUrl\}\/try`/);
});

for (const page of familyPages) {
  test(`${page}: no dead links and Start Free opens family signup in the same tab`, () => {
    const src = live(read(page));
    assert.doesNotMatch(src, /href="#"/);
    assert.match(src, /href=\{FamilySignupLink\}/);
    assert.doesNotMatch(src, /href=\{SignupLink\}/, "family pages must not send parents to the AttoCampus portal");
    const signupAnchors = src.match(/href=\{FamilySignupLink\}[^>]*>/g) ?? [];
    for (const a of signupAnchors) assert.doesNotMatch(a, /target="_blank"/);
  });
}

test("the header Login opens the AttoLearn sign-in on desktop and mobile", () => {
  const header = live(read("src/components/Header.tsx"));
  assert.doesNotMatch(header, /href="#"/);
  assert.equal((header.match(/href=\{SignInLink\}/g) ?? []).length, 2);
});

test("the second Try a Live Demo button opens the no-account demo", () => {
  assert.match(read("src/app/(public)/adaptive-learning/page.tsx"), /href=\{TryDemoLink\}/);
});

test("the footer has working Partners, Terms and Safety links", () => {
  const footer = read("src/components/Footer.tsx");
  assert.doesNotMatch(footer, /href="#"/);
  assert.match(footer, /href="\/resellers"[\s\S]{0,80}Partners/);
  assert.match(footer, /LEGAL_DOCUMENTS\.map/); // Terms of Use and the other legal pages (AA-6100)
  assert.match(footer, /href="\/safety-and-trust"/);
});
