"use client";

import { useEffect, useMemo, useState } from "react";
import type { CoverageCountry, CoverageSubject } from "@/lib/curriculum-coverage";
import "./curriculum-explorer.css";

type GuestYear = { year: number; playable: boolean; topics: { name: string; subtopics: string[] }[] };
type CurriculumOption = { id: string; name: string };

const subjects: { name: CoverageSubject; icon: string }[] = [
  { name: "English", icon: "📖" }, { name: "Mathematics", icon: "+−" }, { name: "Science", icon: "🧪" },
];
const countries: { code: CoverageCountry; label: string }[] = [
  { code: "AU", label: "Australia" }, { code: "GB", label: "United Kingdom" },
  { code: "NZ", label: "New Zealand" }, { code: "US", label: "United States" },
  { code: "OTHER", label: "Other country" },
];
const years = Array.from({ length: 11 }, (_, n) => n);
const colours = ["#ad3268", "#5722a5", "#6629c2", "#3d8530", "#ffbd25", "#b65415", "#bf3344", "#087768", "#1f54b9", "#7945a8", "#b32768"];
const lightColours = ["#e88ab3", "#8b53e9", "#9d69f8", "#81bd55", "#ffe565", "#fda150", "#f97479", "#45c9bc", "#668cf2", "#bf92ec", "#f278ad"];

function yearName(country: CoverageCountry, year: number) {
  if (year === 0) return country === "AU" ? "Foundation" : country === "US" ? "Kindergarten" : "Reception";
  return `${country === "US" ? "Grade" : "Year"} ${year}`;
}

