// LR-05 (AA-5926): Start here and Family & Friends pages, launch links and invitation hand-off.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const startHere = read("src/app/(public)/start-here/page.tsx");
const familyFriends = read("src/app/(public)/family-and-friends/page.tsx");
const launch = read("src/constants/launch.ts");
// Copy checks ignore line wrapping by Prettier.
const familyFriendsText = familyFriends.replace(/\s+/g, " ");
const startHereText = startHere.replace(/\s+/g, " ");
const config = read("next.config.ts");

test("Start here covers product, approved prices, platforms, signup, first practice and help", () => {
  assert.match(startHereText, /href=\{FamilySignupLink\}/);
  assert.match(startHereText, /href=\{SignInLink\}/);
  assert.match(startHereText, /href=\{TryDemoLink\}/);
  assert.match(startHereText, /href=\{FEEDBACK_FORM_URL\}/);
  assert.match(startHereText, /<Link href="\/faq"/);
  // Prices come from the approved pricing data, never typed into the page.
  assert.match(startHereText, /getCountryPricing\("AU"\)/);
  assert.match(startHereText, /getFourthChildPrice\("AU"\)/);
  assert.doesNotMatch(startHereText, /AUD\s*\d|A\$\s*\d|\$\d/);
  assert.match(startHereText, /web browser on a computer, tablet or phone/);
});

test("store and video links appear only when an https URL is configured", () => {
  assert.match(startHereText, /\{hasApp \?/);
  assert.match(startHereText, /\{quickStartVideoUrl \?/);
  assert.match(launch, /url\.protocol === "https:"/);
  assert.doesNotMatch(
    startHereText,
    /apps\.apple\.com|play\.google\.com|youtube\.com/,
  );
});

test("Family & Friends explains the request, manual approval, optional WhatsApp and no code", () => {
  assert.match(familyFriendsText, /You don&apos;t need a code/);
  assert.match(familyFriendsText, /We review it by hand/);
  assert.match(
    familyFriendsText,
    /Sending a request does not give access on its own/,
  );
  assert.match(familyFriendsText, /optional WhatsApp group/);
  assert.match(familyFriendsText, /is not needed for\s+access/);
  assert.match(familyFriendsText, /sign in with the same email address/);
  assert.match(
    familyFriendsText,
    /how to create your account and verify your email address/,
  );
});

test("the request form is linked only when requests are switched on", () => {
  assert.match(familyFriendsText, /\{open \? \(/);
  assert.match(familyFriendsText, /href=\{FamilyFriendsRequestLink\}/);
  assert.match(familyFriendsText, /Requests are not open yet/);
  assert.match(
    launch,
    /FamilyFriendsRequestLink = `\$\{AttoLearnAppUrl\}\/family-friends`/,
  );
  assert.match(launch, /return value === "true";/);
});

test("Tier 2 and ordinary referrals are told apart, with no cap, closing date, mandatory group or extra month", () => {
  assert.match(
    familyFriendsText,
    /approved for 50% off the Family package automatically, with no\s+form or code/,
  );
  assert.match(familyFriendsText, /your price changes at your next\s+renewal/);
  assert.match(familyFriendsText, /does not include an extra free month/);
  // AA-6268: private amounts never appear on the public site; the invitation itself shows them.
  assert.match(familyFriendsText, /invitation page shows the exact price before you accept/);
  assert.doesNotMatch(familyFriendsText, /getPrivateInvitePricing|6\.50|62\.50/);
  assert.match(
    familyFriendsText,
    /Free memberships\s+don&apos;t earn referral rewards/,
  );
  assert.match(familyFriendsText, /Paying members: ordinary referrals/);
  assert.match(familyFriendsText, /never paid in cash/);
  assert.doesNotMatch(
    familyFriendsText,
    /1,000|1000 places|places left|closing date|closes on/i,
  );
});

test("no group links, codes or child details are carried", () => {
  for (const source of [startHere, familyFriends, launch]) {
    assert.doesNotMatch(source, /chat\.whatsapp\.com|wa\.me\//);
    assert.doesNotMatch(source, /[?&](child|learner|student)[A-Za-z]*=/i);
  }
});

test("Family & Friends is private; Start here is unpublished until the copy is approved", () => {
  assert.match(
    read("src/app/(public)/family-and-friends/layout.tsx"),
    /robots: privateRobots/,
  );
  assert.match(config, /"family-and-friends",\s*"join",\s*\]/);
  const pages = read("src/lib/seo/pages.ts");
  assert.match(pages, /path: "\/start-here",[\s\S]*?published: false/);
});

test("a website /join link keeps its code and opens the portal invitation page", () => {
  // A forwarding page, not a redirect: the IIS proxy rewrote the redirect's host and it looped (AA-5980).
  assert.match(
    read("src/app/join/[code]/route.ts"),
    /forwardPage\(portalUrl\(`\/join\/\$\{encodeURIComponent\(code\)\}`, query\)/,
  );
});

test("the footer links to Start here", () => {
  assert.match(
    read("src/components/Footer.tsx"),
    /href="\/start-here"[\s\S]*?Start here/,
  );
});
