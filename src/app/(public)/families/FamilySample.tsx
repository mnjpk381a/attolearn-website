"use client";
import { useRef, useState } from "react";
import { FamilySignupLink } from "@/constants/plans";

const answers = ["1/4","2/4","3/4"];
export default function FamilySample(){
  const [selected,setSelected]=useState<string|null>(null);
  const [checked,setChecked]=useState(false);
  const [hint,setHint]=useState(false);
  const firstChoiceRef=useRef<HTMLInputElement>(null);
  const correct=selected==="2/4";
  const reset=()=>{setSelected(null);setChecked(false);setHint(false);requestAnimationFrame(()=>firstChoiceRef.current?.focus())};
  return <section className="family-sample family-wrap family-section" id="sample" tabIndex={-1} aria-labelledby="family-sample-title"><div className="family-sample-card"><div><p className="family-kicker">Sample · Fractions</p><h2 id="family-sample-title">Try one question</h2><p className="family-intro">See what feedback can look like. No signup, no printing.</p><p className="family-small">An original demo question, not a live catalogue item. Your answer stays on this page.</p></div><div className="family-question"><fieldset><legend>Which fraction is equal to one half?</legend><p>Choose an answer, then select <strong>Check answer</strong>.</p><div className="family-choices">{answers.map((a,index)=><label key={a} className={checked&&selected===a?(correct?"correct":"incorrect"):selected===a?"selected":""}><input ref={index===0?firstChoiceRef:undefined} type="radio" name="family-fraction" value={a} checked={selected===a} onChange={()=>{setSelected(a);setChecked(false)}} />{a}{checked&&selected===a&&<strong>{correct?"✓ Correct":"✕ Not quite"}</strong>}</label>)}</div></fieldset><div className="family-sample-actions"><button type="button" disabled={!selected} onClick={()=>setChecked(true)}>Check answer</button><button type="button" onClick={()=>setHint(v=>!v)} aria-expanded={hint} aria-controls="family-hint">{hint?"Hide hint":"Show hint"}</button>{(selected||checked||hint)&&<button type="button" onClick={reset}>Try again</button>}</div>{hint&&<p id="family-hint">Imagine cutting both halves in two. Now there are four equal pieces. How many pieces make the original half?</p>}<p role="status" aria-live="polite" className="family-feedback">{checked?(correct?"✓ Correct. Two quarters equal one half.":"✕ Not quite. Use the hint and try another answer."):""}</p>{checked&&<p className="family-small">Want your child to try a full session? <a href={FamilySignupLink}>Start Free</a>.</p>}</div></div></section>
}
