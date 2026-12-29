import Image from "next/image";
import Link from "next/link";
import StartHereSamples from "@/components/StartHereSamples";
import "./start-here.css";

const steps = [
  { title: "Choose your account", body: "Parents and guardians use a Family account, including for home education. Tutors and tuition centres have their own workspaces.", icon: "icon-account.png" },
  { title: "Set up a learner", body: "Parents or guardians add a learner. Tutors and centres request a parent-approved connection before accessing learner information.", icon: "icon-learner.png" },
  { title: "Start a first practice", body: "Pick a skill, answer a few questions, and use hints if needed. Look at the feedback to decide what to practise next.", icon: "icon-practice.png" },
];

export default function StartHerePage() {
  return (
    <main className="start-guide ui-mockup">
      <section className="sg-hero" aria-labelledby="sg-title">
        <div className="sg-wrap sg-hero-grid">
          <div className="sg-hero-copy">
            <p className="sg-eyebrow">Start Here</p>
            <h1 id="sg-title"><span>From first sign-in</span>{" "}<span>to first practice</span></h1>
            <p className="sg-intro">Pick your account, set up a learner, then try a short activity. See what they understood and what to practise next.</p>
            <div className="sg-gold-rule" aria-hidden="true" />
            <div className="sg-actions">
              <a className="sg-button sg-primary sg-arrow" href="#try-a-question">Try a sample question</a>
              <Link className="sg-button sg-secondary sg-arrow" href="/join">Choose how to join</Link>
            </div>
          </div>
          <Image className="sg-art" src="/images/start-here-final/hero-learning-illustration.webp" alt="" width={750} height={495} priority />
        </div>
      </section>
      <section className="sg-flow" aria-labelledby="sg-flow-heading">
        <div className="sg-wrap">
          <h2 id="sg-flow-heading">Set up once, then start practising</h2>
          <p>Choose the path that matches how you’ll use AttoLearn. If you already have an account, <a href="https://al.attolearn.com/">log in here</a>.</p>
          <div className="sg-flow-grid">
            {steps.map(({ title, body, icon }, i) => (
              <article className="sg-flow-card" key={title}>
                <span className="sg-serial" aria-hidden="true">{i + 1}</span>
                <span className="sg-flow-icon" aria-hidden="true"><Image src={`/images/start-here-final/${icon}`} alt="" width={52} height={52} /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <p className="sg-rule"><strong>Already received a private invitation?</strong> <span>Open the original link so its offer or referral stays attached.</span></p>
        </div>
      </section>
      <StartHereSamples />
    </main>
  );
}
