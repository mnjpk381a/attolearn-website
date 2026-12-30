const API_BASE =
  process.env.ATTOLEARN_API_URL ??
  process.env.NEXT_PUBLIC_ATTOLEARN_API_URL ??
  "https://alapis.attobility.com/api/v1";

const errorResponse = (status: number, message: string) =>
  Response.json({ success: false, error: { message } }, { status, headers: { "Cache-Control": "no-store" } });

/** Same public AA-5980 submission service used by the AttoLearn portal. No website inbox or storage. */
export async function POST(request: Request): Promise<Response> {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return errorResponse(415, "Send a JSON feedback message.");
  }

  let body: string;
  try {
    body = await request.text();
    if (body.length > 16000) return errorResponse(413, "The message is too long.");
    const value = JSON.parse(body) as { payload?: unknown };
    if (!value || typeof value.payload !== "object" || value.payload === null) {
      return errorResponse(400, "Feedback details are required.");
    }
  } catch {
    return errorResponse(400, "Feedback details could not be read.");
  }

  try {
    const upstream = await fetch(`${API_BASE.replace(/\/$/, "")}/public/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });
    const result = await upstream.text();
    if (!upstream.headers.get("content-type")?.includes("application/json") || result.length > 16000) {
      return errorResponse(502, "AttoLearn could not confirm your message. Please try again.");
    }
    return new Response(result, {
      status: upstream.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  } catch {
    return errorResponse(502, "AttoLearn is temporarily unavailable. Your message has not been confirmed.");
  }
}
