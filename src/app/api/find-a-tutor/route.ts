import { NextRequest, NextResponse } from "next/server";

const unavailable = { status: "unavailable", items: [], total: 0, page: 1, pageSize: 12 };

export async function GET(request: NextRequest) {
  const endpoint = process.env.ATTO_PUBLIC_PROVIDER_DIRECTORY_URL;
  if (!endpoint) return NextResponse.json(unavailable);
  const country = request.nextUrl.searchParams.get("country") ?? "";
  const provider = request.nextUrl.searchParams.get("provider") ?? "all";
  const page = Math.max(1, Number(request.nextUrl.searchParams.get("page")) || 1);
  if (!/^[A-Z]{2}$/.test(country) || !["all", "tutor", "centre"].includes(provider))
    return NextResponse.json({ error: "Invalid filters" }, { status: 400 });
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") throw new Error("Public directory requires HTTPS");
    for (const key of ["country", "provider", "subject", "year", "curriculum", "language", "page"])
      url.searchParams.set(key, request.nextUrl.searchParams.get(key) ?? (key === "page" ? String(page) : ""));
    url.searchParams.set("pageSize", "12");
    const response = await fetch(url, { cache: "no-store", headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Directory unavailable");
    const data = await response.json();
    // The upstream must apply publication and country rules before pagination.
    // Never show records if the approved public contract is absent.
    if (data?.eligibilityApplied !== true || data?.countryScoped !== true || data?.filtersApplied !== true || data?.paginated !== true || !Array.isArray(data.items)) throw new Error("Unverified listing response");
    const items = data.items.filter((item: Record<string, unknown>) =>
      item.published === true && item.verificationComplete === true && item.optedIn === true &&
      Array.isArray(item.countryCodes) && item.countryCodes.includes(country) &&
      (item.type === "tutor" || item.type === "centre") &&
      (item.type !== "centre" || (item.centreContactVerified === true && typeof item.publicUrl === "string" && item.publicUrl.startsWith("https://"))) &&
      (provider === "all" || item.type === provider) && typeof item.displayName === "string" && typeof item.id === "string"
    ).map((item: Record<string, unknown>) => ({
      id: item.id, type: item.type, displayName: item.displayName,
      summary: typeof item.summary === "string" ? item.summary : "",
      subjects: Array.isArray(item.subjects) ? item.subjects.filter((v: unknown) => typeof v === "string") : [],
      yearLevels: Array.isArray(item.yearLevels) ? item.yearLevels.filter((v: unknown) => typeof v === "string") : [],
      curricula: Array.isArray(item.curricula) ? item.curricula.filter((v: unknown) => typeof v === "string") : [],
      languages: Array.isArray(item.languages) ? item.languages.filter((v: unknown) => typeof v === "string") : [],
      verificationLabel: item.type === "tutor" && typeof item.verificationLabel === "string" ? item.verificationLabel : undefined,
      rating: item.type === "tutor" && typeof item.rating === "number" ? item.rating : undefined,
      reviewCount: item.type === "tutor" && typeof item.reviewCount === "number" ? item.reviewCount : undefined,
      publicUrl: typeof item.publicUrl === "string" && item.publicUrl.startsWith("https://") ? item.publicUrl : undefined,
    }));
    if (items.length !== data.items.length || !Number.isSafeInteger(data.total) || data.total < 0)
      throw new Error("Public directory contract failed");
    return NextResponse.json({ status: "ready", items, total: data.total, page, pageSize: 12 });
  } catch {
    return NextResponse.json(unavailable, { status: 503 });
  }
}
