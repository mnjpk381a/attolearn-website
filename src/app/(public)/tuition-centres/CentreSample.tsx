"use client";

import { useEffect, useRef, useState } from "react";
import { CentreJoinLink } from "@/constants/plans";

const answers = ["1/4", "2/4", "3/4"];
type Step = "allocate" | "question" | "result";

export default function CentreSample() {
  const [teacher, setTeacher] = useState("Teacher A");
  const [step, setStep] = useState<Step>("allocate");
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const previousStep = useRef<Step>("allocate");
  useEffect(() => {
    if (previousStep.current !== step) {
      if (step === "allocate") document.querySelector<HTMLSelectElement>("#demo-teacher")?.focus();
      if (step === "question") document.querySelector<HTMLInputElement>('#sample input[name="centre-fraction"]')?.focus();
      previousStep.current = step;
    }
  }, [step]);
  const correct = selected === "2/4";
  const reset = () => { setStep("allocate"); setSelected(null); setChecked(false); setHint(false); };
  return <section className="section wrap" id="sample" tabIndex={-1} aria-labelledby="sample-title"><div className="sample" id="fractions"><div><p className="eyebrow">Centre sample · ACARA fractions</p><h2 id="sample-title">Try the manager-to-teacher handoff</h2><p className="section-intro">Allocate a sample learner to a teacher, try the assigned question, then see how the result appears in the centre. No signup or printing.</p><p className="micro">Uses fictional staff and learners. Nothing is saved or sent.</p></div><div className="question">{step === "allocate" && <div id="centre-demo"><p className="eyebrow">1 · Centre manager</p><label htmlFor="demo-teacher"><strong>Allocate learner: Alex (parent approval recorded)</strong></label><select id="demo-teacher" value={teacher} onChange={e=>setTeacher(e.target.value)}><option>Teacher A</option><option>Teacher B</option></select><button className="button primary" type="button" onClick={()=>setStep("question")}>Allocate and assign fractions practice</button></div>}{step !== "allocate" && <><p className="eyebrow">2 · Learner completes practice</p><p className="minor">{teacher} assigned Alex a Year 4 Australian Curriculum fractions activity.</p><fieldset><legend>Which fraction is equal to one half?</legend><p className="minor">Choose an answer, then select <strong>Check answer</strong>.</p><div className="options">{answers.map(answer=><label key={answer} className="option" data-result={checked && selected===answer ? correct ? "correct" : "incorrect" : undefined}><input type="radio" name="centre-fraction" value={answer} checked={selected===answer} aria-describedby="centre-feedback" onChange={()=>{setSelected(answer);setChecked(false);setStep("question");}} />{answer}{checked && selected===answer && <span className="option-result">{correct?"✓ Correct":"✕ Not quite"}</span>}</label>)}</div></fieldset><div className="q-actions"><button className="button primary" type="button" disabled={!selected} onClick={()=>{setChecked(true);setStep("result");}}>Check answer</button><button className="plain" type="button" aria-expanded={hint} aria-controls="centre-hint" onClick={()=>setHint(v=>!v)}>{hint?"Hide hint":"Show hint"}</button><button className="plain" type="button" onClick={reset}>Try again</button></div>{hint && <p className="hint" id="centre-hint">Imagine cutting both halves in two. Now there are four equal pieces. How many pieces make the original half?</p>}<p className="feedback" id="centre-feedback" role="status" aria-live="polite">{checked ? correct ? "✓ Correct. Two quarters equal one half." : "✕ Not quite. Use the hint and try another answer." : ""}</p>{step === "result" && <div className="example-evidence"><strong>3 · Example centre result</strong><p>{teacher} and an authorised manager can review Alex&apos;s completed response. {correct ? "Alex chose 2/4." : `Alex chose ${selected}.`} This can guide the next lesson.</p><p className="minor">One result informs the next session; it does not establish mastery.</p><a href={CentreJoinLink}>Join as a Tuition Centre for Free</a></div>}</>}</div></div></section>;
}
