import { NextRequest, NextResponse } from "next/server";
import { readPublicPricing } from "@/lib/pricing/contract";

// AA-6268: approved public prices for one market, read from the same catalogue the portal sells from.
// No fallback: if the catalogue can't answer, the page is told so and shows no price.
const API_URL =
  process.env.ATTOLEARN_API_URL ??
  process.env.NEXT_PUBLIC_ATTOLEARN_API_URL ??
  "https://alapis.attobility.com/api/v1";

export async function GET(request: NextRequest) {
  const market = request.nextUrl.searchParams.get("market")?.toUpperCase() ?? "";
  if (!/^[A-Z]{2}$/.test(market))
    return NextResponse.json({ status: "invalid" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  try {
    const response = await fetch(
      `${API_URL.replace(/\/$/, "")}/public/pricing?market=${market}`,
      { cache: "no-store", headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) throw new Error("Pricing unavailable");
    const body = (await response.json()) as { data?: unknown };
    const pricing = readPublicPricing(body?.data, market);
    return NextResponse.json(
      { status: "ready", ...pricing },
      // No shared copy: a cached answer could outlive the moment a new price takes effect.
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ status: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
