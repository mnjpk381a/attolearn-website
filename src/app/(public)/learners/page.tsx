import Image from "next/image";
import Link from "next/link";
import LearnerPracticePreview from "@/components/LearnerPracticePreview";
import CurriculumExplorer from "@/components/CurriculumExplorer";
import "./learners.css";

const subjectTiles = [
  { id: "maths", mark: "½", name: "Maths", detail: "Fractions" },
  { id: "english", mark: "Aa", name: "English", detail: "Reading clues" },
  { id: "science", mark: "⚗", name: "Science", detail: "Rocks and rivers" },
] as const;

export default function LearnersPage() {
  return <main className="learners-page">
    <section className="lp-hero" aria-labelledby="lp-title"><div className="lp-wrap lp-hero-grid"><div><p className="lp-tag">For Learners</p><h1 id="lp-title">Pick a subject.<br /><em>Try a question.</em></h1><p className="lp-intro">Choose Maths, English or Science. Try a question, get a hint if you need one, or open the lesson to see how it works.</p><div className="lp-tiles" aria-label="Choose a subject to try">{subjectTiles.map(t => <a href="#sample" key={t.id} data-learner-subject={t.id} className={`lp-tile lp-${t.id}`}><span className="lp-mark" aria-hidden="true">{t.mark}</span><span><strong>{t.name}</strong><small>{t.detail}</small></span><span aria-hidden="true">→</span></a>)}</div><p className="lp-front-note"><strong>No login needed for these samples.</strong> <a href="#curriculum">Find your school year</a> · <a href="https://al.attolearn.com/">Log in</a></p></div><figure className="lp-art"><Image src="/new-website/images/homepage/home-hero-right.png" alt="AttoLearn’s owl beside an illustrated learning dashboard" width={700} height={500} priority /><figcaption>✦ Learn one new thing today</figcaption></figure></div></section>
    <LearnerPracticePreview />
    <section className="lp-wrap lp-pathways" aria-labelledby="lp-ways"><p className="lp-kicker">Your choice</p><h2 id="lp-ways">What would you like to do next?</h2><div className="lp-path-grid"><article className="lp-card lp-goal"><span className="lp-path-icon" aria-hidden="true">🎯</span><h3>Keep going on a goal</h3><p>Open a goal in your account, see the skills it covers, and practise one of them. Come back to see what you’ve worked on and what to try next.</p><div className="lp-example"><strong>Example goal: Get more confident with fractions</strong><ul><li>Recognise equivalent fractions</li><li>Compare fractions with different denominators</li></ul></div><a className="lp-button" href="https://al.attolearn.com/">Log in to see your goals</a></article><article className="lp-card lp-free"><span className="lp-path-icon" aria-hidden="true">🧭</span><h3>Choose what to practise</h3><p>No goal needed. Pick a subject and a topic you want to try, or revisit something you found tricky.</p><div className="lp-example"><strong>Not sure where to start?</strong><p>Try a short lesson and question in Maths, English or Science, with no account needed for these samples.</p></div><div className="lp-actions"><a href="#sample">Try a lesson sample</a><Link href="/adaptive-learning#learn-first">See the full fractions lesson</Link><a href="#curriculum">Explore the curriculum</a></div></article><article className="lp-card lp-revise" id="revision"><span className="lp-path-icon" aria-hidden="true">↻</span><h3>Review or get ready for a test</h3><p>Revisit an earlier-year foundation or get ready for an exam.</p><div className="lp-example"><strong>Example: Fractions feeling tricky?</strong><p>Go back to recognising halves, thirds and quarters, then return to comparing fractions.</p></div><ul><li><a href="#curriculum">Explore earlier-year foundations</a></li><li><strong>Online Exams:</strong> try exam-style questions where available.</li><li><strong>Printed papers:</strong> <Link href="/paper-generator">Explore papers to practise offline</Link>.</li></ul></article></div></section>
    <section className="lp-wrap lp-quick" aria-label="How it works"><article><span aria-hidden="true">📘</span><div><h2>1. Learn the idea</h2><p>Read an explanation and follow a worked example. Watch an approved lesson video where available.</p></div></article><article><span aria-hidden="true">✏️</span><div><h2>2. Give it a go</h2><p>Try a question. A hint can help without giving you the answer.</p></div></article><article><span aria-hidden="true">🌱</span><div><h2>3. See your next step</h2><p>When you’re logged in, see what you’ve practised and get a suggestion for what to try next. You can still choose another topic.</p></div></article></section>
    <section id="curriculum" className="lp-curriculum" aria-labelledby="lp-curriculum-heading"><div className="lp-wrap"><p className="lp-kicker">Find what to practise</p><h2 id="lp-curriculum-heading">Explore the curriculum</h2><p>Choose your country, curriculum, subject and school year. Public coverage and free guest practice are shown only when verified.</p></div><CurriculumExplorer audience="Grey years don’t have free guest practice for this selection." learnerView /></section>
    <section className="lp-progress" aria-labelledby="lp-progress-heading"><div className="lp-wrap lp-progress-grid"><div><p className="lp-kicker">See how you’re going</p><h2 id="lp-progress-heading">Your mastery and progress</h2><p>Log in to see which skills you’re getting better at, what still needs practice, and how your learning changes over time.</p><a className="lp-button" href="https://al.attolearn.com/">Log in to see your progress</a></div><article className="lp-card"><p className="lp-kicker">Example progress view</p><h3>Fractions</h3><dl><div><dt>Mastery</dt><dd>Equivalent fractions are becoming more familiar.</dd></div><div><dt>Progress</dt><dd>You’ve moved from naming fractions to comparing them.</dd></div><div><dt>Suggested next step</dt><dd>Try comparing fractions with different denominators again.</dd></div></dl><p>Illustration only. This preview doesn’t show or save learner data.</p></article></div></section>
    <section className="lp-wrap lp-more" aria-labelledby="lp-more-title">
      <div className="lp-more-box">
        <div>
          <h2 id="lp-more-title">Want to keep practising?</h2>
          <p>Try selected Australian Curriculum questions as a guest.</p>
        </div>
        <a className="lp-button" href="https://al.attolearn.com/try">Try more questions</a>
      </div>
    </section>
    <div className="lp-parent">
      <div className="lp-end-wrap">
        <p>Already have a learner account? <a href="https://al.attolearn.com/">Log in</a>.</p>
        <p>For parents and guardians: <Link href="/families">See Families</Link> · <Link href="/contact">Get help</Link></p>
      </div>
    </div>
  </main>;
}

