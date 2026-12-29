"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChartNoAxesColumn, Link2, MessageCircle, Share2, UserRoundPlus, Wallet } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AFFILIATE_COUNTRY_STORAGE_KEY, affiliateCountries, isAffiliateCountry, type AffiliateCountry } from "@/lib/affiliate-country";
import { detectCountryCode } from "@/lib/pricing/detect";
import { CentreJoinLink, FamilySignupLink, TutorJoinLink } from "@/constants/plans";
import AffiliateListings from "./AffiliateListings";

type Country = AffiliateCountry;

function joinHref(country: Country | null) {
  return country ? `/join?role=affiliate&country=${encodeURIComponent(country)}` : "/join?role=affiliate";
}

export default function AffiliatesPage() {
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [chosenCountry, setChosenCountry] = useState<Country | null>(null);
  const [detectedCountry, setDetectedCountry] = useState<Country | null>(null);
  const saved = mounted ? window.localStorage.getItem(AFFILIATE_COUNTRY_STORAGE_KEY) : null;
  const country = chosenCountry ?? (isAffiliateCountry(saved) ? saved : detectedCountry);
  const [count, setCount] = useState(10);
  const [basis, setBasis] = useState<"monthly" | "annual">("monthly");
  const [receipt, setReceipt] = useState(10);

  const selectedCountry = affiliateCountries.find((item) => item.code === country)?.label ?? "your country";
  const detectedCountryName = affiliateCountries.find((item) => item.code === detectedCountry)?.label;
  const australianExample = country === "AU";
  const total = Math.max(0, count) * Math.max(0, receipt) * 0.15;

  function changeCountry(value: Country) {
    setChosenCountry(value);
    window.localStorage.setItem(AFFILIATE_COUNTRY_STORAGE_KEY, value);
  }

  useEffect(() => {
    let active = true;
    void detectCountryCode().then((code) => {
      if (active && isAffiliateCountry(code) && code !== "OTHER") setDetectedCountry(code);
    });
    return () => { active = false; };
  }, []);

  return (
    <div id="affiliate-page">
      <section className="aff-hero">
        <div className="aff-wrap aff-hero-grid">
          <div>
            <p className="aff-eyebrow">AttoLearn Affiliate Programme</p>
            <h1>Share AttoLearn.<br /><span className="aff-hero-earn">Earn on paid</span><br /><span>referrals.</span></h1>
            <p className="aff-lead">Recommend AttoLearn to families who could use extra practice at home. When an eligible family pays through your tracked link, you can earn commission. AttoLearn handles billing.</p>
            <p className="aff-small">For adults and authorised organisations. No paid membership required.</p>
            <div className="aff-actions"><Link className="aff-button" href={joinHref(country)}>Become an affiliate <ArrowRight aria-hidden="true" size={18} /></Link><a className="aff-button aff-button-alt" href="#estimate">Estimate earnings <ArrowRight aria-hidden="true" size={18} /></a></div>
          </div>
          <figure className="aff-visual"><picture><source srcSet="/images/referral-hero.webp" type="image/webp" /><Image src="/images/referral-hero.png" alt="Referral link connects families and progress tracking" width={588} height={386} priority /></picture><figcaption>Share a tracked link, help families find AttoLearn, and see what happens next.</figcaption></figure>
        </div>
      </section>

      <section className="aff-wrap aff-section" aria-labelledby="aff-how-title">
        <p className="aff-eyebrow">How it works</p><h2 id="aff-how-title">From sharing a link to requesting a payout</h2>
        <div className="aff-steps">
          {[
            ["01 · Join", "Join as an individual or an authorised organisation, or add Affiliate to your existing adult account."],
            ["02 · Share", "Use your tracked link with editable email and WhatsApp templates, and a flyer with your own QR code."],
            ["03 · Track", "See signups and qualifying paying families separately. Free accounts and trials don’t earn commission."],
            ["04 · Request payout", "Once cleared earnings reach the local minimum, request payout to a verified destination."],
          ].map(([title, copy], index) => {
            const Icon = [UserRoundPlus, Share2, ChartNoAxesColumn, Wallet][index];
            return <article className={`aff-card aff-step aff-step-${index + 1}`} key={title}><span className="aff-icon-tile"><Icon size={27} strokeWidth={1.8} aria-hidden="true" /></span><strong>{title}</strong><p>{copy}</p></article>;
          })}
        </div>
        <aside className="aff-card aff-dashboard" aria-label="Example affiliate dashboard">
          <div><p className="aff-eyebrow">Example dashboard · Demo data</p><h2>Your referrals</h2><p>See how joined families turn into eligible earnings, without showing learner information.</p></div>
          <div><div className="aff-row"><span>Families joined</span><strong>26</strong></div><div className="aff-row"><span>Qualifying paying families</span><strong>10</strong></div><div className="aff-row"><span>Earnings</span><span className="aff-chip">Pending · Available · Paid</span></div></div>
        </aside>
      </section>

      <section className="aff-section aff-soft" id="estimate" aria-labelledby="aff-estimate-title">
        <div className="aff-wrap aff-estimate-grid">
          <div><p className="aff-eyebrow">Estimate before you join</p><h2 id="aff-estimate-title">What could you earn?</h2><p>See how qualifying referrals could translate into commission. Choose your country, then try the calculator where an example is available.</p>
            <div className="aff-guide"><h3>What goes into the estimate?</h3><ol><li><strong>Qualifying paying families</strong><span>Count families referred through your Affiliate link who make an eligible payment. Free sign-ups and trials don’t count.</span></li><li><strong>Billing basis</strong><span>Choose monthly or annual payments. An annual payment is counted once, not as monthly income.</span></li><li><strong>Net receipt per family</strong><span>Use what AttoLearn receives after discounts, credits, applicable tax and payment fees, not the advertised price.</span></li></ol><p className="aff-formula"><strong>Australian example:</strong> paying families × net receipt per family × 15%</p></div>
          </div>
          <div className="aff-card aff-calculator"><label htmlFor="aff-country">Change country</label><select id="aff-country" value={country ?? ""} onChange={(event) => { if (isAffiliateCountry(event.target.value)) changeCountry(event.target.value); }}><option value="" disabled>Select your country</option>{affiliateCountries.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select>
            {!saved && !chosenCountry && detectedCountry && <p className="aff-country-suggestion">Suggested country: {detectedCountryName}. You can change it.</p>}
            <p className="aff-market-note" aria-live="polite">{!country ? "Choose your country to view local availability." : australianExample ? "Australia is shown as an illustrative design example. This does not confirm that enrolment is live." : `An earnings example and enrolment terms are not verified for ${selectedCountry}.`}</p>
            {australianExample && <fieldset className="aff-fields"><legend>Australian example assumptions</legend><div className="aff-field-row"><div className="aff-field"><label htmlFor="aff-count">Qualifying paying families</label><input id="aff-count" type="number" min="0" step="1" value={count} onChange={(event) => setCount(Number(event.target.value))} /></div><div className="aff-field"><label htmlFor="aff-basis">Billing basis</label><select id="aff-basis" value={basis} onChange={(event) => setBasis(event.target.value as "monthly" | "annual")}><option value="monthly">One monthly payment per family</option><option value="annual">One annual payment per family</option></select></div></div><div className="aff-field"><label htmlFor="aff-receipt">Example net receipt per family (A$)</label><input id="aff-receipt" type="number" min="0" step="0.01" value={receipt} onChange={(event) => setReceipt(Number(event.target.value))} /></div></fieldset>}
            {australianExample && <p className="aff-result" role="status"><strong>{new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", currencyDisplay: "code" }).format(total)}</strong><span>estimated on this set of {basis} payments</span></p>}
            {australianExample && <p className="aff-small">Illustrative, not guaranteed. The Australian example uses 15% of qualifying receipts after discounts, credits, applicable tax and actual provider fees. The receipt is your assumption, not AttoLearn’s price.</p>}
          </div>
        </div>
      </section>

      <section className="aff-wrap aff-section" aria-labelledby="aff-kit-title"><p className="aff-eyebrow">Marketing kit</p><h2 id="aff-kit-title">Ready-made materials you can personalise</h2><div className="aff-kit"><article className="aff-card"><h3>Example flyer</h3><div className="aff-flyer"><div className="aff-flyer-mark" aria-hidden="true"><Link2 size={32} strokeWidth={1.8} /></div><strong>Find the next skill to practise</strong><p>Try a sample question, then start free if it’s right for your family.</p><span>Personal referral QR appears here after joining.</span></div></article><article className="aff-card"><h3>Example message</h3><blockquote><span className="aff-message-icon" aria-hidden="true"><MessageCircle size={28} strokeWidth={1.8} /></span><span>“If you’re looking for extra practice at home, here’s a sample from AttoLearn. I may earn commission if you subscribe through my link.”</span></blockquote><p className="aff-small">Preview only. You edit and share the message yourself. Your tracked link and disclosure stay with the final version.</p></article></div></section>

      <section className="aff-section aff-soft aff-join-section" aria-labelledby="aff-join-title"><div className="aff-wrap aff-join-grid"><div><p className="aff-eyebrow">Entry point · Main Join</p><h2 id="aff-join-title">Choose how to join</h2><div className="aff-roles"><a href={FamilySignupLink}>Parent</a><a href={TutorJoinLink}>Tutor</a><a href={CentreJoinLink}>Tuition Centre</a><Link href="/affiliates">Join as an affiliate</Link></div><p>The Affiliate option leads to this programme page first. It does not submit a Join form.</p></div><div className="aff-card"><p className="aff-eyebrow">Affiliate Join</p><h3>Join as an affiliate</h3><p>Affiliate Join needs an adult account and current programme terms. No customer plan, learner details or payout information are required to explore this route.</p><div className="aff-actions"><Link className="aff-button" href={joinHref(country)}>Continue to Affiliate Join <ArrowRight size={19} aria-hidden="true" /></Link><Link className="aff-button aff-button-alt" href="https://al.attolearn.com/">Already have an account? Log in</Link></div></div></div></section>

      {country && <AffiliateListings key={country} country={country} />}
      <section className="aff-wrap aff-section aff-faq" aria-labelledby="aff-faq-title"><h2 id="aff-faq-title">Affiliate questions</h2><details><summary>Can I join just as an Affiliate?</summary><p>The programme is intended for eligible adults and authorised organisations. A customer plan is not required to explore Affiliate Join.</p></details><details><summary>When can I request a payout?</summary><p>Payout depends on the current programme terms, cleared earnings and a verified payout destination for your country.</p></details><details><summary>Is this the same as ordinary member referrals?</summary><p>No. The Affiliate Programme uses its own eligibility, tracking and terms.</p></details></section>
    </div>
  );
}

