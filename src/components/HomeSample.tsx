"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const answers = ["1/4", "2/4", "3/4"] as const;

export default function HomeSample() {
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const firstChoice = useRef<HTMLInputElement>(null);
  const result = checked && selected ? selected === "2/4" : null;

  function choose(value: string) {
    setSelected(value);
    setChecked(false);
  }

  function reset() {
    setSelected(null);
    setChecked(false);
    setHint(false);
    requestAnimationFrame(() => firstChoice.current?.focus());
  }

  return <section id="sample" tabIndex={-1} className="scroll-mt-24 py-14 lg:py-16" aria-labelledby="home-sample-title"><div className="site-container"><div className="grid gap-7 rounded-2xl border border-[#d9ece9] bg-[#e8f7f2] p-5 md:grid-cols-[.85fr_1fr] md:p-9"><div><p className="text-xs font-bold uppercase tracking-widest text-[#08797d]">An interactive example</p><h2 id="home-sample-title" className="mt-2 text-2xl font-bold text-[#075f68]">Try one question</h2><p className="mt-3 text-base text-[#344558]">See how a hint and clear feedback help you make another attempt. No signup or printing.</p><p className="mt-3 text-sm text-[#344558]">Illustrative fractions question. Your answer stays on this page.</p></div><div className="rounded-xl border border-[#c7e0c4] bg-white p-5"><fieldset><legend className="font-bold text-[#10243d]">Which fraction is equal to one half?</legend><p className="mt-1 text-sm text-[#344558]">Choose an answer, then select <strong>Check answer</strong>.</p><div className="mt-4 grid grid-cols-3 gap-2">{answers.map(answer => { const marked = checked && selected === answer; return <label key={answer} className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border px-2 text-sm font-semibold ${marked ? result ? "border-green-700 bg-green-50 text-green-800" : "border-red-700 bg-red-50 text-red-800" : selected === answer ? "border-[#087e82] bg-[#eaf7f4]" : "border-slate-300"}`}><input ref={answer === answers[0] ? firstChoice : undefined} type="radio" name="home-fraction" value={answer} checked={selected === answer} onChange={() => choose(answer)} aria-describedby="home-sample-feedback" />{answer}{marked && <span>{result ? "✓ Correct" : "✕ Not quite"}</span>}</label>; })}</div></fieldset><div className="mt-4 flex flex-wrap items-center gap-4"><button type="button" onClick={() => setChecked(true)} disabled={!selected} className="min-h-11 rounded-lg bg-[#077784] px-5 text-sm font-bold text-white disabled:opacity-50">Check answer</button><button type="button" onClick={() => setHint(value => !value)} aria-expanded={hint} aria-controls="home-sample-hint" className="font-semibold text-[#075f68] underline">{hint ? "Hide hint" : "Show hint"}</button>{checked && <button type="button" onClick={reset} className="font-semibold text-[#075f68] underline">Try again</button>}</div>{hint && <p id="home-sample-hint" className="mt-3 text-sm text-[#344558]">Imagine cutting both halves in two. Now there are four equal pieces. How many pieces make the original half?</p>}<p id="home-sample-feedback" role="status" aria-live="polite" className="mt-3 min-h-6 text-sm font-semibold">{checked && selected ? result ? "✓ Correct. Two quarters equal one half." : "✕ Not quite. Use the hint and try another answer." : ""}</p>{checked && <p className="mt-2 text-sm">Ready for more? <Link href="/join" className="font-semibold text-[#075f68] underline">Choose how you’ll use AttoLearn</Link>.</p>}</div></div></div></section>;
}
