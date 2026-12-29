"use client";
import { useState } from "react";

export default function FamilyBilling(){
  const [billing,setBilling]=useState<"monthly"|"yearly">("monthly");
  return <><fieldset className="family-billing"><legend>Choose how you pay</legend><div><label><input type="radio" name="family-billing" value="monthly" checked={billing==="monthly"} onChange={()=>setBilling("monthly")} /><span><strong>A$13</strong> / month</span></label><label><input type="radio" name="family-billing" value="yearly" checked={billing==="yearly"} onChange={()=>setBilling("yearly")} /><span><strong>A$125</strong> / year</span></label></div></fieldset><button className="family-button family-paid-disabled" type="button" disabled aria-describedby="family-checkout-pending">Start a Paid Family Plan</button><p className="family-small">Prices are in Australian dollars. Review the total and renewal details before payment.</p><p className="family-checkout-pending" id="family-checkout-pending">Paid checkout is not available from this preview yet. Start Free remains available.</p></>;
}
