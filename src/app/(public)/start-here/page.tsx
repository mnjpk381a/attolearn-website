import Image from "next/image";
import Link from "next/link";
import StartHereSamples from "@/components/StartHereSamples";
import "./start-here.css";

const steps = [
  ["Choose your account", "Parents and guardians use a Family account, including for home education. Tutors and tuition centres have their own workspaces."],
  ["Set up a learner", "Parents or guardians add a learner. Tutors and centres request a parent-approved connection before accessing learner information."],
  ["Start a first practice", "Pick a skill, answer a few questions, and use hints if needed. Look at the feedback to decide what to practise next."],
];

export default function StartHerePage() {
  return <main className="start-guide">
    <section className="sg-hero" aria-labelledby="sg-title"><div className="sg-wrap sg-hero-grid"><div><p className="sg-eyebrow">Start Here</p><h1 id="sg-title"><span>From first sign-in</span>{" "}<span>to first practice</span></h1><p className="sg-intro">Pick your account, set up a learner, then try a short activity. See what they understood and what to practise next.</p><div className="sg-actions"><a className="sg-button sg-primary" href="#try-a-question">Try a sample question</a><Link className="sg-button sg-secondary" href="/join">Choose how to join</Link></div></div><figure className="sg-art"><Image src="/new-website/images/homepage/home-hero-right.png" alt="AttoLearn's illustrated learning dashboard and owl mascot" width={650} height={500} priority /><figcaption>Illustration from the AttoLearn homepage</figcaption></figure></div></section>
    <section className="sg-wrap sg-flow" aria-labelledby="sg-flow-heading"><h2 id="sg-flow-heading">Set up once, then start practising</h2><p>Choose the path that matches how you’ll use AttoLearn. If you already have an account, <a href="https://al.attolearn.com/">log in here</a>.</p><div className="sg-flow-grid">{steps.map(([title,body],i) => <article className="sg-flow-card" key={title}><span className="sg-serial" aria-hidden="true">{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div><p className="sg-rule"><strong>Already received a private invitation?</strong> Open the original link so its offer or referral stays attached.</p></section>
    <StartHereSamples />
  </main>;
}
