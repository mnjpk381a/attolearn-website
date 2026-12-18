// AA-6100: the Terms of Use and the other legal pages are linked in the footer and each shows its last-updated date.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = (path) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const registry = read("src/lib/legal/documents.ts");
const documents = [
  ...registry.matchAll(
    /\{\s*key: "(\w+)",\s*title: "([^"]+)",\s*path: "([^"]+)",\s*lastUpdated: "([^"]+)",?\s*\}/g,
  ),
].map(([, key, title, path, lastUpdated]) => ({
  key,
  title,
  path,
  lastUpdated,
}));

test("the registry lists the five legal documents, Terms of Use first", () => {
  assert.deepEqual(
    documents.map((d) => [d.key, d.title, d.path]),
    [
      ["terms", "Terms of Use", "/termsofservice"],
      ["privacy", "Privacy Policy", "/privacypolicy"],
      ["refund", "Refund Policy", "/refundpolicy"],
      ["cancellation", "Cancellation Policy", "/cancellationpolicy"],
      ["delivery", "Shipping and Delivery Policy", "/shippingdeliverypolicy"],
    ],
  );
  for (const d of documents) {
    assert.match(
      d.lastUpdated,
      /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
      d.key,
    );
    assert.ok(!Number.isNaN(Date.parse(`${d.lastUpdated}T00:00:00Z`)), d.key);
  }
});

for (const d of documents) {
  test(`${d.path} exists, is published for search and shows its last-updated date`, () => {
    const page = `src/app/(public)${d.path}/page.tsx`;
    assert.ok(existsSync(new URL(`../${page}`, import.meta.url)), page);
    const src = read(page);
    assert.match(
      src,
      /import LegalLastUpdated from "@\/components\/LegalLastUpdated";/,
    );
    assert.match(
      src,
      new RegExp(`</h1>\\s*<LegalLastUpdated document="${d.key}" />`),
      "date sits under the page title",
    );
    assert.match(
      read("src/lib/seo/pages.ts"),
      new RegExp(`path: "${d.path}",[\\s\\S]{0,300}?published: true`),
    );
  });
}

test("the footer links every legal page in a responsive row on desktop and mobile", () => {
  const footer = read("src/components/Footer.tsx");
  assert.match(
    footer,
    /import \{ LEGAL_DOCUMENTS \} from "@\/lib\/legal\/documents";/,
  );
  assert.match(
    footer,
    /<nav aria-label="Legal"[\s\S]*?LEGAL_DOCUMENTS\.map\(\(doc\) => \([\s\S]*?<Link\s+href=\{doc\.path\}[\s\S]*?\{doc\.title\}/,
  );
  assert.match(footer, /flex flex-wrap/, "wraps on narrow screens");
  assert.doesNotMatch(
    footer,
    /hidden (sm|md|lg):/,
    "legal links are not hidden at any breakpoint",
  );
  assert.doesNotMatch(footer, /Terms of Service/);
});

test("the date component prints a fixed, unambiguous format", () => {
  const component = read("src/components/LegalLastUpdated.tsx");
  assert.match(
    component,
    /Last updated:(\{" "\})?\s*<time dateTime=\{lastUpdated\}>\s*\{formatLegalDate\(lastUpdated\)\}\s*<\/time>/,
  );
  assert.match(
    registry,
    /return `\$\{Number\(day\)\} \$\{monthName\} \$\{year\}`;/,
  );
});

test("legal links on the site point at pages that exist", () => {
  const config = read("next.config.ts");
  assert.match(
    config,
    /source: "\/returnpolicy",\s*destination: "\/cancellationpolicy"/,
  );
  assert.match(
    config,
    /source: "\/terms-of-use",\s*destination: "\/termsofservice"/,
  );
  const terms = read("src/app/(public)/termsofservice/page.tsx");
  for (const [, href] of terms.matchAll(/href="(\/[a-z-]+)"/g)) {
    assert.ok(
      existsSync(
        new URL(`../src/app/(public)${href}/page.tsx`, import.meta.url),
      ),
      `Terms link ${href}`,
    );
  }
});

test("the site calls the Terms document Terms of Use everywhere", () => {
  assert.match(read("src/lib/seo/pages.ts"), /title: "AttoLearn terms of use"/);
  // AA-5941: website sign-up now forwards to the portal, whose sign-up form carries the Terms of Use link (AA-6046).
  assert.match(read("src/app/(auth)/signup/route.ts"), /portalUrl\("\/signup"/);
  assert.match(
    read("src/app/(public)/safety-and-trust/page.tsx"),
    /"Terms of Use",\s*"The agreement between you and AttoLearn\."/,
  );
});
