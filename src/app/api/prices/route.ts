const API_BASE =
  process.env.ATTOLEARN_API_URL ??
  process.env.NEXT_PUBLIC_ATTOLEARN_API_URL ??
  "https://alapis.attobility.com/api/v1";

const unavailable = (status: number, message: string) =>
  Response.json({ success: false, error: { message } }, { status, headers: { "Cache-Control": "no-store" } });

/** AA-6268: approved public prices for one market, straight from the AttoLearn catalogue. Keeps the catalogue's cache limit. */
export async function GET(request: Request): Promise<Response> {
  const market = new URL(request.url).searchParams.get("market")?.toUpperCase() ?? "";
  if (!/^[A-Z]{2}$/.test(market)) return unavailable(400, "Choose a country.");
  try {
    const upstream = await fetch(`${API_BASE.replace(/\/$/, "")}/commerce/public/prices?market=${market}`, {
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok || !upstream.headers.get("content-type")?.includes("application/json")) {
      return unavailable(502, "Prices can’t be shown right now.");
    }
    return new Response(await upstream.text(), {
      headers: { "Content-Type": "application/json", "Cache-Control": upstream.headers.get("cache-control") ?? "no-store" },
    });
  } catch {
    return unavailable(502, "Prices can’t be shown right now.");
  }
}
