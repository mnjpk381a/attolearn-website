import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const config = read("next.config.ts").replace(/\s+/g, " ");
const feedback = read("src/app/feedback/route.ts");
const join = read("src/app/join/[code]/route.ts");
const forward = read("src/lib/portal-forward.ts");

// The website runs behind an IIS reverse proxy (ARR) that rewrites a redirect's host to attolearn.com, so an HTTP
// redirect to al.attolearn.com looped back to itself on live (10 Dec). These links must forward with a 200 page.
test("AA-5980 / AA-5926: /feedback and /join are not HTTP redirects any more", () => {
  assert.doesNotMatch(config, /source: "\/feedback"/);
  assert.doesNotMatch(config, /source: "\/join\/:code"/);
});

test("AA-5980: attolearn.com/feedback forwards to the portal form, tagged as the website unless it names a source", () => {
  assert.match(feedback, /forwardPage\(portalUrl\("\/feedback", query\), "Feedback & Help"\)/);
  assert.match(feedback, /if \(!query\.get\("source"\)\) \{[\s\S]*?query\.set\("source", "website"\)/);
});

test("LR-05: attolearn.com/join/<code> forwards to the portal invitation page with the code", () => {
  assert.match(join, /portalUrl\(`\/join\/\$\{encodeURIComponent\(code\)\}`, query\)/);
});

test("the forwarding page answers 200 with no Location header and only ever points at the portal", () => {
  assert.match(forward, /status: 200/);
  assert.doesNotMatch(forward, /"Location":|Response\.redirect|NextResponse\.redirect/);
  assert.match(forward, /http-equiv="refresh" content="0;url=\$\{href\}"/);
  assert.match(forward, /window\.location\.replace\(/);
  assert.match(forward, /<a href="\$\{href\}">/);
  assert.match(forward, /new URL\(target\)\.origin !== PORTAL_ORIGIN/);
  assert.match(forward, /"Cache-Control": "no-store"/);
});

test("AA-5941 (G04 R5): attolearn.com/login and /signup forward to the portal instead of the broken website forms", () => {
  const login = read("src/app/(auth)/login/route.ts");
  const signup = read("src/app/(auth)/signup/route.ts");
  assert.match(login, /forwardPage\(portalUrl\("\/", new URL\(request\.url\)\.searchParams\), "AttoLearn sign-in"\)/);
  assert.match(signup, /forwardPage\(portalUrl\("\/signup", new URL\(request\.url\)\.searchParams\), "AttoLearn sign-up"\)/);
  // The old pages posted to alapis users/signin and users/signup, which don't exist.
  assert.throws(() => read("src/app/(auth)/login/page.tsx"));
  assert.throws(() => read("src/app/(auth)/signup/page.tsx"));
});
