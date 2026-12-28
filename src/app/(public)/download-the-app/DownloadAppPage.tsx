"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { detectCountryCode } from "@/lib/pricing/detect";

const HANDOFF = "https://al.attolearn.com/get-the-app";
const WEB = "https://al.attolearn.com/";
const ASSETS = "/images/download-app/";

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

  return <div id="download-app-page" className="ui-mockup">
    <section className="app-hero">
      <div className="app-wrap app-layout">
        <div className="app-hero-copy">
          <p className="app-tag">Official AttoLearn app</p>
          <h1>Take AttoLearn<br /><span>with you.</span></h1>
          <p className="app-intro">Download on your phone or tablet, then sign in with the same AttoLearn account. No new account needed if you already use AttoLearn on the web.</p>
          <p className="app-market" role="status">{country ? `Detected country: ${country}. Store availability is checked on the AttoLearn download page.` : "Store availability depends on your country. The AttoLearn download page will show available options."}</p>
          {device !== "other" && <p className="app-suggestion">{device === "android" ? "Using Android? Check Google Play availability below." : "Using iPhone or iPad? Check App Store availability below."}</p>}
          <div className="app-stores" aria-label="App store options">
            <div className="app-store"><Image src={`${ASSETS}google-play-tile.png`} alt="" width={42} height={42} aria-hidden="true" /><span><strong>Google Play</strong><small>Official listing is public. Availability depends on your country.</small></span></div>
            <div className="app-store"><Image src={`${ASSETS}app-store-tile.png`} alt="" width={42} height={42} aria-hidden="true" /><span><strong>App Store</strong><small>Public listing not yet verified. Use AttoLearn on the web for now.</small></span></div>
          </div>
          <div className="app-actions">
            <a className="app-action app-primary" href={HANDOFF}>Check available stores<Image src={`${ASSETS}arrow-navy.svg`} alt="" width={18} height={18} aria-hidden="true" /></a>
            <a className="app-action app-web" href={WEB}><Image src={`${ASSETS}globe-white.svg`} alt="" width={18} height={18} aria-hidden="true" />Continue on Web<Image src={`${ASSETS}arrow-white.svg`} alt="" width={18} height={18} aria-hidden="true" /></a>
          </div>
          <p className="app-small">Opening the download page does not create an account, request payment or change your subscription.</p>
        </div>
        <div className="app-card app-device">
          <Image src={`${ASSETS}download-device-final.png`} alt="A phone displaying AttoLearn learner progress alongside a tablet showing guest practice" width={1437} height={1054} priority className="app-scene" sizes="(max-width: 900px) calc(100vw - 84px), 442px" />
          <h2>On a computer?</h2>
          <p className="app-small app-muted">Scan with your phone’s camera. The download page will show the store options available to you.</p>
          <a href={HANDOFF} className="app-qr" aria-label="Open the AttoLearn app download page"><Image src="/images/download-qr.svg" alt="QR code for the AttoLearn app download page" width={145} height={145} unoptimized /></a>
          <a className="app-text-link" href={HANDOFF}>Open the live download page</a>
        </div>
      </div>
    </section>
    <section className="app-details" aria-label="Getting started and help">
      <div className="app-wrap app-strip">
        <article className="app-help-card"><Image src={`${ASSETS}account-verified-tile.png`} alt="" width={54} height={54} aria-hidden="true" /><div><h3>Already have AttoLearn?</h3><p>Open the app and sign in with the same account. Don’t create another account just to switch devices.</p></div></article>
        <article className="app-help-card"><Image src={`${ASSETS}support-headset-tile.png`} alt="" width={54} height={54} aria-hidden="true" /><div><h3>Need help getting started?</h3><p>Visit <Link href="/start-here">Start Here</Link>, read the <Link href="/faq">FAQ</Link>, or <Link href="/contact">contact us</Link>. You can keep using AttoLearn on the web.</p></div></article>
      </div>
    </section>
  </div>;
}
