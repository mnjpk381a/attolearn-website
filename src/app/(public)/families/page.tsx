import Image from "next/image";
import Link from "next/link";
import CurriculumExplorer from "@/components/CurriculumExplorer";
import FamilySample from "./FamilySample";
import FamilyBilling from "./FamilyBilling";
import { FamilySignupLink } from "@/constants/plans";
import "./families.css";

const how = [
  ["Create your parent account", "Start free and add your child's learner profile."],
  ["Try a short practice session", "Pick a topic and let your child work through a few questions."],
  ["See what to practise next", "Use the parent view to see what your child understands and where they need more practice."],
];
const features = [
  ["◎", "Set goals from the school term overview", "Upload the term overview. AttoLearn suggests curriculum-aligned goals that you can review, adjust and activate. You can also set a goal yourself."],
  ["↗", "Practise at the right level", "Your child works through short activities that adapt to how they answer."],
  ["✓", "See progress by skill", "See what they've understood, where they need more practice and which activity is suggested next."],
];
const assessments = [
  ["☷", "Print a practice sheet", "Print a short sheet from your child's current goal, a revision topic, previous mistakes or tutor-assigned work. Let them work through it with pen and paper."],
  ["▣", "Set an online exam", "Choose the topics, preview and assign the exam, then review your child's result after they submit it."],
  ["▤", "Generate a printable exam paper", "Preview and download a paper your child can complete without a device. Keep the separate adult answer key for checking their work."],
];

