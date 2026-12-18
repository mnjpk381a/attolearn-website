import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|mjs)$/.test(name) ? [path] : [];
  });
}

test("LR-09 K-03: no page links to the old Attobility app in either store", () => {
  for (const file of files(new URL("../src", import.meta.url).pathname)) {
    const text = readFileSync(file, "utf8");
    assert.doesNotMatch(text, /apps\.apple\.com\/[^"'\s]*attobility\/id6474482437/, file);
    assert.doesNotMatch(text, /play\.google\.com\/store\/apps\/details\?id=com\.attobility(?![.\w])/, file);
  }
});
