import Image from "next/image";
import Link from "next/link";

const wrap = "mx-auto w-full max-w-[1232px] px-3 sm:px-4 lg:px-6";

const audiences = [
  {
    title: "For learners",
    text: "Work through lessons, use hints and examples, and build confidence one question at a time.",
  },
  {
    title: "For families",
    text: "Set goals and see what your child has practised, what they understand and where they may need help.",
  },
  {
    title: "For tutors and centres",
    text: "Assign practice between lessons and use the results to decide what to teach next.",
  },
];

const support = [
  {
    eyebrow: "API credits",
    title: "OpenAI",
    text: "API credits to help us build and test AttoLearn.",
    colour: "border-t-[#176858] bg-gradient-to-br from-[#f0faf6] to-white",
    icon: <path d="m3 13 7-7 4 4 7-7m-6 0h6v6M4 20h16" />,
  },
  {
    eyebrow: "Cloud credits",
    title: "Google Cloud",
    text: "Startup cloud credits to support our hosting and infrastructure.",
    colour: "border-t-[#185b83] bg-gradient-to-br from-[#f1f8ff] to-white",
    icon: <><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  },
  {
    eyebrow: "Accelerator",
    title: "PeachScore",
    text: "Participation in the PeachScore Accelerator.",
    colour: "border-t-[#835b11] bg-gradient-to-br from-[#fff8e8] to-white",
    icon: <><path d="M4 19h16M6 16l4-4 3 2 5-7m-3 0h3v3M12 3v2" /></>,
  },
];

export default function AboutPage() {
  return (
    <div className="about-page w-full bg-white text-[#23434b]">
      <section className="about-hero py-[clamp(42px,7vw,83px)]">
        <div className={`${wrap} grid items-center gap-[clamp(22px,5vw,68px)] md:grid-cols-[1.04fr_.96fr]`}>
          <div>
            <p className="about-strong about-kicker inline-flex items-center gap-2 rounded-full bg-[#d4eee5] px-3 py-1.5 text-[13px] uppercase tracking-[0.085em] text-[#16584e]">About AttoLearn</p>
            <h1 className="about-hero-heading mt-3 max-w-xl text-3xl leading-tight tracking-tight text-[#103a43] sm:text-4xl">Make it easier to know what to practise next.</h1>
            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#36565d]">AttoLearn helps school-age learners build skills in Maths, English and Science. They can try a question, open a worked example when they&apos;re stuck, and see their progress as they practise.</p>
            <div className="mt-5 flex flex-wrap gap-[18px]">
              <Link href="/start-here" className="about-strong inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[11px] border border-[#087e82] bg-[#087e82] px-[17px] py-2.5 text-sm text-white hover:bg-[#075f68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075f68]">Try AttoLearn <span aria-hidden="true">→</span></Link>
              <a href="#story" className="about-strong inline-flex min-h-[46px] items-center justify-center rounded-[11px] border border-[#a1c5c8] bg-white px-[17px] py-2.5 text-sm text-[#075f68] hover:bg-[#f0f8f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075f68]">Read our story</a>
            </div>
          </div>
          <figure className="about-hero-art relative m-0 grid min-h-60 place-items-center overflow-hidden rounded-[28px] border border-[#bae5d7] bg-[linear-gradient(138deg,#c8ede1,#e4f2fb_70%,#fff2ca)] shadow-lg">
            <Image src="/images/homepage/home-hero-right.png" alt="AttoLearn owl beside an illustrated learning dashboard" width={700} height={490} priority className="relative z-10 h-auto max-h-[370px] w-full object-contain" />
          </figure>
        </div>
      </section>

      <section id="story" className="scroll-mt-24 py-12 sm:py-16">
        <div className={wrap}>
          <p className="about-strong text-xs uppercase tracking-widest text-[#176858]">Our story</p>
          <h2 className="mt-3 text-2xl font-bold text-[#103a43]">Practice that starts where the learner is</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#36565d]">A learner shouldn&apos;t have to guess which skill to work on next. We built AttoLearn to make the next step easier to find, whether they&apos;re following a goal, revising an earlier topic or exploring a new one.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {audiences.map((audience) => (
              <article key={audience.title} className="rounded-[18px] border border-[#d2e5dc] bg-white p-5 shadow-sm">
                <h3 className="text-lg font-bold text-[#103a43]">{audience.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#36565d]">{audience.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="startup-support" className="border-y border-[#e1eee9] bg-[#f3faf6] py-12 sm:py-16">
        <div className={wrap}>
          <p className="about-strong text-xs uppercase tracking-widest text-[#176858]">Company</p>
          <h2 className="mt-3 text-2xl font-bold text-[#103a43]">Startup programme support</h2>
          <p className="mt-4 text-base text-[#36565d]">Credits and accelerator support have helped Attobility build AttoLearn.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {support.map((item) => (
              <article key={item.title} className={`rounded-[18px] border border-t-[3px] border-[#d2e5dc] p-6 shadow-sm ${item.colour}`}>
                <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-white/80 text-[#176858]" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">{item.icon}</svg>
                </span>
                <p className="about-strong mt-5 text-xs uppercase tracking-widest text-[#36565d]">{item.eyebrow}</p>
                <h3 className="mt-2 text-lg font-bold text-[#103a43]">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#36565d]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={wrap}>
          <div className="rounded-[22px] border border-[#cce8df] bg-gradient-to-r from-[#dff3ea] to-[#f2ecfc] p-6 sm:p-10">
            <p className="about-strong text-xs uppercase tracking-widest text-[#176858]">Built by Attobility</p>
            <h2 className="mt-3 text-2xl font-bold text-[#103a43]">Work with AttoLearn</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#36565d]">For multi-centre groups, education organisations and platforms, we can discuss organisation access, a branded programme or an integration. See the separate Partners page for the proposed options.</p>
            <Link href="/partners" className="about-strong mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[11px] border border-[#a1c5c8] bg-white px-[17px] py-2.5 text-sm text-[#075f68] hover:bg-[#f0f8f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075f68]">View the Partners preview <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
