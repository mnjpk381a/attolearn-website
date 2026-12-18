import Link from "next/link";
import CurriculumExample from "./CurriculumExample";
import "./styles.css";

export const metadata = {
  title: "Curriculum Content & CGO | AttoLearn",
  description: "Explore reviewed curriculum content and a planned AttoLearn practice integration for education organisations and platforms.",
};

const process = [
  ["01", "Map the curriculum", "Record the official objective and curriculum version. Mark a match as equivalent, partial, no match or needing review."],
  ["02", "Fill only the gaps", "Reuse eligible content where the mapping is verified. For partial matches, draft only the missing material. Hold uncertain mappings for review."],
  ["03", "Check what learners see", "Review the explanation, answer, hints, worked solution and any diagrams. Preview on desktop and phone; send wording, image or rendering problems to the right team."],
  ["04", "Keep an approved version", "Separate drafts from approved material. Track the original and what changed before releasing a replacement or a partner copy."],
];

const integration = [
  ["01", "First: goals, practice and progress", "A teacher assigns a goal in AttoCampus. Learners use their school identity to open adaptive or fixed practice without another login. The teacher sees completion, skill evidence and a useful next step."],
  ["02", "Then: an approved school library", "Authorised staff copy a reviewed question, make changes, preview on desktop and phone, and approve it for their school. The original and existing assignments stay unchanged."],
  ["03", "Later: existing Online Exams", "Bring approved AttoLearn or school questions into AttoCampus’s existing exams flow. Keep official scores and attempts separate from practice mastery."],
];

