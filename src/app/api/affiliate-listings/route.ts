import { NextRequest, NextResponse } from "next/server";

const empty = { status: "unavailable", profiles: [] };

type PublicProfile = {
  id: string;
  displayName: string;
  description: string;
  publicUrl?: string;
};

export async function GET(request: NextRequest) {
  const country = request.nextUrl.searchParams.get("country")?.toUpperCase();
  if (!country || !/^[A-Z]{2}$/.test(country))
    return NextResponse.json({ error: "Invalid country" }, { status: 400 });

  const endpoint = process.env.ATTO_PUBLIC_AFFILIATE_DIRECTORY_URL;
  if (!endpoint) return NextResponse.json(empty, { headers: { "Cache-Control": "no-store" } });

  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") throw new Error("Public Affiliate directory requires HTTPS");
    url.searchParams.set("country", country);
    const response = await fetch(url, { cache: "no-store", headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Directory unavailable");
    const data: unknown = await response.json();
    if (!data || typeof data !== "object") throw new Error("Invalid directory response");
    const directory = data as Record<string, unknown>;
    // The approved source must scope and revoke profiles before returning them.
    if (directory.countryScoped !== true || directory.approvalApplied !== true || directory.optInApplied !== true || !Array.isArray(directory.profiles))
      throw new Error("Unverified public directory contract");

    const profiles: PublicProfile[] = directory.profiles.map((value: unknown) => {
      if (!value || typeof value !== "object") throw new Error("Invalid profile");
      const item = value as Record<string, unknown>;
      if (item.status !== "active" || item.publicApproved !== true || item.optedIn !== true ||
          !Array.isArray(item.countryCodes) || !item.countryCodes.includes(country) ||
          !Array.isArray(item.approvedCountryCodes) || !item.approvedCountryCodes.includes(country) ||
          typeof item.id !== "string" || typeof item.displayName !== "string" || !item.displayName.trim() ||
          typeof item.description !== "string") throw new Error("Unapproved public profile");
      const publicUrl = typeof item.publicUrl === "string" && /^https:\/\//.test(item.publicUrl) ? item.publicUrl : undefined;
      // Only explicitly approved public fields leave this route.
      return { id: item.id, displayName: item.displayName, description: item.description, ...(publicUrl ? { publicUrl } : {}) };
    });

    return NextResponse.json({ status: "ready", profiles }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json(empty, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
