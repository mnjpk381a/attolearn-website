import { forwardPage, portalUrl } from "@/lib/portal-forward";

export const dynamic = "force-dynamic";

/**
 * AA-5980: attolearn.com/feedback opens the portal's Feedback & Help form. A link that already says where it came
 * from (?source=whatsapp) keeps it; otherwise it is tagged as the website. See portal-forward.ts for why this isn't
 * an HTTP redirect.
 */
export function GET(request: Request): Response {
  const query = new URL(request.url).searchParams;
  if (!query.get("source")) {
    query.delete("source");
    query.set("source", "website");
  }
  return forwardPage(portalUrl("/feedback", query), "Feedback & Help");
}
