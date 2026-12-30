import { TutorJoinLink } from "@/constants/plans";

export default function TutorPlans() {
  return (
    <section className="section wrap" id="free" aria-labelledby="free-title">
      <p className="eyebrow">Independent tutors</p>
      <h2 id="free-title">What&apos;s included?</h2>
      <div className="plans plans-free-only">
        <div className="plan">
          <h3>Independent Tutor Free</h3>
          <p><strong>One learner. No card. No time limit.</strong></p>
          <ul>
            <li>Your own tutor workspace.</li>
            <li>Link one learner with their parent&apos;s approval.</li>
            <li>Assign eligible practice and review completed results.</li>
            <li>Upgrade in the same workspace when you want to support more learners.</li>
          </ul>
          <div className="actions plan-free-actions">
            <a className="button primary" href={TutorJoinLink}>Join as a Tutor for Free</a>
            <a className="button secondary" href="/pricing?role=tutor#plan-roles" target="_blank" rel="noopener noreferrer">View Tutor Pricing</a>
          </div>
        </div>
      </div>
      <p className="minor">Australian curriculum (ACARA) is labelled wherever shown. It is not a claim of alignment to another country&apos;s curriculum.</p>
    </section>
  );
}
