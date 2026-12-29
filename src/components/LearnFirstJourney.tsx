"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import "./learn-first.css";

type Result = { right: boolean; priorWrong: boolean; helpUsed: boolean } | null;
const answers = ["1/4", "2/4", "3/4"];

export default function LearnFirstJourney() {
  const [choice, setChoice] = useState("");
  const [hint, setHint] = useState(false);
  const [helpUsed, setHelpUsed] = useState(false);
  const [hadWrong, setHadWrong] = useState(false);
  const [stage, setStage] = useState(1);
  const [result, setResult] = useState<Result>(null);
  const [error, setError] = useState("");
  const activeHeading = useRef<HTMLHeadingElement>(null);
  function goToStage(n: number) { setStage(n); requestAnimationFrame(() => activeHeading.current?.focus()); }
  function check() {
    if (!choice) { setError("Choose one fraction first."); return; }
    const right = choice === "2/4";
    setResult({ right, priorWrong: hadWrong, helpUsed });
    if (!right) setHadWrong(true);
    setError(""); goToStage(2);
  }
  function retry() { setChoice(""); setResult(null); setError(""); goToStage(1); }
  function reset() { setChoice(""); setHint(false); setHelpUsed(false); setHadWrong(false); setResult(null); setError(""); goToStage(1); }
  return <section className="lf-band" id="example" aria-labelledby="example-title"><div className="lf-wrap">
    <div className="lf-head"><p className="lf-overline">Try it yourself</p><h2 id="example-title">From a lesson to Today’s Best Step</h2><p>Learn how equivalent fractions name the same amount, then try one question on the same skill. Feedback and the next recommendation are separate steps.</p><p className="lf-route-note">This public example needs no account. Your answer is not saved to a learner record or used to update mastery.</p></div>
    <section className="lf-lesson" id="learn-first" aria-labelledby="lesson-title"><p className="lf-overline">Year 4 Maths · Australian Curriculum example</p><h3 id="lesson-title">Learn first: Equivalent fractions</h3><p><strong>What you’ll learn:</strong> Show how two fractions with different numbers can represent the same part of a whole.</p>
      <div className="lf-lesson-grid"><div className="lf-note"><strong>Why the fractions are equal</strong><span>Split every equal part into smaller equal parts. There are more pieces, but the shaded amount stays the same.</span></div><figure className="lf-diagram"><svg viewBox="0 0 332 113" role="img" aria-labelledby="strip-title strip-desc"><title id="strip-title">One third and two sixths cover the same amount</title><desc id="strip-desc">Two equal bars: one of three parts is shaded on the top bar, and two of six are shaded on the bottom bar. The shading ends at the same point.</desc><g fill="#f2f8f8" stroke="#16646a" strokeWidth="1.5"><rect x="34" y="19" width="270" height="28" rx="4"/><rect x="34" y="68" width="270" height="28" rx="4"/></g><path fill="#9de1cd" d="M35 20h89v26H35zM35 69h89v26H35z"/><path d="M124 20v26m90-26v26M79 69v26m45-26v26m45-26v26m45-26v26m45-26v26m45-26v26" stroke="#16646a" strokeWidth="1.5"/><path d="M124 47v21" stroke="#16646a" strokeDasharray="3 3"/><g fill="#153b3e" fontSize="12" fontFamily="system-ui"><text x="5" y="38">1/3</text><text x="5" y="87">2/6</text></g></svg><figcaption>Both strips show the same shaded amount.</figcaption></figure><div className="lf-note"><strong>Worked example: 1/3 = 2/6</strong><ol><li>Start with one of three equal parts.</li><li>Split every third in two. Now there are six equal parts.</li><li>The original shaded third covers two of them, so 1/3 = 2/6.</li></ol></div></div><p><a className="lf-btn" href="#demo-stage-1" onClick={() => window.setTimeout(() => activeHeading.current?.focus({ preventScroll: true }), 0)}>Try the practice question ↓</a></p>
    </section>
    <div className="lf-journey"><nav className="lf-steps" aria-label="Example steps"><ol>{["Practise", "Feedback", "Next step"].map((label,i) => <li key={label} aria-current={stage === i+1 ? "step" : undefined}><span>{i+1}</span> {label}</li>)}</ol></nav>
      {stage === 1 && <article className="lf-panel" id="demo-stage-1" aria-labelledby="practice-title"><h3 id="practice-title" ref={activeHeading} tabIndex={-1}>1. Answer a practice question</h3><p><span className="lf-badge">Year 4 Maths · Australian Curriculum example</span></p><fieldset><legend>Which fraction is equal to one half?</legend><div className="lf-answers">{answers.map(answer => <label className="lf-answer" key={answer}><input type="radio" name="fraction" value={answer} checked={choice === answer} onChange={() => { setChoice(answer); setError(""); }} />{answer}</label>)}</div></fieldset><div className="lf-actions"><button type="button" className="lf-btn lf-teal" onClick={check}>Check answer</button><button type="button" className="lf-btn" aria-expanded={hint} aria-controls="lf-hint" onClick={() => { setHint(!hint); if (!hint) setHelpUsed(true); }}>{hint ? "Hide hint" : "Show hint"}</button></div>{hint && <p id="lf-hint" className="lf-hint">If you cut each half into two equal pieces, you’ll have four pieces in all. How many pieces are in one of the original halves?</p>}{error && <p role="status" className="lf-error">{error}</p>}</article>}
      {stage === 2 && result && <article className="lf-panel" id="demo-stage-2" aria-labelledby="feedback-title"><h3 id="feedback-title" ref={activeHeading} tabIndex={-1}>2. See the feedback</h3><p className={result.right ? "lf-correct" : "lf-incorrect"} role="status">{result.right ? "✓ Correct. If you split one half into two equal pieces, it covers two of the four parts." : "✕ Not quite. Count how many equal pieces make one half, or use a fraction strip to check."}</p><p className="lf-chosen">Your answer: {choice}</p><div className="lf-actions"><button type="button" className="lf-btn lf-teal" onClick={() => goToStage(3)}>See the next step</button><button type="button" className="lf-btn" onClick={retry}>Try the question again</button></div></article>}
      {stage === 3 && result && <article className="lf-panel" id="demo-stage-3" aria-labelledby="next-title"><h3 id="next-title" ref={activeHeading} tabIndex={-1}>3. See the evidence and next step</h3><p className="lf-small">Illustrative parent view</p><ul className="lf-status"><li><span>1</span><div><strong>What this attempt showed</strong><p>{!result.right ? "This attempt doesn’t yet show that the fractions are equivalent." : result.helpUsed ? "Correct after opening support." : result.priorWrong ? "Correct after another attempt." : "Correct on the first attempt without opening support."}</p></div></li><li><span>2</span><div><strong>What we don’t know yet</strong><p>One question doesn’t establish mastery or tell us whether the skill will stick.</p></div></li><li><span>3</span><div><strong>Today’s Best Step</strong><p>{!result.right ? "Build the idea with a fraction strip, then try another equivalent fraction." : result.helpUsed || result.priorWrong ? "Try a similar question without support: which fraction with six parts equals one half?" : "Apply the idea in a new way: use a number line to explain whether 1/2 or 3/4 is greater."}</p></div></li></ul><div className="lf-route-note"><p>The real product can draw on your goal and multiple sessions. This illustration only shows how recommendations can differ.</p></div><div className="lf-actions"><button type="button" className="lf-btn" onClick={reset}>Start again</button><Link className="lf-btn lf-teal" href="#roles">Choose how to start</Link></div></article>}
    </div></div></section>;
}
