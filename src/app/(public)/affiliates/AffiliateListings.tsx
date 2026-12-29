"use client";

import { useEffect, useState } from "react";
import type { AffiliateCountry } from "@/lib/affiliate-country";

type Profile = { id: string; displayName: string; description: string; publicUrl?: string };

export default function AffiliateListings({ country }: { country: AffiliateCountry }) {
  const [listing, setListing] = useState<{ country: AffiliateCountry; profiles: Profile[] } | null>(null);

  useEffect(() => {
    if (country === "OTHER") return;
    let controller: AbortController | null = null;
    const load = () => {
      controller?.abort();
      controller = new AbortController();
      const request = controller;
      setListing(null);
      void fetch(`/api/affiliate-listings?country=${encodeURIComponent(country)}`, { cache: "no-store", signal: request.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Directory unavailable");
        const data: unknown = await response.json();
        if (!data || typeof data !== "object") throw new Error("Invalid directory response");
        const result = data as Record<string, unknown>;
        if (result.status !== "ready" || !Array.isArray(result.profiles)) throw new Error("Unverified directory");
        if (!request.signal.aborted) setListing({ country, profiles: result.profiles as Profile[] });
      })
      .catch(() => { if (!request.signal.aborted) setListing({ country, profiles: [] }); }); };
    load();
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => { controller?.abort(); window.removeEventListener("focus", onFocus); };
  }, [country]);

  if (country === "OTHER" || listing?.country !== country || listing.profiles.length === 0) return null;
  return <section className="aff-wrap aff-section aff-listings" aria-labelledby="aff-listings-title">
    <p className="aff-eyebrow">Affiliate community</p><h2 id="aff-listings-title">Affiliates serving your country</h2>
    <div className="aff-listing-grid">{listing.profiles.map((profile) => <article className="aff-card" key={profile.id}>
      <h3>{profile.displayName}</h3><p>{profile.description}</p>
      {profile.publicUrl && <a href={profile.publicUrl} rel="noopener noreferrer">View public profile</a>}
    </article>)}</div>
  </section>;
}
