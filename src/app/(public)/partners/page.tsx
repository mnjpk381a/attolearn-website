import Link from "next/link";
import PartnerPreviewForm from "./PartnerPreviewForm";

export const metadata = {
  title: "Partners | AttoLearn",
  description: "Explore organisation access, branded programmes and platform integration with AttoLearn.",
};

const wrap = "mx-auto w-full max-w-[1232px] px-3 sm:px-4 lg:px-6";
const card = "partners-card rounded-[18px] border border-[#cce2dd] bg-white p-[19px] shadow-sm";

const audiences = [
  ["01", "Multi-centre tutoring groups", "Run a consistent practice programme across branches and give tutors a clearer picture of what learners need next."],
  ["02", "Home education organisations", "Offer curriculum-based practice that families can use alongside their own plans and routines."],
  ["03", "School and education associations", "Explore a shared practice offer that member organisations can adopt without replacing their school systems."],
  ["04", "LMS and education platforms", "Explore launching practice from your platform and returning progress to the people authorised to see it."],
];

const options = [
  ["Organisation access", "Make AttoLearn available to your learners or members under an arrangement that suits your organisation."],
  ["Branded programme", "Explore offering AttoLearn practice under your brand or alongside it. We agree what appears under each brand and who supports users."],
  ["Platform integration", "Discuss adaptive practice, goals and progress in your LMS, with curriculum content and assessments where they fit. We scope integration, data access and responsibilities together."],
];

const steps = [
  ["STEP 1", "Tell us who you serve", "Share your organisation, where you operate and roughly how many learners you support."],
  ["STEP 2", "Talk through the fit", "Discuss curriculum, branding, access and what your team and learners need."],
  ["STEP 3", "Agree the setup", "Put the scope, costs, data responsibilities and rollout in writing before work starts."],
];

