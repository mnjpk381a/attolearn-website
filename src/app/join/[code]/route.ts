import { forwardPage, portalUrl } from "@/lib/portal-forward";

export const dynamic = "force-dynamic";

/**
 * LR-05 (AA-5926): a personal invitation link shared with the website address keeps its code and opens the portal
 * invitation page (AA-5168), which checks it. See portal-forward.ts for why this isn't an HTTP redirect.
 */
export async function GET(request: Request, context: { params: Promise<{ code: string }> }): Promise<Response> {
  const { code } = await context.params;
  const query = new URL(request.url).searchParams;
  return forwardPage(portalUrl(`/join/${encodeURIComponent(code)}`, query), "your AttoLearn invitation");
}
