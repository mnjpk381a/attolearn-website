import { forwardPage, portalUrl } from "@/lib/portal-forward";

export const dynamic = "force-dynamic";

/**
 * AA-5941 (G04 R5): attolearn.com/signup opens sign-up on the AttoLearn portal, keeping ?role= (parent, tutor or
 * centre) so the portal shows the right form. The old website form posted to an API route that doesn't exist
 * (users/signup returns 404). See portal-forward.ts for why this isn't an HTTP redirect.
 */
export function GET(request: Request): Response {
  return forwardPage(portalUrl("/signup", new URL(request.url).searchParams), "AttoLearn sign-up");
}