export default function CurriculumContentPage() {
  return (
    <div id="cgo-page" className="cgo-page">
      <section className="cgo-hero">
        <div className="cgo-wrap cgo-hero-grid">
          <div>
            <p className="cgo-eyebrow">For education organisations and platforms</p>
            <h1><span className="cgo-hero-heading-first">Curriculum-aligned content</span> <span>for your learning platform</span></h1>
            <p className="cgo-lead">Explore reviewed curriculum content for your own platform, or plan an integration with AttoLearn&apos;s adaptive practice. Both start with the curriculum you teach.</p>
            <div className="cgo-actions"><a className="cgo-btn" href="#enquiry">Discuss an integration <span aria-hidden="true">→</span></a><a className="cgo-btn cgo-btn-secondary" href="#example">Explore a curriculum example</a></div>
            <p className="cgo-tiny">CGO is Attobility&apos;s Content Generator Orchestrator. Partner access is scoped by agreement.</p>
            <p className="cgo-tiny"><Link href="/partners">← Back to Partners</Link></p>
          </div>
          <figure className="cgo-hero-art" aria-label="Illustration: a curriculum objective becomes reviewed materials and then part of a partner learning experience">
            <div className="cgo-schematic">
              <div className="cgo-stackhead"><span>From curriculum to classroom</span><span className="cgo-pill">Illustrative example</span></div>
              {[
                ["01", "Start with the right objective", "Year 4 Maths · Australian Curriculum v9.0 · Equivalent fractions"],
                ["02", "Build and review the material", "Lesson explanation, diagram, worked example, questions and marking."],
                ["03", "Deliver in your learning programme", "Use approved material, adapt your own copy, or launch AttoLearn practice."],
              ].map(([number, title, detail]) => <div className="cgo-record" key={number}><span className="cgo-stamp">{number}</span><div><strong>{title}</strong><small>{detail}</small></div></div>)}
            </div>
          </figure>
        </div>
      </section>

      <section id="options" className="cgo-section">
        <div className="cgo-wrap">
          <div className="cgo-heading"><p className="cgo-eyebrow">Two ways to work together</p><h2>Keep your platform. Choose what to add.</h2></div>
          <div className="cgo-cards">
            <article className="cgo-box"><p className="cgo-eyebrow">01 · Content</p><h3>Use the material in your platform</h3><p>The first catalogue integration is for approved questions. Where permitted, your team can adapt its own copy without changing the original.</p><ul><li>Browse approved questions by curriculum version, year, subject and skill.</li><li>Copy an exact version, then edit, preview and approve it for your own organisation.</li><li>Lessons, diagrams and videos are part of the wider AttoLearn content experience. Agree separately which materials a partner may receive.</li></ul></article>
            <article className="cgo-box"><p className="cgo-eyebrow">02 · Adaptive practice</p><h3>Embed the AttoLearn learning experience</h3><p>Keep the learner journey in your platform and bring in AttoLearn where it adds value. Agree the workflow and data shared before implementation.</p><ul><li>Set a goal and assign adaptive practice or a fixed set from your platform.</li><li>Plan access through a learner&apos;s existing school identity, without a second login.</li><li>Return completion, skill evidence and a suggested next step to authorised teachers. AttoLearn remains the source of mastery.</li></ul></article>
          </div>
        </div>
      </section>

      <section id="example" className="cgo-section cgo-soft">
        <div className="cgo-wrap">
          <div className="cgo-heading"><p className="cgo-eyebrow">Follow one objective</p><h2>See how the material fits together</h2><p className="cgo-lead">This sample covers fraction equivalence, one part of Australian Curriculum v9.0 objective <a href="https://www.mathematicshub.edu.au/planning-tool/4/number/fractions-and-decimals/" target="_blank" rel="noopener noreferrer">AC9M4N03</a>. It does not represent full objective or market coverage.</p></div>
          <CurriculumExample />
        </div>
      </section>

      <section id="workflow" className="cgo-section">
        <div className="cgo-wrap">
          <div className="cgo-heading"><p className="cgo-eyebrow">Behind the scenes</p><h2>From a curriculum map to reviewed material</h2><p className="cgo-lead">Content Admin gives the team a place to organise, check and preview material before it reaches learners.</p></div>
          <div className="cgo-process">{process.map(([number, title, text]) => <article className="cgo-box" key={number}><span className="cgo-stamp">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          <div className="cgo-boundary"><strong>AI helps prepare content before practice.</strong> It doesn&apos;t run during practice sessions. The Practice Engine uses approved content and defined rules to recommend what to work on next.</div>
          <div className="cgo-boundary"><strong>Australian coverage is labelled.</strong> Where a local curriculum mapping hasn&apos;t been verified, Australian Curriculum content is identified as Australian rather than claimed as local.</div>
        </div>
      </section>

      <section id="integration" className="cgo-section cgo-soft">
        <div className="cgo-wrap">
          <div className="cgo-heading"><p className="cgo-eyebrow">The first planned integration</p><h2>AttoCampus and AttoLearn</h2><p className="cgo-lead">This work is planned after AttoLearn&apos;s launch. The first milestone is a complete practice journey, not a public self-serve API.</p></div>
          <div className="cgo-process cgo-integration-plan">{integration.map(([number, title, text]) => <article className="cgo-box" key={number}><span className="cgo-stamp">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          <div className="cgo-boundary"><strong>Designed to be reused by partners.</strong> AttoCampus and AttoLearn keep separate databases. A planned, versioned AttoLearn API would limit access by school, class and role; it would not expose CGO or Content Admin. The plan includes a sandbox with synthetic learners and checks that retries do not create duplicate assignments.</div>
        </div>
      </section>

      <section id="enquiry" className="cgo-section cgo-cta">
        <div className="cgo-wrap cgo-cta-grid">
          <div><p className="cgo-eyebrow">For organisations</p><h2>Show us what your learners need</h2><p className="cgo-lead">Tell us about the curriculum you teach and what you&apos;d like to add to your platform.</p><div className="cgo-actions"><Link className="cgo-btn" href="/contact">Discuss an integration <span aria-hidden="true">↗</span></Link></div><p className="cgo-tiny">Opens Contact &amp; Locations. There is no dedicated partner enquiry form linked yet. Do not include learner records or account credentials.</p></div>
          <div><h3>What helps us assess fit</h3><ul><li>Your organisation and learning platform.</li><li>Country, curriculum, age or year levels and subjects.</li><li>Whether you need content, embedded practice, or both.</li><li>What you want to make possible for learners and staff.</li></ul></div>
        </div>
      </section>
    </div>
  );
}
