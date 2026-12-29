"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Subject = "maths" | "english" | "science";
const samples = {
  maths: { label: "Maths", description: "Spot a number pattern", name: "Maths · Number patterns", question: "What number comes next?", options: ["18", "20", "24"], answer: 1, hint: "Check how much the number increases at each step.", why: "The pattern adds 4 each time. 16 + 4 = 20.", icon: "icon-maths.png" },
  english: { label: "English", description: "Look for a clue in the text", name: "English · Reading clues", question: "Which detail best shows that it was windy?", options: ["Mia was walking on a path.", "Mia had a hood.", "The branches bent and leaves swept across the path."], answer: 2, hint: "Look for what moved, not what Mia was wearing.", why: "The moving leaves and bending branches are clues that the wind was strong.", icon: "icon-english.png" },
  science: { label: "Science", description: "Read an observation table", name: "Science · Reading an observation table", question: "How much did the seedling grow from Monday to Friday?", options: ["3 cm", "4 cm", "7 cm"], answer: 0, hint: "Friday’s height is the total. Subtract Monday’s height to find the change.", why: "The height increased by 3 cm: 7 cm minus 4 cm.", icon: "icon-science.png" },
} as const;

export default function StartHereSamples() {
  const [subject, setSubject] = useState<Subject>("maths");
  const [choice, setChoice] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [result, setResult] = useState<"correct" | "incorrect" | "neutral" | null>(null);
  const firstChoice = useRef<HTMLInputElement>(null);
  const sample = samples[subject];
  function clear() { setChoice(null); setHint(false); setResult(null); }
  function selectSubject(next: Subject) { setSubject(next); clear(); }
  function check() { setResult(choice === null ? "neutral" : choice === sample.answer ? "correct" : "incorrect"); }
  function reset() { clear(); requestAnimationFrame(() => firstChoice.current?.focus()); }

  return (
    <section className="sg-samples" id="try-a-question" tabIndex={-1} aria-labelledby="sg-samples-heading">
      <div className="sg-wrap">
        <div className="sg-samples-heading">
          <div><p className="sg-eyebrow">Try AttoLearn</p><h2 id="sg-samples-heading">Three quick questions. Pick one.</h2><p>No signup. Your answers stay on this page.</p></div>
          <Link className="sg-ready sg-arrow" href="/join">Ready? Choose how to join</Link>
        </div>
        <div className="sg-lab">
          <aside className="sg-sidebar" aria-labelledby="sample-subject-title">
            <h3 id="sample-subject-title">Choose a subject</h3>
            <div className="sg-switch" role="group" aria-label="Sample subjects">
              {(Object.keys(samples) as Subject[]).map(key => (
                <button type="button" key={key} aria-pressed={subject === key} onClick={() => selectSubject(key)}>
                  <span className="sg-subject-icon" aria-hidden="true"><Image src={`/images/start-here-final/${samples[key].icon}`} alt="" width={36} height={36} /></span>
                  <span className="sg-subject-copy"><strong>{samples[key].label}</strong><span>{samples[key].description}</span></span>
                </button>
              ))}
            </div>
          </aside>
          <div className="sg-sample-card">
            <p className="sg-demo-kicker">{sample.name}</p>
            <div className="sg-stimulus">
              {subject === "maths" ? <div className="sg-maths" aria-label="4, 8, 12, 16, blank">{["4", "8", "12", "16", "?"].map(n => <span key={n}>{n}</span>)}</div> : subject === "english" ? <blockquote>Mia pulled her hood tight. Leaves swept across the path and the branches bent.</blockquote> : <table><caption>Height of a seedling</caption><thead><tr><th scope="col">Day</th><th scope="col">Height</th></tr></thead><tbody><tr><td>Monday</td><td>4 cm</td></tr><tr><td>Friday</td><td>7 cm</td></tr></tbody></table>}
            </div>
            <fieldset className="sg-answers"><legend>{sample.question}</legend>{sample.options.map((option, i) => <label key={option}><input ref={i === 0 ? firstChoice : undefined} type="radio" name="guide-answer" checked={choice === i} onChange={() => { setChoice(i); setResult(null); }} />{option}</label>)}</fieldset>
            <div className="sg-sample-actions"><button type="button" className="sg-check" onClick={check}>Check answer</button><button type="button" className="sg-light" aria-expanded={hint} aria-controls="sg-sample-hint" onClick={() => setHint(!hint)}>{hint ? "Hide hint" : "Show hint"}</button><button type="button" className="sg-light" onClick={reset}>Reset</button></div>
            {hint && <p id="sg-sample-hint" className="sg-hint">{sample.hint}</p>}
            {result && <p className="sg-result" data-result={result} role="status">{result === "neutral" ? "Choose an answer first." : result === "correct" ? `✓ Correct. ${sample.why}` : "✕ Not quite. Try the hint, then choose again."}</p>}
          </div>
        </div>
        <aside className="sg-guest" aria-labelledby="guest-callout-title"><div><p className="sg-eyebrow">Go beyond the sample</p><h3 id="guest-callout-title">Try a full guest practice</h3><p>Try questions from selected Australian Curriculum topics, with hints and feedback. No account needed.</p></div><a className="sg-button sg-gold sg-arrow" href="https://al.attolearn.com/try">Try more questions</a></aside>
        <p className="sg-links"><Link className="sg-arrow" href="/curriculum-coverage">Check curriculum coverage</Link><Link className="sg-arrow" href="/download-the-app">Download the App</Link><Link className="sg-arrow" href="/faq">Browse the FAQ</Link><Link className="sg-arrow" href="/contact">Get help</Link></p>
      </div>
    </section>
  );
}
