import Image from "next/image";
import Link from "next/link";
import LearnFirstJourney from "@/components/LearnFirstJourney";
import "./adaptive-learning.css";

const evidence = [
  ["understood.png", "Understanding", "Can the learner explain the idea, not just choose a correct answer?"],
  ["support-used.png", "Support used", "Did they need a hint, a worked example or another attempt?"],
  ["what-lasted.png", "Retention", "Can they remember the skill later?"],
  ["what-transfers.png", "Transfer", "Can they use it in an unfamiliar question?"],
];
const roles = [
  ["Families", "Set a goal, see progress and find the next suggested activity.", "/families", "Explore Families →"],
  ["Home Schooling", "Use the same Family account to plan learning and collect evidence.", "/home-education", "Explore Home Schooling →"],
  ["Independent Tutors", "Assign practice and use the result to plan your next lesson.", "/tutors", "Explore Tutors →"],
  ["Tuition Centres", "Coordinate authorised teachers, learner assignments and follow-up in one workspace.", "/tuition-centres", "Explore Tuition Centres →"],
];

export default function AdaptiveLearningPage() {
  return <main className="adaptive-reference">
    <section className="ar-hero" aria-labelledby="ar-hero-title"><div className="ar-hero-wrap">
      <div className="ar-hero-copy"><p className="ar-badge">♧ &nbsp; Adaptive Learning</p><h1 id="ar-hero-title">Learning that understands more than right and wrong.</h1><p className="ar-hero-next">One clear next<br />step at a time.</p><p className="ar-lead">Start with a lesson explanation, see a worked example, then practise and see what your answer suggests you should work on next.</p><div className="ar-actions"><a className="ar-btn ar-teal" href="#roles">Start Adaptive Learning →</a><a className="ar-btn" href="#example">Try the learning journey</a></div></div>
      <div className="ar-learning-path" aria-label="Your learning path"><strong>Your Learning Path</strong><ol><li>Learn</li><li>Practise</li><li>Master</li><li>Apply</li></ol></div>
      <div className="ar-hero-facts"><span>Foundation to Year 10</span><span>Maths, English and Science</span><span>7–12 minute practice sessions</span></div>
    </div></section>
    <section className="ar-band ar-light" aria-labelledby="meaning-title"><div className="ar-wrap ar-explain"><div><p className="ar-overline">Adaptive Learning</p><h2 id="meaning-title">What adaptive learning means in AttoLearn</h2><p>Start with the explanation you need. Practice then helps show what the learner understands, how much support they used and what might need another look.</p><p><Link href="/why-attolearn">See our learning philosophy →</Link></p></div><Image src="/new-website/images/adaptive-learning/todays-best-step-generated.png" alt="Illustrative AttoLearn practice activity" width={520} height={280} className="ar-screen" /></div></section>
    <LearnFirstJourney />
    <section className="ar-band ar-evidence" aria-labelledby="look-title"><div className="ar-wrap"><p className="ar-overline">Practice produces evidence</p><h2 id="look-title">What AttoLearn looks for over time</h2><div className="ar-cards ar-evidence-cards">{evidence.map(([img,title,body]) => <article className="ar-card" key={title}><Image src={`/new-website/images/adaptive-learning/evidence-icons/${img}`} alt="" width={45} height={45} /><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
    <section className="ar-band ar-light" aria-label="How to read progress"><div className="ar-wrap"><h2>Mastery and evidence confidence are different</h2><div className="ar-cards ar-two"><article className="ar-card"><h3>Mastery</h3><p>What a learner currently appears to understand about a skill.</p></article><article className="ar-card"><h3>Evidence confidence</h3><p>How much reliable evidence supports that view. Not yet observed isn’t the same as not achieved.</p></article></div><p className="ar-actions"><Link href="/safety-and-trust">See Safety &amp; Trust</Link></p></div></section>
    <section className="ar-band ar-light" id="roles" aria-labelledby="role-title"><div className="ar-wrap"><p className="ar-overline">Choose your path</p><h2 id="role-title">Start with the view that fits you</h2><div className="ar-cards ar-roles">{roles.map(([title,body,href,action]) => <article className="ar-card" key={href}><h3>{title}</h3><p>{body}</p><Link href={href}>{action}</Link></article>)}</div><div className="ar-closing"><h3>Ready for a first practice?</h3><p>Choose your path above to see its free option. Learners sign in with their own account set up with a parent or guardian, rather than opening an account independently.</p><Link className="ar-btn" href="/pricing">See plans and pricing</Link></div></div></section>
  </main>;
}
