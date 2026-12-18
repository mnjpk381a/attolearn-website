"use client";

import { useMemo, useState } from "react";
import { approvedCoverage, approvedGuestActivities, type CoverageCountry, type CoverageSubject } from "@/lib/curriculum-coverage";
import "./curriculum-explorer.css";

const subjects: { name: CoverageSubject; icon: string }[] = [
  { name: "English", icon: "📖" }, { name: "Mathematics", icon: "+−" }, { name: "Science", icon: "🧪" },
];
const countries: { code: CoverageCountry; label: string }[] = [
  { code: "AU", label: "Australia" }, { code: "GB", label: "United Kingdom" }, { code: "US", label: "United States" },
];
const learnerCountries: { code: CoverageCountry; label: string }[] = [
  { code: "AU", label: "Australia" }, { code: "GB", label: "United Kingdom" },
  { code: "NZ", label: "New Zealand" }, { code: "US", label: "United States" },
  { code: "OTHER", label: "Other country" },
];
const years = Array.from({ length: 11 }, (_, n) => n);
const colours = ["#16a67e", "#0a93ba", "#6255bd", "#dc6a84", "#eeb53d", "#8a63ca", "#1aa7a4", "#e37e42", "#477ac6", "#b2639d", "#17806d"];
function yearName(country: CoverageCountry, year: number) {
  if (year === 0) return country === "AU" ? "Foundation" : country === "US" ? "Kindergarten" : "Reception";
  return `${country === "US" ? "Grade" : "Year"} ${year}`;
}

