"use client";

import { useState } from "react";
import { TutorJoinLink } from "@/constants/plans";

const answers = ["1/4", "2/4", "3/4"];

export default function TutorSample() {
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const correct = selected === "2/4";
  const reset = () => { setSelected(null); setChecked(false); setHint(false); requestAnimationFrame(() => document.querySelector<HTMLInputElement>('#sample input[name="tutor-fraction"]')?.focus()); };
  return <section className="section wrap" id="sample" tabIndex={-1} aria-labelledby="sample-title"><div className="sample" id="fractions"><div><p className="eyebrow">Sample · ACARA fractions</p><h2 id="sample-title">Try one question</h2><p className="section-intro">Try a learner question, then see how the same result could inform your next lesson. No signup or printing.</p><p className="micro">Illustrative Australian curriculum example, not a live catalogue item. Your answer stays on this page.</p></div><div className="question"><fieldset><legend>Which fraction is equal to one half?</legend><p className="minor">Choose an answer, then select <strong>Check answer</strong>.</p><div className="options">{answers.map(answer=><label key={answer} className="option" data-result={checked && selected===answer ? correct ? "correct" : "incorrect" : undefined}><input type="radio" name="tutor-fraction" value={answer} checked={selected===answer} aria-describedby="feedback" onChange={()=>{setSelected(answer);setChecked(false);}} />{answer}{checked && selected===answer && <span className="option-result">{correct ? "✓ Correct" : "✕ Not quite"}</span>}</label>)}</div></fieldset><div className="q-actions"><button className="button primary" type="button" disabled={!selected} onClick={()=>setChecked(true)}>Check answer</button><button className="plain" type="button" aria-expanded={hint} aria-controls="hint" onClick={()=>setHint(v=>!v)}>{hint?"Hide hint":"Show hint"}</button>{(selected || checked || hint) && <button className="plain" type="button" onClick={reset}>Try again</button>}</div>{hint && <p className="hint" id="hint">Imagine cutting both halves in two. Now there are four equal pieces. How many pieces make the original half?</p>}<p className="feedback" id="feedback" role="status" aria-live="polite">{checked ? correct ? "✓ Correct. Two quarters equal one half." : "✕ Not quite. Use the hint and try another answer." : ""}</p>{checked && <div className="example-evidence"><strong>Example tutor view</strong><p>{correct ? "The learner chose 2/4. Ask them to explain their reasoning with a different worked example." : `The learner chose ${selected}. Revisit the idea with a fraction strip before another question.`}</p><p className="minor">One answer informs a follow-up; it does not establish mastery.</p><a href={TutorJoinLink}>Join as a Tutor for Free</a></div>}</div></div></section>;
}
