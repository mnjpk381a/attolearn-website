import Image from "next/image";
import Link from "next/link";
import "./about.css";

const asset = "/images/about-final/";

const audiences = [
  { title: "For learners", text: "Work through lessons, use hints and examples, and build confidence one question at a time.", image: "for-learners.png", alt: "Learner working independently on a tablet." },
  { title: "For families", text: "Set goals and see what your child has practised, what they understand and where they may need help.", image: "for-families.png", alt: "Parent helping her daughter while looking at a laptop." },
  { title: "For tutors and centres", text: "Assign practice between lessons and use the results to decide what to teach next.", image: "for-tutors-and-centres.png", alt: "Tutor guiding two learners with a laptop." },
];

const support = [
  { label: "API credits", title: "OpenAI", text: "API credits to help us build and test AttoLearn.", icon: "api-credits.svg", kind: "api" },
  { label: "Cloud credits", title: "Google Cloud", text: "Startup cloud credits to support our hosting and infrastructure.", icon: "cloud-credits.svg", kind: "cloud" },
  { label: "Accelerator", title: "PeachScore", text: "Participation in the PeachScore Accelerator.", icon: "accelerator.svg", kind: "accelerator" },
];

export default function AboutPage() {
  return <div id="about-page" className="al-about ui-mockup">
    <section className="about-hero">
      <div className="about-container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">About AttoLearn</p>
          <h1>Make it easier to know what to practise next.</h1>
          <p className="hero-intro">AttoLearn helps school-age learners build skills in Maths, English and Science. They can try a question, open a worked example when they&apos;re stuck, and see their progress as they practise.</p>
          <div className="actions">
            <Link className="cta primary" href="/start-here">Try AttoLearn<Image src={`${asset}arrow-white.svg`} alt="" width={18} height={18} aria-hidden="true" /></Link>
            <a className="cta secondary" href="#story">Read our story<Image src={`${asset}arrow-teal.svg`} alt="" width={18} height={18} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="hero-screen">
          <Image src={`${asset}guest-practice-banner.png`} alt="Actual AttoLearn guest practice screen displaying a maths question, four answer choices, hints and the check answer control." width={1115} height={789} priority />
        </figure>
      </div>
    </section>

    <section className="about-story" id="story" tabIndex={-1}>
      <div className="about-container">
        <p className="eyebrow">Our story</p>
        <h2>Practice that starts where the learner is</h2>
        <p className="section-description">A learner shouldn&apos;t have to guess which skill to work on next. We built AttoLearn to make the next step easier to find, whether they&apos;re following a goal, revising an earlier topic or exploring a new one.</p>
        <div className="three-cards audience-grid">
          {audiences.map(({ title, text, image, alt }) => <article className="audience-card" key={title}>
            <Image className="audience-photo" src={`${asset}${image}`} alt={alt} width={768} height={512} />
            <div className="audience-copy"><h3>{title}</h3><p>{text}</p></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="about-company" id="startup-support">
      <div className="about-container">
        <p className="eyebrow">Company</p>
        <h2>Startup programme support</h2>
        <p className="section-description">Credits and accelerator support have helped Attobility build AttoLearn.</p>
        <div className="three-cards company-grid">
          {support.map(({ label, title, text, icon, kind }) => <article className={`company-card ${kind}`} key={title}>
            <div className="company-heading"><Image src={`${asset}${icon}`} alt="" width={52} height={52} aria-hidden="true" /><div><p className="company-label">{label}</p><h3>{title}</h3></div></div>
            <p>{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="about-partner">
      <div className="about-container partner-card">
        <div>
          <p className="eyebrow">Built by Attobility</p>
          <h2>Work with AttoLearn</h2>
          <p>For multi-centre groups, education organisations and platforms, we can discuss organisation access, a branded programme or an integration. See the separate Partners page for the proposed options.</p>
        </div>
        <Link className="cta partner-cta" href="/partners">View the Partners preview<Image src={`${asset}arrow-indigo.svg`} alt="" width={18} height={18} aria-hidden="true" /></Link>
      </div>
    </section>
  </div>;
}
