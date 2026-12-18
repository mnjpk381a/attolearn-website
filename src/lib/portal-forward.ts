import { AttoLearnAppUrl } from "@/constants/plans";

/**
 * AA-5980 / AA-5926: links on attolearn.com that belong to the portal (/feedback, /join/<code>).
 *
 * These can't be HTTP redirects. The website runs behind an IIS reverse proxy (ARR) that rewrites the host in a
 * redirect's Location header to attolearn.com, so a redirect to al.attolearn.com came back to the same address and
 * looped. Instead the website answers 200 with a tiny page that forwards the browser (meta refresh, a script for
 * browsers that allow it, and a visible link as the fallback). The proxy doesn't touch the page body.
 */

const PORTAL_ORIGIN = new URL(AttoLearnAppUrl).origin;

/** The portal address for a path, with the incoming query string kept. Only ever on the portal's own origin. */
export function portalUrl(path: string, query: URLSearchParams): string {
  const url = new URL(path, PORTAL_ORIGIN);
  query.forEach((value, key) => url.searchParams.append(key, value));
  return url.toString();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function forwardPage(target: string, label: string): Response {
  if (new URL(target).origin !== PORTAL_ORIGIN) throw new Error("Forwarding is only to the AttoLearn portal.");
  const href = escapeHtml(target);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=${href}">
<title>${escapeHtml(label)} | AttoLearn</title>
<style>body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;margin:0;display:grid;place-items:center;min-height:100vh;color:#14284b;text-align:center;padding:24px}a{color:#e8722a;font-weight:600}</style>
</head>
<body>
<main>
<p>Opening ${escapeHtml(label)}…</p>
<p><a href="${href}">Continue to ${escapeHtml(label)}</a></p>
</main>
<script>window.location.replace(${JSON.stringify(target).replace(/</g, "\\u003c")});</script>
</body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
