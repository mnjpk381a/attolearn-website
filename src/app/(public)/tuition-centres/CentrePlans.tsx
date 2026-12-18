"use client";

import { useState } from "react";
import { CentreJoinLink } from "@/constants/plans";

const plans = [{id:"starter",name:"Starter",price:49,count:10},{id:"growth",name:"Growth",price:119,count:25},{id:"pro",name:"Pro",price:199,count:50}];

export default function CentrePlans() {
  const [selected,setSelected]=useState("starter");
  return <section className="section wrap" id="free" aria-labelledby="free-title"><p className="eyebrow">Tuition centres</p><h2 id="free-title">What&apos;s included?</h2><div className="plans"><div className="plan"><h3>Tuition Centre Free</h3><p><strong>2 learners + 2 teachers. No card. No time limit.</strong></p><ul><li>A centre workspace with separate staff logins.</li><li>Request parent approval and allocate linked learners to teachers.</li><li>Assign eligible practice and review completed results.</li><li>Upgrade in the same workspace when you need more learner capacity.</li></ul><a className="button primary" href={CentreJoinLink}>Join as a Tuition Centre for Free</a></div><div className="plan plan-paid" id="paid-centre" tabIndex={-1}><p className="eyebrow">Paid plans · Australia</p><h3>Choose a plan for your centre</h3><p>More learner capacity for your centre workspace. Keep existing learner links and work when you upgrade.</p><fieldset className="billing"><legend>Choose a monthly plan</legend><div className="billing-grid">{plans.map(plan=><label key={plan.id}><input type="radio" name="centre-billing" value={plan.id} checked={selected===plan.id} onChange={()=>setSelected(plan.id)} /><span><strong>{plan.name} · A${plan.price}/month</strong><br />Up to {plan.count} learners</span></label>)}</div></fieldset><button className="button primary" type="button" disabled aria-describedby="centre-checkout-note">Start a Paid Centre Plan</button><p className="minor" id="centre-checkout-note">Australian monthly prices. Teacher capacity, total, renewal and payment methods need verification before checkout is enabled. Free signup remains available.</p></div></div><p className="minor">Australian curriculum (ACARA) is labelled wherever shown. It is not a claim of alignment to another country&apos;s curriculum.</p></section>;
}
