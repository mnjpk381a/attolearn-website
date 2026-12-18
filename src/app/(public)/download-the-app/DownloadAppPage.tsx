"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { detectCountryCode } from "@/lib/pricing/detect";

const HANDOFF = "https://al.attolearn.com/get-the-app";
const WEB = "https://al.attolearn.com/";

export default function DownloadAppPage() {
  const [country, setCountry] = useState("");
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const agent = mounted ? navigator.userAgent : "";
  const device = /Android/i.test(agent) ? "android" : /iPhone|iPad|iPod/i.test(agent) ? "ios" : "other";

  useEffect(() => {
    let active = true;
    detectCountryCode().then((code) => { if (active) setCountry(code); });
    return () => { active = false; };
  }, []);

  return <div id="download-app-page">
    <section className="app-hero"><div className="app-wrap app-layout"><div className="app-hero-copy">
      <p className="app-tag">Official AttoLearn app</p>
      <h1>Take AttoLearn with you.</h1>
      <p className="app-muted">Download on your phone or tablet, then sign in with the same AttoLearn account. No new account needed if you already use AttoLearn on the web.</p>
      <p className="app-market" role="status">{country ? `Detected country: ${country}. Store availability is checked on the AttoLearn download page.` : "Store availability depends on your country. The AttoLearn download page will show available options."}</p>
      {device !== "other" && <p className="app-suggestion">{device === "android" ? "Using Android? Check Google Play availability below." : "Using iPhone or iPad? Check App Store availability below."}</p>}
      <div className="app-stores" aria-label="App store options">
        <div className="app-store app-store-play"><FaGooglePlay className="app-store-icon" aria-hidden="true" /><span><strong>Google Play</strong><small>Official listing is public. Availability depends on your country.</small></span></div>
        <div className="app-store app-store-unavailable"><FaApple className="app-store-icon" aria-hidden="true" /><span><strong>App Store</strong><small>Public listing not yet verified. Use AttoLearn on the web for now.</small></span></div>
      </div>
      <div className="app-actions"><a className="app-action" href={HANDOFF}>Check available stores</a><a className="app-action app-web" href={WEB}>Continue on Web</a></div>
      <p className="app-small">Opening the download page does not create an account, request payment or change your subscription.</p>
    </div><div className="app-card app-device">
      <Image src="/images/download-device.svg" alt="A phone and tablet showing a sample fractions activity" width={360} height={170} priority className="app-scene" />
      <h2>On a computer?</h2><p className="app-small app-muted">Scan with your phone’s camera. The download page will show the store options available to you.</p>
      <a href={HANDOFF} className="app-qr" aria-label="Open the AttoLearn app download page"><Image src="/images/download-qr.svg" alt="QR code for the AttoLearn app download page" width={177} height={177} unoptimized /></a>
      <a className="app-text-link" href={HANDOFF}>Open the live download page</a>
    </div></div></section>
    <section className="app-wrap app-details" aria-label="Getting started and help"><div className="app-strip"><article className="app-card"><h3>Already have AttoLearn?</h3><p>Open the app and sign in with the same account. Don’t create another account just to switch devices.</p></article><article className="app-card"><h3>Need help getting started?</h3><p>Visit <Link href="/start-here">Start Here</Link>, read the <Link href="/faq">FAQ</Link>, or <Link href="/contact">contact us</Link>. You can keep using AttoLearn on the web.</p></article></div></section>
  </div>;
}
