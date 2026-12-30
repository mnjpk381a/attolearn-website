import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "../src/app/api/feedback/route.ts";

const url = "http://localhost:3000/api/feedback";

test("website feedback forwards a confirmed response from the existing service", async () => {
  const originalFetch = globalThis.fetch;
  let forwarded;
  globalThis.fetch = async (target, options) => {
    forwarded = { target, options };
    return Response.json({ success: true, data: { reference: "TEST-1", message: "Received" } });
  };
  try {
    const payload = { category: "help", source: "website", platform: "public_website", message: "Test", reply: "none" };
    const response = await POST(new Request(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload }),
    }));
    assert.equal(response.status, 200);
    assert.equal((await response.json()).data.reference, "TEST-1");
    assert.match(String(forwarded.target), /\/public\/feedback$/);
    assert.deepEqual(JSON.parse(forwarded.options.body).payload, payload);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("website feedback keeps the service failure state", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ success: false, error: { message: "Try again" } }, { status: 503 });
  try {
    const response = await POST(new Request(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload: { message: "Test" } }),
    }));
    assert.equal(response.status, 503);
    assert.equal((await response.json()).success, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
