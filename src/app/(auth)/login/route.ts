import { forwardPage, portalUrl } from "@/lib/portal-forward";

export const dynamic = "force-dynamic";

/**
 * AA-5941 (G04 R5): attolearn.com/login opens sign-in on the AttoLearn portal. The old website form posted to an API
 * route that doesn't exist (users/signin returns 404), so nobody could sign in here. Families, tutors and centres
 * sign in on the portal, which every other launch link already uses. See portal-forward.ts for why this isn't an HTTP
 * redirect.
 */
export function GET(request: Request): Response {
  return forwardPage(portalUrl("/", new URL(request.url).searchParams), "AttoLearn sign-in");
}