export default function CurriculumExplorer({ audience = "", learnerView = false }: { audience?: string; learnerView?: boolean }) {
  const [country, setCountry] = useState<CoverageCountry>("AU");
  const [curriculumOption, setCurriculumOption] = useState<CurriculumOption | null>(null);
  const [curriculum, setCurriculum] = useState("");
  const [subject, setSubject] = useState<CoverageSubject>("Mathematics");
  const [year, setYear] = useState<number | null>(1);
  const [guestYears, setGuestYears] = useState<GuestYear[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/curriculum-coverage?mode=options", { cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("The guest catalogue is temporarily unavailable.");
        return response.json() as Promise<{ curriculum: CurriculumOption }>;
      })
      .then(data => { setCurriculumOption(data.curriculum); setCurriculum(data.curriculum.id); setError(""); })
      .catch(() => { if (!controller.signal.aborted) { setError("The guest catalogue is temporarily unavailable."); setLoading(false); } });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!curriculum) return;
    const controller = new AbortController();
    const query = new URLSearchParams({ mode: "guest", curriculumId: curriculum, subject });
    fetch(`/api/curriculum-coverage?${query}`, { cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Guest practice could not be checked. Please try again shortly.");
        return response.json() as Promise<{ years: GuestYear[]; incomplete: boolean }>;
      })
      .then(data => {
        setGuestYears(data.years);
        setError(data.incomplete ? "Some years could not be checked. Their guest tiles are disabled until availability is confirmed." : "");
        setLoading(false);
      })
      .catch(() => { if (!controller.signal.aborted) { setGuestYears([]); setError("Guest practice could not be checked. Please try again shortly."); setLoading(false); } });
    return () => controller.abort();
  }, [curriculum, subject]);

  const eligibleYears = useMemo(() => guestYears.filter(item => item.playable).map(item => item.year), [guestYears]);
  const selectedYear = year !== null && eligibleYears.includes(year) ? year : eligibleYears[0] ?? null;
  const selectedTopics = guestYears.find(item => item.year === selectedYear)?.topics ?? [];
  const displaySubjects = learnerView || audience === "tutor" || audience === "centre" ? [subjects[1], subjects[0], subjects[2]] : subjects;
  const curriculumLabel = curriculumOption?.name ?? "Australian Curriculum v9";

  function chooseCountry(next: CoverageCountry) { setCountry(next); setCurriculum(next === "AU" ? curriculumOption?.id ?? "" : ""); setGuestYears([]); setLoading(next === "AU" && Boolean(curriculumOption)); setYear(null); }
  function chooseCurriculum(next: string) { setCurriculum(next); setGuestYears([]); setLoading(Boolean(next)); setYear(null); }
  function chooseSubject(next: CoverageSubject) { setSubject(next); setGuestYears([]); setYear(null); setLoading(Boolean(curriculum)); }

  return <section className="ce" aria-labelledby={audience ? undefined : "ce-title"}><div className="ce-wrap">
    {!audience && <div className="ce-intro"><h1 id="ce-title">Curriculum Coverage</h1><p>Explore Maths, English and Science from Foundation or Kindergarten through Year 10, using local year names where applicable. The filters show the scope you can browse, not a promise of content for every combination.</p></div>}
    {audience && <p className="ce-audience-intro">{audience}</p>}
    <div className="ce-controls"><label>Country <select value={country} onChange={event => chooseCountry(event.target.value as CoverageCountry)}>{countries.map(item => <option value={item.code} key={item.code}>{item.label}</option>)}</select></label><label>Curriculum <select value={curriculum} onChange={event => chooseCurriculum(event.target.value)}><option value="">Choose curriculum</option>{curriculumOption && <option value={curriculumOption.id}>{curriculumLabel}{country === "AU" ? "" : " · Australian content, not local coverage"}</option>}</select></label></div>
    <div className="ce-subjects" role="group" aria-label="Subject">{displaySubjects.map(item => <button type="button" key={item.name} data-sub={item.name === "Mathematics" ? "maths" : item.name.toLowerCase()} aria-pressed={subject === item.name} onClick={() => chooseSubject(item.name)}><span className="ce-subject-icon" aria-hidden="true">{item.icon}</span>{(learnerView || audience === "tutor" || audience === "centre") && item.name === "Mathematics" ? "Maths" : item.name}</button>)}</div>
    <div className="ce-years" role="group" aria-label="School year" aria-describedby="ce-year-help">{years.map(item => { const eligible = !loading && eligibleYears.includes(item); const status = loading ? "Checking guest availability" : eligible ? "Free guest practice" : "No free guest practice"; return <button type="button" key={item} style={{ "--ce-colour": colours[item], "--ce-light": lightColours[item], "--ce-lean": `${(item - 5) * 1.7}deg`, "--ce-offset": `${Math.round((item - 5) * (item - 5) * .78)}px` } as React.CSSProperties} disabled={!eligible} aria-pressed={selectedYear === item && eligible} aria-label={`${yearName(country, item)}: ${status}`} title={`${yearName(country, item)}: ${status}`} onClick={() => setYear(item)}><span aria-hidden="true">{item === 0 ? (learnerView ? "F" : "F/K") : item}</span></button>; })}</div><p id="ce-year-help" className="ce-year-help">{loading ? "Checking free guest practice…" : "Grey years don’t have verified free guest practice for this selection."}</p>
    <div className="ce-sheet" role="region" aria-live="polite" aria-label="Curriculum results"><div className="ce-sheet-head"><span className={`ce-sheet-icon${subject === "Mathematics" ? " ce-maths-icon" : ""}`} aria-hidden="true">{subjects.find(item => item.name === subject)?.icon}</span><div><h2>{subject}{selectedYear !== null ? ` – ${yearName(country, selectedYear)}` : ""}</h2><p>{countries.find(item => item.code === country)?.label} · {curriculum ? `${curriculumLabel}${country === "AU" ? "" : " (Australian content, not local curriculum coverage)"}` : "Choose a curriculum"}</p></div></div>
      {error && <p className="ce-guest-empty" role="status">{error}</p>}
      {loading ? <div className="ce-empty"><strong>Checking guest availability…</strong></div> : selectedYear !== null ? <><p className="ce-scope">Selected Australian Curriculum v9 guest practice topics for this subject and year</p><div className="ce-topics">{selectedTopics.map((topic, index) => <article className="ce-topic" key={`${topic.name}-${index}`}><header><span>{index + 1}</span><h3>{topic.name}</h3></header><ul>{topic.subtopics.map((subtopic, item) => <li key={`${subtopic}-${item}`}>{subtopic}</li>)}</ul></article>)}</div></> : <div className="ce-empty"><strong>Explore another selection</strong><p>Choose another country, curriculum or subject to browse guest practice topics.</p></div>}
      {!loading && !error && selectedYear === null ? <p className="ce-guest-empty">No free guest practice for this subject and curriculum.</p> : null}
      {!loading && selectedYear !== null && <a className="ce-guest-link" href="https://al.attolearn.com/try">Try selected Australian Curriculum v9 practice without an account →</a>}
      {!audience && <>{selectedYear !== null && <div className="ce-try-panel"><div><strong>Want to try a few questions?</strong><p>Guest practice uses selected Australian Curriculum v9 topics. No account needed.</p></div><a href="https://al.attolearn.com/try">Try more questions ›</a></div>}<details className="ce-year-details"><summary>Why are some years grey?</summary><p>Grey years have no verified guest activities for your selection. Signed-in access may include other topics.</p></details></>}
    </div>
    {audience && <p className="ce-general-guest">Guest practice offers selected Australian Curriculum v9 topics without an account. {selectedYear !== null && <a href="https://al.attolearn.com/try">Open guest practice</a>} Guest availability does not describe signed-in access or plan entitlements.</p>}
  </div></section>;
}
