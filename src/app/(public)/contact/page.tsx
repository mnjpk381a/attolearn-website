import Link from "next/link";
import { FEEDBACK_FORM_URL } from "@/constants/support";

const addresses = [
  { country: "Australia", address: "96B Hale Road, Wembley Downs, PERTH WA 6019, Australia" },
  { country: "Thailand", address: "976/28 Future Point Mini Office Complex Rama 9 Road, Bangkok, Thailand" },
  { country: "United States of America", address: "7038 Levelcross Ln, 28269, Charlotte, NC, USA" },
  { country: "Pakistan", address: "13-A Commercial, Gulshan-E-Lahore, Pakistan, 54000" },
];

const alignedContainer = "mx-auto w-full max-w-[1232px] px-3 sm:px-4 lg:px-6";

export default function ContactPage() {
  return (
    <main className="bg-white text-slate-700">
      <header className="bg-[#e7f3f1]">
        <div className={`${alignedContainer} grid gap-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:py-9`}>
          <div>
            <p className="contact-support-label ml-1 text-xs uppercase tracking-[0.12em] text-[#086873]"><strong>AttoLearn support</strong></p>
            <h1 className="mt-3 text-3xl font-bold text-slate-700 sm:text-4xl">Contact &amp; Locations</h1>
            <p className="mt-3 text-base text-slate-700">Get help with AttoLearn, send us feedback or find an office address.</p>
          </div>
          <a href="#office-locations" className="contact-jump-link inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b border-current pb-0.5 text-sm text-[#075f68] no-underline">
            <span>Jump to office locations</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block h-4 w-4 shrink-0">
              <path d="M12 4v15m-6-6 6 6 6-6" />
            </svg>
          </a>
        </div>
      </header>

      <section className={`${alignedContainer} py-9 sm:py-14`} aria-labelledby="help-title">
        <h2 id="help-title" className="text-2xl font-bold text-slate-700">How can we help?</h2>
        <p className="mt-2 max-w-2xl text-base text-slate-700">For questions about accounts, practice, plans or payments, start here. You don&apos;t need to contact Sales.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <article className="rounded-2xl border border-[#c9dddf] border-t-4 border-t-[#07858b] bg-white p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-700">Get help or send feedback</h3>
            <p className="mt-2 text-base text-slate-700">Tell us what you need help with or share an idea for AttoLearn.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={FEEDBACK_FORM_URL} style={{ fontWeight: 700 }} className="inline-flex min-h-[54px] items-center justify-center rounded-lg border border-[#e5a01d] bg-[#ffb315] px-4 py-2 text-sm text-[#292018] hover:bg-[#ffc44c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784]">Open help &amp; feedback</a>
              <a href="mailto:support@attolearn.com" style={{ fontWeight: 700 }} className="text-sm text-[#075f68] underline underline-offset-4">Email support</a>
            </div>
            <p className="mt-4 text-base text-slate-700">Choose a reply method in the form, or send feedback without contact details.</p>
          </article>
          <article className="rounded-2xl border border-[#c9dddf] bg-white p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-700">Find a quick answer</h3>
            <p className="mt-2 text-base text-slate-700">See answers for families, home educators, tutors and tuition centres.</p>
            <Link href="/faq" style={{ fontWeight: 700 }} className="mt-5 inline-flex min-h-[54px] items-center justify-center rounded-lg border border-[#86aeb1] bg-white px-4 py-2 text-sm text-[#075f68] hover:bg-[#f0f8f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784]">Browse FAQ</Link>
            <p className="mt-4 text-base text-slate-700">General or partnership enquiries: <a href="mailto:info@attolearn.com" className="font-bold text-[#075f68] underline underline-offset-4">info@attolearn.com</a>.</p>
          </article>
        </div>
        <p className="mt-4 rounded-md border-l-[3px] border-[#07858b] bg-[#f0f7f8] px-4 py-3 text-base text-[#234a54]"><strong>Before sending:</strong> Please leave out passwords, sign-in codes, card details and personal information about a child.</p>
      </section>

      <section id="office-locations" className="scroll-mt-20 bg-[#f0f8f7] py-9 sm:py-14" aria-labelledby="office-title">
        <div className={alignedContainer}>
          <h2 id="office-title" className="text-2xl font-bold text-slate-700">Office locations</h2>
          <p className="mt-2 text-base text-slate-700">These are office addresses, not walk-in support locations. For help with AttoLearn, use the support options above.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {addresses.map(({ country, address }) => (
              <article key={country} className="rounded-2xl border border-[#c9dddf] bg-white p-5">
                <h3 className="text-lg font-bold text-slate-700">{country}</h3>
                <address className="mt-2 text-base not-italic leading-relaxed text-slate-700">{address}</address>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