export default function CurriculumExplorer({ audience = "", learnerView = false }: { audience?: string; learnerView?: boolean }) {
  const [country, setCountry] = useState<CoverageCountry>("AU");
  const [curriculum, setCurriculum] = useState("ACARA-v9");
  const [subject, setSubject] = useState<CoverageSubject>("Mathematics");
  const [year, setYear] = useState<number | null>(null);
  const guestYears = useMemo(() => years.filter(y => approvedGuestActivities.some(a => a.country === country && a.curriculum === curriculum && a.subject === subject && a.year === y && a.playableWithoutAccount)), [country, curriculum, subject]);
  const selectedYear = year !== null && guestYears.includes(year) ? year : guestYears[0] ?? null;
  const coverage = selectedYear === null ? null : approvedCoverage.find(c => c.country === country && c.curriculum === curriculum && c.subject === subject && c.year === selectedYear && c.deliverable) ?? null;
  function chooseCountry(next: CoverageCountry) { setCountry(next); setCurriculum(next === "AU" ? "ACARA-v9" : ""); setYear(null); }
  function chooseCurriculum(next: string) { setCurriculum(next); setYear(null); }
  function chooseSubject(next: CoverageSubject) { setSubject(next); setYear(null); }
  const displaySubjects = learnerView || audience === "tutor" || audience === "centre" ? [subjects[1], subjects[0], subjects[2]] : subjects;
  return <section className="ce" aria-labelledby={audience ? undefined : "ce-title"}><div className="ce-wrap">
    {!audience && <div className="ce-intro"><h1 id="ce-title">Curriculum Coverage</h1><p>Explore Maths, English and Science from Foundation or Kindergarten through Year 10, using local year names where applicable. The filters show the scope you can browse, not a promise of content for every combination.</p></div>}
    {audience && <p className="ce-audience-intro">{audience}</p>}
    <div className="ce-controls"><label>Country <select value={country} onChange={e => chooseCountry(e.target.value as CoverageCountry)}>{(learnerView ? learnerCountries : [...countries, {code: "OTHER" as CoverageCountry, label: "Other country"}]).map(c => <option value={c.code} key={c.code}>{c.label}</option>)}</select></label><label>Curriculum <select value={curriculum} onChange={e => chooseCurriculum(e.target.value)}><option value="">Choose curriculum</option><option value="ACARA-v9">Australian Curriculum v9{country === "AU" ? "" : " · Australian content"}</option></select></label></div>
    <div className="ce-subjects" role="group" aria-label="Subject">{displaySubjects.map(s => <button type="button" key={s.name} aria-pressed={subject === s.name} onClick={() => chooseSubject(s.name)}><span aria-hidden="true">{learnerView && s.name === "Mathematics" ? "🧮" : s.icon}</span>{(learnerView || audience === "tutor" || audience === "centre") && s.name === "Mathematics" ? "Maths" : s.name}</button>)}</div>
    <div className="ce-years" role="group" aria-label="School year" aria-describedby="ce-year-help">{years.map(y => {const eligible=guestYears.includes(y);return <button type="button" key={y} style={{ "--ce-colour": colours[y], "--ce-lean": `${(y-5)*1.7}deg`, "--ce-offset": `${Math.round((y-5)*(y-5)*.78)}px` } as React.CSSProperties} disabled={!eligible} aria-pressed={selectedYear === y} aria-label={`${yearName(country,y)}: ${eligible ? "Free guest practice" : "No free guest practice"}`} title={eligible ? yearName(country,y) : `${yearName(country,y)}: No free guest practice`} onClick={() => setYear(y)}><span aria-hidden="true">{y===0 ? (learnerView ? "F" : "F/K") : y}</span></button>})}</div><p id="ce-year-help" className="ce-year-help">Grey years don’t have free guest practice for this selection.</p>
    <div className="ce-sheet" role="region" aria-live="polite" aria-label="Curriculum results"><div className="ce-sheet-head"><span className={`ce-sheet-icon${subject === "Mathematics" ? " ce-maths-icon" : ""}`} aria-hidden="true">{subjects.find(s => s.name === subject)?.icon}</span><div><h2>{subject}{selectedYear !== null ? ` – ${yearName(country,selectedYear)}` : ""}</h2><p>{(learnerView ? learnerCountries : countries).find(c => c.code === country)?.label} · {curriculum ? "Australian Curriculum v9" + (country === "AU" ? "" : " (Australian content, not local curriculum coverage)") : "Choose a curriculum"}</p></div></div>
      {!audience && <p className="ce-sample-note"><strong>Design preview:</strong> The topics and coverage labels in the reference are examples, not a live coverage check.</p>}
      {coverage ? <><p className="ce-scope">{coverage.scope === "partial" ? "Selected verified topics" : "Verified topic coverage"} for this exact selection</p><div className="ce-topics">{coverage.topics.map((t,i) => <article className="ce-topic" key={t.name}><header><span>{i+1}</span><h3>{t.name}</h3></header><ul>{t.subtopics.map(st => <li key={st}>{st}</li>)}</ul></article>)}</div></> : audience === "centre" && country === "AU" && curriculum === "ACARA-v9" && subject === "Mathematics" ? <div className="ce-centre-example"><p>Example topics only · not a live coverage check</p><h3>Maths across school years <span>Illustrative examples</span></h3><div className="ce-centre-topics"><article><span>Year 4 · Number</span><strong>Equivalent fractions</strong></article><article><span>Year 6 · Number</span><strong>Decimals and fractions</strong></article></div><p>These examples can help picture group planning; they do not indicate live coverage or guest availability.</p></div> : audience === "tutor" && country === "AU" && curriculum === "ACARA-v9" && subject === "Mathematics" ? <div className="ce-tutor-example"><p>Example topics only · not a live coverage check</p><h3>Maths · Year 1 <span>Illustrative example</span></h3><div className="ce-tutor-topics"><article><span>Number</span><strong>Numbers to 120</strong></article><article><span>Algebra</span><strong>Repeating patterns</strong></article></div><p>Choose another selection to browse verified coverage. These examples do not indicate guest availability.</p></div> : learnerView && country === "AU" && curriculum === "ACARA-v9" && subject === "Mathematics" ? <div className="ce-learner-example"><strong>Maths · Year 5 <span>Illustrative example, not live coverage</span></strong><ul><li>Equivalent fractions</li><li>Comparing fractions</li></ul><a href="#sample">Try this lesson sample</a></div> : <div className="ce-empty"><strong>Explore another selection</strong><p>Choose another country, curriculum or subject to browse approved topics.</p></div>}
      {guestYears.length === 0 ? <p className="ce-guest-empty">No free guest practice for this subject and curriculum.</p> : <a className="ce-guest-link" href="https://al.attolearn.com/try">Try selected Australian Curriculum v9 practice without an account →</a>}
      {!audience && <>
        {guestYears.length > 0 && <div className="ce-try-panel">
          <div><strong>Want to try a few questions?</strong><p>Guest practice uses selected Australian Curriculum v9 topics. No account needed.</p></div>
          <a href="https://al.attolearn.com/try">Try more questions ›</a>
        </div>}
        <details className="ce-year-details"><summary>Why are some years grey?</summary><p>Grey years have no verified guest activities for your selection. Signed-in access may include other topics.</p></details>
      </>}
    </div>
    {audience && <p className="ce-general-guest">Guest practice offers selected Australian Curriculum v9 topics without an account. <a href="https://al.attolearn.com/try">Open guest practice</a> to see its current choices. Guest availability does not describe signed-in access or plan entitlements.</p>}
  </div></section>;
}
