"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";

const steps = [
  ["objective", "Curriculum objective"],
  ["lesson", "Lesson & worked example"],
  ["practice", "Try a practice item"],
  ["assessment", "Use it in assessment"],
  ["copy", "Adapt a partner copy"],
] as const;

type StepId = (typeof steps)[number][0];

export default function CurriculumExample() {
  const [active, setActive] = useState<StepId>("objective");
  const [selected, setSelected] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | "">("");
  const [hint, setHint] = useState(false);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  function moveStep(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowDown" || event.key === "ArrowRight"
      ? (index + 1) % steps.length
      : event.key === "ArrowUp" || event.key === "ArrowLeft"
        ? (index + steps.length - 1) % steps.length
        : event.key === "Home" ? 0 : event.key === "End" ? steps.length - 1 : null;
    if (next !== null) {
      event.preventDefault();
      setActive(steps[next][0]);
      buttons.current[next]?.focus();
    }
  }

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selected) setResult(selected === "2/4" ? "correct" : "wrong");
  }

  function resetQuestion() {
    setSelected("");
    setResult("");
    setHint(false);
  }

  return (
    <div className="cgo-example">
      <nav aria-label="Curriculum example stages" className="cgo-example-steps">
        {steps.map(([id, label], index) => (
          <button key={id} type="button" ref={(element) => { buttons.current[index] = element; }} aria-pressed={active === id} aria-controls={`cgo-${id}`} onClick={() => setActive(id)} onKeyDown={(event) => moveStep(event, index)}>
            <span>{String(index + 1).padStart(2, "0")}</span> {label}
          </button>
        ))}
      </nav>
      <div>
        <article id="cgo-objective" className="cgo-box cgo-example-pane" hidden={active !== "objective"}>
          <span className="cgo-pill">Australian Curriculum v9.0 · Year 4 Maths</span>
          <h3>Recognise equivalent fractions</h3>
          <p>Use related denominators to represent the same part of a whole. For example, one third is the same amount as two sixths.</p>
          <div className="cgo-outcomes">
            <div><strong>Record the source</strong><p>Curriculum authority and version, year, subject, objective and the scope taught.</p></div>
            <div><strong>Record what matches</strong><p>A reviewed local mapping identifies exactly what can be reused and what still needs content.</p></div>
          </div>
          <p className="cgo-example-note">This example covers fraction equivalence only. The wider objective also connects fractions and decimals.</p>
        </article>
        <article id="cgo-lesson" className="cgo-box cgo-example-pane" hidden={active !== "lesson"}>
          <span className="cgo-pill">Lesson explanation · worked example</span>
          <h3>Why does ⅓ equal ⅙ + ⅙?</h3>
          <p>Split each third in two. The same shaded amount now covers two of six equal pieces.</p>
          <figure className="cgo-fractions" aria-label="Two equal-length bars: one of three parts and two of six parts shaded, covering the same amount.">
            <div aria-hidden="true"><b>⅓</b><span className="cgo-fraction-bar"><i /><i /><i /></span></div>
            <div aria-hidden="true"><b>2/6</b><span className="cgo-fraction-bar"><i /><i /><i /><i /><i /><i /></span></div>
          </figure>
          <p className="cgo-example-note"><strong>Worked answer:</strong> ⅓ = 2/6. Both the shaded count and the total count doubled. The shaded amount stayed the same.</p>
        </article>
        <article id="cgo-practice" className="cgo-box cgo-example-pane" hidden={active !== "practice"}>
          <span className="cgo-pill">Anonymous practice sample · no score saved</span>
          <h3>Try the question</h3>
          <p>Use a related denominator to name the same amount.</p>
          <form onSubmit={checkAnswer} onReset={resetQuestion} className="cgo-quiz">
            <fieldset><legend>Which fraction is equal to ½?</legend>
              {["1/4", "2/4", "2/3"].map((value) => (
                <label key={value} data-result={result && selected === value ? result : undefined}>
                  <input type="radio" name="fraction" value={value} checked={selected === value} onChange={() => { setSelected(value); setResult(""); }} />
                  <span>{value}</span>
                  {result && selected === value && <strong>{result === "correct" ? "✓ Correct" : "✕ Not quite"}</strong>}
                </label>
              ))}
            </fieldset>
            <div className="cgo-actions">
              <button className="cgo-btn" type="submit">Check answer</button>
              <button className="cgo-btn cgo-btn-secondary" type="button" aria-expanded={hint} aria-controls="cgo-hint" onClick={() => setHint((value) => !value)}>{hint ? "Hide hint" : "Show hint"}</button>
              <button className="cgo-btn cgo-btn-secondary" type="reset">Reset</button>
            </div>
            <p id="cgo-hint" className="cgo-example-note" hidden={!hint}>Split both halves into two equal pieces. How many of the four pieces were in the first half?</p>
            <p role="status" aria-live="polite" className="cgo-result">{result === "correct" ? "✓ Correct. Two fourths equal one half." : result === "wrong" ? "✕ Not quite. Try the hint, then give it another go." : ""}</p>
          </form>
        </article>
        <article id="cgo-assessment" className="cgo-box cgo-example-pane" hidden={active !== "assessment"}>
          <span className="cgo-pill">Assessment item · illustrative</span>
          <h3>Check understanding without the worked example</h3>
          <p><strong>Question:</strong> A strip is divided into eight equal pieces. Shade the same amount as one half and explain your choice.</p>
          <div className="cgo-outcomes">
            <div><strong>Learner version</strong><p>Show the eight-part strip and leave space for a written explanation.</p></div>
            <div><strong>Marking guide</strong><p>One mark for four shaded pieces. One mark for explaining why 4/8 and 1/2 cover the same amount.</p></div>
          </div>
          <p className="cgo-example-note">Use the exact approved question and marking version. An exam mark stays separate from adaptive mastery. Printed papers are a separate AttoLearn option, not part of the first partner integration.</p>
        </article>
        <article id="cgo-copy" className="cgo-box cgo-example-pane" hidden={active !== "copy"}>
          <span className="cgo-pill">Planned partner workflow · no live editing</span>
          <h3>Adapt the wording. Keep the source.</h3>
          <p>An organisation can create its own reviewed copy, for example by changing “fraction strip” to a paper strip activity it already uses. The teaching objective and approved original remain traceable.</p>
          <div className="cgo-outcomes">
            <div><strong>Original item</strong><p>Source version and marking guide stay intact. Existing assignments keep their original version.</p></div>
            <div><strong>Organisation’s copy</strong><p>Authorised staff preview and approve changes for their organisation only. Check curriculum alignment and scoring before using an edited item for mastery.</p></div>
          </div>
          <p className="cgo-example-note">This is a planned partner workflow, not access to the private CGO or Content Admin systems.</p>
        </article>
      </div>
    </div>
  );
}
