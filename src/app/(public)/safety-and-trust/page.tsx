import Image from "next/image";
import Link from "next/link";
import "./safety-and-trust.css";

const steps = [
  ["A tutor or centre asks", "A tutor or centre may request a connection. A request alone gives them no access to your child."],
  ["You approve", "Only after parent or guardian approval can they see learning information allowed by their role."],
  ["You can remove access", "A parent or guardian can remove the connection. The learner keeps their profile."],
];
const roles = [
  ["Parent or guardian", "Set up the learner profile, set goals and approve or remove access."],
  ["Learner", "Practise, receive feedback and see what to work on next. Learners cannot grant access or contact other learners."],
  ["Tutor or centre staff", "Assign practice and review relevant results for learners they are authorised to support. They cannot grant themselves access."],
];
const experience = [
  ["No public profiles or messages", "Learners cannot search for, message or invite one another."],
  ["No rankings against other children", "Progress focuses on understanding and a useful next step."],
  ["No penalty for taking a break", "Practice should not punish a day off or keep children on screen for its own sake."],
  ["No diagnostic labels", "Practice feedback offers learning support; it is not a diagnosis."],
];

export default function SafetyAndTrustPage() {
  return <main id="main" className="safety-page">
    <section className="safety-hero" aria-labelledby="safety-title"><div className="safety-wrap safety-hero-grid">
      <div><p className="safety-eyebrow">Safety &amp; Trust</p><h1 id="safety-title">A place to learn.<br /><span>Parents stay in control.</span></h1>
        <p>Know who can see your child&apos;s learning, how we check what they practise, and where to go if something concerns you.</p>
        <div className="safety-actions"><a className="safety-button primary" href="#report">Report a safety concern ↗</a><a className="safety-button outline" href="#parent-controls">See parent controls ↓</a></div>
      </div>
      <Image className="safety-hero-image" src="/images/safety-and-trust/generated/safety-hero-v2.png" alt="Illustrated stack of safety and privacy controls with a shield and labelled cards" width={760} height={620} priority />
    </div></section>
    <nav className="safety-index safety-wrap" aria-label="On this page"><strong>On this page</strong><a href="#parent-controls">Parent controls</a><a href="#learning">Learning safeguards</a><a href="#child-experience">Learner experience</a><a href="#report">Get help</a><a href="#policies">Policies</a></nav>
    <section className="safety-wrap safety-section" id="parent-controls" tabIndex={-1} aria-labelledby="parent-heading">
      <p className="safety-label"><strong>01 · Access and permissions</strong></p><h2 id="parent-heading">You decide who has access</h2>
      <p className="safety-intro">A child does not create their own account. A parent or guardian sets up the learner profile. The learner then uses a separate sign-in.</p>
      <div className="safety-steps">{steps.map(([title, body], i) => <article key={title}><span className="safety-number">{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      <h3 className="safety-subheading">What each person can do</h3><div className="safety-roles">{roles.map(([title, body]) => <article key={title}><h4>{title}</h4><p>{body}</p></article>)}</div>
      <p className="safety-note">Account or access decisions requiring judgement are reviewed by a person.</p>
    </section>
    <section className="safety-learning" id="learning" tabIndex={-1} aria-labelledby="learning-heading"><div className="safety-wrap safety-section">
      <p className="safety-label"><strong>02 · Content and recommendations</strong></p><h2 id="learning-heading">What shapes the next question?</h2>
      <p className="safety-intro">The team uses checks to improve learning materials. A separate set of learning rules uses your child&apos;s goals and practice to suggest what to work on next.</p>
      <div className="safety-panels"><article><span className="safety-panel-label">Before practice</span><h3>How we check learning material</h3>
        <ol><li><strong>Check the draft.</strong> We check that a question matches the curriculum, is accurate and has the right answer.</li><li><strong>Fix and recheck.</strong> If a question fails a check, we revise it and check it again before it can be used.</li><li><strong>Ask a reviewer.</strong> A person takes a closer look when the checks are uncertain or the material is higher risk.</li></ol>
        <p>AI can help our team prepare questions, explanations and curriculum mappings. Drafting is separate from approval.</p><p>If something seems incorrect or unsuitable, <a href="#report">flag it for review</a>.</p>
      </article><article className="safety-panel-teal"><span className="safety-panel-label">During practice</span><h3>No AI runs during practice</h3>
        <p>The Practice Engine uses approved questions and follows rules based on the learner&apos;s goals and practice results. It suggests what to try next without generating new questions, locking topics or changing permissions.</p>
      </article></div>
    </div></section>
    <section className="safety-wrap safety-section" id="child-experience" tabIndex={-1} aria-labelledby="experience-heading"><p className="safety-label"><strong>03 · What a learner sees</strong></p><h2 id="experience-heading">Support without pressure</h2>
      <p className="safety-intro">A learner sees a question, useful feedback and a manageable next step. A wrong answer is a chance to use a hint or try another way.</p>
      <div className="safety-experience">{experience.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    <section className="safety-report" id="report" tabIndex={-1} aria-labelledby="report-heading"><div className="safety-wrap safety-report-grid"><div><p className="safety-label"><strong>04 · Getting help</strong></p><h2 id="report-heading">Something doesn&apos;t feel right?</h2>
      <p>Tell us if a question seems unsuitable or someone appears to have access they should not. Describe what happened and the page or activity you saw.</p>
      <p>Please leave out a child&apos;s identifying details, passwords, sign-in codes and payment information.</p></div>
      <aside className="safety-report-box" aria-label="Reporting options"><a className="safety-button primary" href="mailto:support@attolearn.com?subject=Safety%20concern">Report a safety concern ↗</a><p>Email <a href="mailto:support@attolearn.com">support@attolearn.com</a></p><Link href="/contact">Contact &amp; Locations →</Link></aside>
    </div></section>
    <section className="safety-wrap safety-section" id="policies" tabIndex={-1} aria-labelledby="policies-heading"><p className="safety-label"><strong>05 · Formal documents</strong></p><h2 id="policies-heading">Read the policies</h2><p className="safety-intro">This page gives a plain-English overview. Formal details are in the policy documents.</p>
      <div className="safety-policy-grid"><Link href="/privacypolicy"><strong>Privacy Policy ↗</strong><span>Information about data and privacy.</span></Link><Link href="/termsofservice"><strong>Terms of Use ↗</strong><span>Terms for using AttoLearn.</span></Link></div>
    </section>
  </main>;
}
