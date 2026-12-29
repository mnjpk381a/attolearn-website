"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { CentreJoinLink, FamilySignupLink, SignInLink, TutorJoinLink } from "@/constants/plans";
import { AFFILIATE_COUNTRY_STORAGE_KEY, affiliateCountries, isAffiliateCountry } from "@/lib/affiliate-country";

const roles = [
  { key: "parent", group: "Family account", title: "Parent or guardian", copy: "For school and home education. Add a learner, choose practice and follow progress.", action: "Join as a parent or guardian", href: FamilySignupLink, art: "/images/homepage/pathways/families.png" },
  { key: "tutor", group: "Tutor account", title: "Independent tutor", copy: "Assign practice and see progress for learners linked with parent approval.", action: "Join as a tutor", href: TutorJoinLink, art: "/images/homepage/pathways/tutors.png" },
  { key: "centre", group: "Centre account", title: "Tuition centre", copy: "Manage teachers and linked learners in one centre workspace.", action: "Join as a tuition centre", href: CentreJoinLink, art: "/images/homepage/pathways/tuition-centres.png" },
];

export default function JoinChooser() {
  const params = useSearchParams();
  const affiliateMode = params.get("role") === "affiliate";
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [chosenCountry, setChosenCountry] = useState<{ from: string | undefined; value: string } | null>(null);
  const [affiliateType, setAffiliateType] = useState<"individual" | "organisation">("individual");
  const requested = params.get("country")?.toUpperCase();
  const saved = mounted ? window.localStorage.getItem(AFFILIATE_COUNTRY_STORAGE_KEY) : null;
  const manualCountry = chosenCountry && (chosenCountry.from === requested || chosenCountry.value === requested) ? chosenCountry.value : null;
  const country = manualCountry ?? (isAffiliateCountry(requested) ? requested : isAffiliateCountry(saved) ? saved : null);
  const countryName = affiliateCountries.find((item) => item.code === country)?.label ?? "your country";

  function changeCountry(value: string) {
    setChosenCountry({ from: requested, value });
    window.localStorage.setItem(AFFILIATE_COUNTRY_STORAGE_KEY, value);
    if (affiliateMode) {
      const url = new URL(window.location.href);
      url.searchParams.set("country", value);
      window.history.replaceState(window.history.state, "", url);
    }
  }

  if (affiliateMode) return <div id="join-page" className="join-affiliate-mode">
    <section className="join-hero"><div className="join-wrap"><p className="join-eyebrow">Affiliate account</p><h1>Join as an affiliate</h1><p className="join-intro">This is the affiliate-only version of Join. Choose how you would take part, then review the current programme terms for your country.</p></div></section>
    <section className="join-wrap join-body"><div className="join-affiliate-panel"><label htmlFor="join-aff-country">Change country</label><select id="join-aff-country" value={country ?? ""} onChange={(event) => { if (isAffiliateCountry(event.target.value)) changeCountry(event.target.value); }}><option value="" disabled>Select your country</option>{affiliateCountries.map((item) => <option value={item.code} key={item.code}>{item.label}</option>)}</select>
      <fieldset><legend>Join as</legend><label><input type="radio" name="affiliate-type" checked={affiliateType === "individual"} onChange={() => setAffiliateType("individual")} /> Individual</label><label><input type="radio" name="affiliate-type" checked={affiliateType === "organisation"} onChange={() => setAffiliateType("organisation")} /> Organisation</label></fieldset>
      <p role="status">{country ? `Affiliate enrolment and current terms have not been verified for ${countryName}. Account creation is not enabled on this page yet.` : "Choose your country to check local Affiliate availability. Account creation is not enabled on this page yet."}</p><p>No customer plan, learner setup or payout details are needed to explore the programme. Existing eligible adults can use their current sign-in when enrolment opens.</p>
      <div className="join-affiliate-actions"><Link href="/affiliates" className="join-button">Back to Affiliates</Link><a href={SignInLink} className="join-button join-button-light">Existing account? Log in</a></div>
    </div></section>
  </div>;

  return <div id="join-page">
    <section className="join-hero"><div className="join-wrap join-hero-layout"><div><p className="join-eyebrow">Join AttoLearn</p><h1>Find your way into AttoLearn</h1><p className="join-intro">Learning at home, helping learners practise or sharing AttoLearn? Choose the account that matches.</p><a className="join-returning" href={SignInLink}>Already have an account? Log in →</a></div><figure><Image src="/images/homepage/home-hero-right.png" alt="AttoLearn illustrated learning dashboard and owl mascot" width={640} height={440} priority /></figure></div></section>
    <section className="join-wrap join-body" aria-labelledby="join-choice-title"><div className="join-heading"><h2 id="join-choice-title">Choose your account</h2><p>We’ll take you straight to the right place.</p></div>
      <div className="join-roles">{roles.map((role) => <article className={`join-role join-role-${role.key}`} key={role.key}><div className="join-role-top"><Image src={role.art} alt="" width={74} height={65} /><span>{role.group}</span></div><div className="join-role-copy"><h3>{role.title}</h3><p>{role.copy}</p></div><a href={role.href} className="join-role-action">{role.action} <span aria-hidden="true">→</span></a></article>)}
        <article className="join-role join-role-affiliate"><div className="join-role-top"><svg viewBox="0 0 80 72" aria-hidden="true"><circle cx="41" cy="37" r="31" fill="#e2f1ef"/><path d="M34 26 22 35a9 9 0 0 0 11 14l9-7M45 46l12-9a9 9 0 0 0-11-14l-9 7M33 42l14-12" fill="none" stroke="#087986" strokeWidth="5" strokeLinecap="round"/><path d="M59 15v10m-5-5h10" stroke="#dd9d17" strokeWidth="3" strokeLinecap="round"/></svg><span>Affiliate programme</span></div><div className="join-role-copy"><h3>Affiliate</h3><p>Recommend AttoLearn without a learner account or customer plan. Check your local programme details first.</p></div><Link href="/affiliates" className="join-role-action">Join as an affiliate <span aria-hidden="true">→</span></Link></article>
      </div>
      <div className="join-secondary"><section><h2>Here to practise?</h2><p>Use your own learner login. A parent or guardian sets up your profile.</p><a href={SignInLink}>Log in to practise</a></section><section><h2>Received a private invitation?</h2><p>Open the original invitation link instead. It keeps the offer or referral connected.</p><Link href="/contact">Get help with an invitation</Link></section></div>
      <p className="join-guide">Not sure what happens next? <Link href="/start-here">See Start Here and try a sample question</Link>.</p>
    </section>
  </div>;
}
