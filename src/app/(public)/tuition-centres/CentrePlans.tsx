import { CentreJoinLink } from "@/constants/plans";

export default function CentrePlans() {
  return (
    <section className="section wrap" id="free" aria-labelledby="free-title">
      <p className="eyebrow">Tuition centres</p>
      <h2 id="free-title">What&apos;s included?</h2>
      <div className="plans plans-free-only">
        <div className="plan">
          <h3>Tuition Centre Free</h3>
          <p><strong>2 learners + 2 teachers. No card. No time limit.</strong></p>
          <ul>
            <li>A centre workspace with separate staff logins.</li>
            <li>Request parent approval and allocate linked learners to teachers.</li>
            <li>Assign eligible practice and review completed results.</li>
            <li>Upgrade in the same workspace when you need more learner capacity.</li>
          </ul>
          <div className="actions plan-free-actions">
            <a className="button primary" href={CentreJoinLink}>Join as a Tuition Centre for Free</a>
            <a className="button secondary" href="/pricing?role=centre#plan-roles" target="_blank" rel="noopener noreferrer">View Tuition Centre Pricing</a>
          </div>
        </div>
      </div>
      <p className="minor">Australian curriculum (ACARA) is labelled wherever shown. It is not a claim of alignment to another country&apos;s curriculum.</p>
    </section>
  );
}