export default function FamiliesPage() {
  return <main className="family-new">
    <section className="family-hero"><Image className="family-hero-bg" src="/images/families/families-hero-background-v6.png" alt="" fill priority sizes="100vw" /><div className="family-wrap family-hero-grid">
      <div><p className="family-kicker">For families</p><h1><span className="family-hero-title-line">Understand your</span><span className="family-hero-title-line">child&apos;s learning.</span><span className="family-hero-title-line">Stay in control.</span></h1>
        <p className="family-lead">Short, focused practice and clear evidence of what your child understands, not just a score.</p>
        <span className="family-gold-line" aria-hidden="true" /><div className="family-actions"><a className="family-button primary" href={FamilySignupLink}>Start Free</a><a className="family-button light" href="#sample">Try a sample question</a><a className="family-button light" href="#paid-family">View Paid Family Plans</a></div>
        <p className="family-tutor-row"><Link className="family-tutor-link" href="/find-a-tutor">Find a Tutor →</Link> <span className="family-small">Browse independent tutors and tuition centres.</span></p><p className="family-small">Free Starter: one child, no card required.</p>
      </div><figure className="family-hero-image"><Image src="/images/families/families-hero-dashboard-borderless-v13.png" alt="AttoLearn’s illustrative family dashboard showing a child selector, focused activity and progress" width={1585} height={886} priority /></figure>
    </div></section>
    <section className="family-how family-section" id="how"><div className="family-wrap"><div className="family-center"><p className="family-kicker">From signup to first practice</p><h2>How it works at home</h2><p className="family-intro">From a first short session to knowing what to practise next.</p></div>
      <div className="family-three">{how.map(([title,body],i)=><article className="family-card" key={title}><span className="family-number">{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </div></section>
    <FamilySample />
    <section className="family-feature-band" id="family-progress"><div className="family-wrap family-section"><p className="family-kicker">The parent view</p><h2>See what your child understands, and what to practise next</h2><p className="family-intro">From setting a goal to choosing the next activity, you can follow your child&apos;s learning without having to interpret a score on its own.</p>
      <div className="family-feature-cards">{features.map(([icon,title,body])=><article key={title}><span className="family-feature-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      <figure className="family-demo"><div className="family-dashboard"><div className="family-dash-header"><div><p className="family-kicker">Parent dashboard</p><h3>Mia&apos;s Maths progress</h3></div><span>Year 4 · ACARA</span></div><p className="family-goal"><strong>Term overview uploaded:</strong> Year 4 Maths · Fractions<br /><strong>Parent-reviewed goal:</strong> Compare and order fractions</p><ul className="family-skill-list"><li><span className="family-marker">1</span><div><strong>Recognise equivalent fractions</strong><p>Mia recognised that 1/2 and 2/4 name the same amount.</p></div><span className="family-state understood">✓ Understood</span></li><li><span className="family-marker">2</span><div><strong>Compare fractions with different denominators</strong><p>Mia wasn&apos;t yet consistent when the pieces were different sizes.</p></div><span className="family-state working">In progress</span></li></ul><div className="family-next"><span className="family-marker">3</span><div><p className="family-kicker">Suggested next activity</p><strong>Compare 1/2 and 3/4 on a number line</strong><p>Seeing both on the same line helps Mia compare their size.</p></div></div></div><figcaption className="family-annotations"><p className="family-kicker">What the parent can see</p><h3>Three things a score can&apos;t tell you</h3><ol><li><span>1</span><div><strong>What&apos;s understood.</strong> Mia recognises equivalent fractions.</div></li><li><span>2</span><div><strong>What needs work.</strong> Comparing fractions with different denominators is still tricky.</div></li><li><span>3</span><div><strong>What to try next.</strong> Put both fractions on a number line and compare them.</div></li></ol><p className="family-small">Fictional learner and illustrative data. Not an actual learner record or a screenshot of the app.</p></figcaption></figure>
      <div className="family-inline-actions"><a className="family-button primary" href={FamilySignupLink}>Start Free</a><Link href="/home-education">Explore Home Schooling →</Link></div>
    </div></section>
    <div className="family-wrap"><aside className="family-lesson"><p className="family-kicker">Lesson support</p><h3>Help your child learn the method before they practise</h3><p>Learners can open illustrated lesson explanations, follow solved examples step by step and watch an approved lesson video where available. Revisit the lesson with your child when a skill needs another look.</p><Link href="/adaptive-learning#learn-first">See how the lesson reader works →</Link></aside></div>
    <section className="family-assessment family-section" id="practice-and-exams"><div className="family-wrap"><p className="family-kicker">Practice and assessment</p><h2>Practise on screen or on paper</h2><p className="family-intro">A short revision sheet and a full exam do different jobs. Pick the format that fits what your child needs to work on.</p>
      <div className="family-three">{assessments.map(([icon,title,body])=><article className="family-card" key={title}><span className="family-assessment-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      <p className="family-example"><strong>Example:</strong> After reviewing Mia&apos;s term goal, print a fractions revision sheet for today. When she is ready, choose an online exam or prepare a printable paper. This example does not create an exam or upload a document here.</p>
      <p className="family-small">Plan and market availability may vary. Printing alone does not create a practice result or change mastery.</p>
    </div></section>
    <div id="curriculum" className="family-curriculum"><div className="family-wrap"><p className="family-kicker">Explore the curriculum</p><h2>Explore what your child can practise</h2><p className="family-intro">Choose a year and subject to browse approved topics for practice at home or revision.</p></div><CurriculumExplorer audience="For families: browse school years and subjects. Guest practice offers selected Australian Curriculum v9 topics without an account; availability is checked separately from signed-in access." /></div>
    <section className="family-wrap family-section" id="plans"><p className="family-kicker">Start free, decide later</p><h2>What&apos;s included?</h2><div className="family-plan-grid"><article className="family-plan"><h3>Free Starter</h3><p>Get to know AttoLearn with one child.</p><ul><li>Practise as much as you like within selected eligible topics. Australian Curriculum practice is available where offered.</li><li>No payment card required.</li></ul><a className="family-button primary" href={FamilySignupLink}>Start Free</a></article>
      <article className="family-plan paid" id="paid-family" tabIndex={-1}><p className="family-kicker">Paid plan · Australia</p><h3>AttoLearn Family</h3><p>Start with paid access now, or upgrade your existing account later.</p><ul><li>Up to three children included, each with their own progress.</li><li>Access to every subject available for the selected curriculum.</li><li>Adaptive practice and Today&apos;s Best Step recommendations.</li><li>Parent dashboard and progress reports.</li><li>One tutor you invite included, where verified.</li></ul><FamilyBilling /></article></div>
      <p className="family-small">Outside Australia, check which curriculum is shown. Australian Curriculum content is not a claim of local syllabus alignment.</p>
    </section>
    <section className="family-wrap family-section family-faq" aria-labelledby="family-faq-title"><p className="family-kicker">Before you start</p><h2 id="family-faq-title">A few common questions</h2><div><details><summary>Can we use this for home education?</summary><p>Yes. Use the same parent signup whether your child learns at school or at home.</p></details><details><summary>Who creates the learner profile?</summary><p>A parent or guardian creates the account and adds the learner. Children do not sign themselves up from this page.</p></details><details><summary>Do I need to choose a paid plan to get started?</summary><p>No. Start with Free Starter. If you want to upgrade later, check <a href="#paid-family">the paid Family plan</a>.</p></details></div></section>
    <div className="family-wrap family-close-wrap"><section className="family-close"><div><h2>Ready for a first practice?</h2><p>Create a free parent account. No card required.</p></div><a className="family-button primary" href={FamilySignupLink}>Start Free</a></section></div>
  </main>;
}
