"use client";

import { useState, type FormEvent } from "react";

const fieldClass = "mt-1 block min-h-[43px] w-full min-w-0 rounded-[9px] border border-[#89adaf] bg-white px-2.5 py-2 text-base text-[#143440]";

export default function PartnerPreviewForm() {
  const [previewed, setPreviewed] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      setPreviewed(false);
      setError(true);
      event.currentTarget.reportValidity();
      return;
    }
    setError(false);
    setPreviewed(true);
  }

  return (
    <form onSubmit={handleSubmit} onChange={() => setError(false)} noValidate autoComplete="off" className="rounded-[20px] border border-[#cce2dd] bg-white p-[clamp(15px,3vw,24px)] shadow-[0_16px_36px_#164e4320]">
      <p className="mb-3 text-sm text-[#35515c]">Preview only. Use test details; nothing is sent or saved. Please don&apos;t enter any learner information.</p>
      <div className="grid gap-[14px] sm:grid-cols-2">
        <label className="partners-field text-sm">Your name<input required name="name" maxLength={100} placeholder="e.g. Sam Taylor" className={fieldClass} onChange={() => setPreviewed(false)} /></label>
        <label className="partners-field text-sm">Work email<input required type="email" name="email" maxLength={150} placeholder="e.g. sam@example.com" className={fieldClass} onChange={() => setPreviewed(false)} /></label>
        <label className="partners-field text-sm">Organisation<input required name="organisation" maxLength={150} className={fieldClass} onChange={() => setPreviewed(false)} /></label>
        <label className="partners-field text-sm">Country or main market<input required name="country" maxLength={100} className={fieldClass} onChange={() => setPreviewed(false)} /></label>
        <label className="partners-field text-sm">I&apos;m interested in<select required name="interest" defaultValue="" className={fieldClass} onChange={() => setPreviewed(false)}><option value="">Choose one</option><option>Organisation access</option><option>Branded programme</option><option>Platform integration</option><option>Not sure yet</option></select></label>
        <label className="partners-field text-sm">Approximate learners (optional)<select name="size" defaultValue="" className={fieldClass} onChange={() => setPreviewed(false)}><option value="">Choose a range</option><option>Under 100</option><option>100–499</option><option>500–1,999</option><option>2,000+</option></select></label>
        <label className="partners-field text-sm sm:col-span-2">What would you like to achieve?<textarea required name="message" maxLength={1000} rows={3} className={`${fieldClass} min-h-[86px] resize-y`} onChange={() => setPreviewed(false)} /></label>
      </div>
      <button type="submit" className="partners-strong mt-[14px] inline-flex min-h-[46px] items-center rounded-[11px] border border-[#0d637d] bg-[#0d637d] px-[17px] py-2.5 text-sm text-white hover:bg-[#094d60]">Preview enquiry <span aria-hidden="true" className="ml-2">→</span></button>
      {error && <p role="alert" className="mt-3 rounded-lg bg-[#fff0ed] p-2.5 text-sm text-[#8c3028]">Please complete the required fields and enter a valid work email. Nothing has been sent.</p>}
      <p role="status" aria-live="polite" className={previewed ? "mt-3 rounded-lg bg-[#e3f5ed] p-2.5 text-sm text-[#145444]" : "sr-only"}>{previewed ? "Preview complete. Nothing was sent or saved." : ""}</p>
    </form>
  );
}