export default function PartnersPage() {
  return (
    <div id="partners-page" className="partners-page bg-white text-slate-700">
      <section className="partners-hero py-[clamp(42px,7vw,83px)]">
        <div className={`${wrap} grid items-center gap-[clamp(22px,5vw,68px)] lg:grid-cols-[1.04fr_.96fr]`}>
          <div>
            <p className="partners-tag partners-strong inline-flex items-center gap-2 rounded-full bg-[#d4eee5] px-3 py-1.5 text-[13px] uppercase tracking-[0.085em] text-[#16584e]">AttoLearn Partners</p>
            <h1 className="partners-hero-heading mt-3 max-w-[13ch] text-[#103a43]">Bring adaptive practice to the learners you serve.</h1>
            <p className="partners-lead mt-5 max-w-[58ch] leading-relaxed">Work with AttoLearn to give families, tutors or teachers curriculum-based practice, goals and progress tracking. Explore a programme under your brand or a way to connect AttoLearn to your platform.</p>
            <div className="mt-5 flex flex-wrap gap-[18px]">
              <a href="#enquire" className="partners-button partners-strong inline-flex items-center rounded-[11px] border border-[#0d637d] bg-[#0d637d] px-[17px] py-2.5 text-white hover:bg-[#094d60]">Discuss a partnership <span aria-hidden="true" className="ml-2">→</span></a>
              <a href="#options" className="partners-button partners-strong inline-flex items-center rounded-[11px] border border-[#a1c5c8] bg-white px-[17px] py-2.5 text-[#0d637d] hover:bg-[#f1f9f7]">See partnership options</a>
            </div>
            <p className="partners-quiet mt-3">For organisations and platforms. Tutors and individual centres can still get started online.</p>
          </div>
          <figure className="partners-art m-0 overflow-hidden rounded-[26px] border border-[#a9d8c9] bg-white shadow-[0_19px_44px_#0b4c3c2a]">
            <svg viewBox="0 0 480 342" role="img" aria-labelledby="partner-art-title" className="block w-full">
              <title id="partner-art-title">A partner organisation connects with AttoLearn so learners can practise and authorised educators can review progress.</title>
              <defs><linearGradient id="partners-art-bg" x2="1" y2="1"><stop stopColor="#f9fdfb" /><stop offset="1" stopColor="#def5ed" /></linearGradient></defs>
              <rect width="480" height="342" fill="url(#partners-art-bg)" />
              <circle cx="422" cy="55" r="72" fill="#fff1cd" opacity=".85" />
              <circle cx="35" cy="321" r="62" fill="#ccece0" />
              <path d="M240 105v42m0 58v28H120v19m120-19h120v19" fill="none" stroke="#468c83" strokeWidth="3" />
              <rect x="126" y="38" width="228" height="68" rx="16" fill="white" stroke="#abcec4" />
              <rect x="123" y="145" width="234" height="60" rx="15" fill="#0d637d" />
              <rect x="30" y="249" width="182" height="61" rx="14" fill="white" stroke="#abcec4" />
              <rect x="268" y="249" width="182" height="61" rx="14" fill="white" stroke="#abcec4" />
              <g textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fill="#1b4854">
                <text x="240" y="80" fontSize="20">Your organisation</text>
                <text x="121" y="285" fontSize="17">Learners practise</text>
                <text x="359" y="285" fontSize="17">Review progress</text>
              </g>
              <text x="240" y="183" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="24" fill="white">AttoLearn</text>
            </svg>
            <figcaption className="border-t border-[#dceee7] px-4 py-2.5 text-center text-[13px] text-[#35515c]">One example of how AttoLearn could fit your programme.</figcaption>
          </figure>
        </div>
      </section>

      <section className="py-[clamp(39px,6vw,66px)]">
        <div className={wrap}>
          <p className="partners-strong text-xs uppercase tracking-widest text-[#176858]">Who it&apos;s for</p>
          <h2 className="mt-3 text-2xl font-bold text-[#103a43]">Built for organisations serving many learners</h2>
          <div className="partners-audiences mt-6 grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map(([number, title, text]) => <article key={number} className={card}><span className="partners-badge partners-strong inline-grid h-10 w-10 place-items-center rounded-xl text-xs">{number}</span><h3 className="mt-3 text-lg font-bold text-[#103a43]">{title}</h3><p className="mt-2 text-base leading-relaxed">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="options" className="scroll-mt-20 border-y border-[#e1eee9] bg-[#f5faf8] py-[clamp(39px,6vw,66px)]">
        <div className={wrap}>
          <p className="partners-strong text-xs uppercase tracking-widest text-[#176858]">Partnership options</p>
          <h2 className="mt-3 text-2xl font-bold text-[#103a43]">Choose what fits your organisation</h2>
          <div className="mt-[21px] grid gap-[14px] md:grid-cols-3">
            {options.map(([title, text], index) => <article key={title} className={`${card} partners-option border-t-[3px] ${index === 1 ? "partners-option-gold border-t-[#835b11]" : index === 2 ? "partners-option-iris border-t-[#624297]" : "border-t-[#176858]"}`}><span aria-hidden="true" className="partners-option-icon inline-grid h-11 w-11 place-items-center rounded-[13px]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d={index === 0 ? "m3 13 7-7 4 4 7-7m-6 0h6v6M4 20h16" : index === 1 ? "M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" : "M4 19h16M6 16l4-4 3 2 5-7m-3 0h3v3M12 3v2"} /></svg></span><h3 className="mt-3 text-lg font-bold text-[#103a43]">{title}</h3><p className="mt-2 text-base leading-relaxed">{text}</p>{index === 2 && <p className="mt-4 text-sm"><Link href="/curriculum-content" className="text-[#075f68] underline underline-offset-4">Explore Curriculum Content &amp; CGO →</Link></p>}</article>)}
          </div>
          <p className="mt-5 text-sm">Branding, integration, curriculum coverage and commercial terms are agreed for each partnership. This is not a promise of a live API or a standard per-learner price.</p>
        </div>
      </section>

      <section className="py-[clamp(39px,6vw,66px)]">
        <div className={wrap}>
          <p className="partners-strong text-xs uppercase tracking-widest text-[#176858]">Next steps</p>
          <h2 className="mt-3 text-2xl font-bold text-[#103a43]">From enquiry to a shared plan</h2>
          <ol className="partners-steps mt-[17px] grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, text]) => <li key={number} className="border-l-[3px] border-[#82cbb8] bg-[#eff9f6] px-[15px] py-[13px]"><span className="partners-strong text-sm text-[#0d637d]">{number}</span><h3 className="mt-3 text-lg font-bold text-[#103a43]">{title}</h3><p className="mt-3 text-base leading-relaxed">{text}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-20 border-y border-[#e1eee9] bg-[#f5faf8] py-[clamp(39px,6vw,66px)]">
        <div className={`${wrap} grid items-start gap-[clamp(20px,5vw,56px)] lg:grid-cols-[.84fr_1.16fr]`}>
          <div>
            <p className="partners-strong text-xs uppercase tracking-widest text-[#176858]">Partnership enquiries</p>
            <h2 className="mt-3 text-2xl font-bold text-[#103a43]">Tell us what you have in mind</h2>
            <p className="mt-4 text-base leading-relaxed">This is for organisations exploring a group arrangement, a branded programme or a platform integration.</p>
            <p className="mt-5 text-sm">Looking for a regular tutor or centre account? <Link href="/tutors" className="text-[#075f68] underline">For Tutors</Link> · <Link href="/tuition-centres" className="text-[#075f68] underline">For Tuition Centres</Link></p>
            <p className="mt-3 text-sm">Want to recommend AttoLearn and earn commission? See the <Link href="/affiliates" className="underline underline-offset-4">Affiliate Programme</Link>.</p>
          </div>
          <PartnerPreviewForm />
        </div>
      </section>
    </div>
  );
}
