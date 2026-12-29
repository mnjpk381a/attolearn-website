import Image from "next/image";
import Link from "next/link";
import { FEEDBACK_FORM_URL } from "@/constants/support";
import "./contact.css";

const imageBase = "/images/contact-final";
const addresses = [
  { country: "Australia", address: "96B Hale Road, Wembley Downs, PERTH WA 6019, Australia", flag: "flag-au.png" },
  { country: "Thailand", address: "976/28 Future Point Mini Office Complex Rama 9 Road, Bangkok, Thailand", flag: "flag-th.png" },
  { country: "United States of America", address: "7038 Levelcross Ln, 28269, Charlotte, NC, USA", flag: "flag-us.png" },
  { country: "Pakistan", address: "13-A Commercial, Gulshan-E-Lahore, Pakistan, 54000", flag: "flag-pk.png" },
];

export default function ContactPage() {
  return (
    <main className="contact-page ui-mockup">
      <section className="contact-hero">
        <div className="contact-wrap contact-hero-grid">
          <div>
            <p className="contact-eyebrow">AttoLearn support</p>
            <h1>Contact &amp; Locations</h1>
            <p className="contact-intro">Get help with AttoLearn, send us feedback or find an office address.</p>
          </div>
          <a className="contact-button jump-button" href="#office-locations">
            Jump to office locations
            <Image src={`${imageBase}/arrow-down-teal.svg`} alt="" width={18} height={18} />
          </a>
        </div>
      </section>

      <section className="contact-support" aria-labelledby="help-title">
        <div className="contact-wrap">
          <h2 id="help-title">How can we help?</h2>
          <p className="contact-section-intro">For questions about accounts, practice, plans or payments, start here. You don&apos;t need to contact Sales.</p>
          <div className="contact-support-grid">
            <article className="contact-card contact-primary-card">
              <div className="contact-card-title">
                <Image src={`${imageBase}/support-headset-tile.png`} alt="" width={56} height={56} />
                <h3>Get help or send feedback</h3>
              </div>
              <p>Tell us what you need help with or share an idea for AttoLearn.</p>
              <div className="contact-actions">
                <a className="contact-button contact-primary" href={FEEDBACK_FORM_URL}>
                  Open help &amp; feedback
                  <Image src={`${imageBase}/arrow-navy.svg`} alt="" width={18} height={18} />
                </a>
                <a className="contact-button contact-email" href="mailto:support@attolearn.com">
                  <Image src={`${imageBase}/email-icon.png`} alt="" width={24} height={20} />
                  Email support
                </a>
              </div>
              <p className="contact-details">Choose a reply method in the form, or send feedback without contact details.</p>
            </article>
            <article className="contact-card">
              <div className="contact-card-title">
                <Image src={`${imageBase}/quick-answer-book-tile.png`} alt="" width={56} height={56} />
                <h3>Find a quick answer</h3>
              </div>
              <p>See answers for families, home educators, tutors and tuition centres.</p>
              <div className="contact-actions">
                <Link className="contact-button contact-secondary" href="/faq">
                  Browse FAQ
                  <Image src={`${imageBase}/arrow-white.svg`} alt="" width={18} height={18} />
                </Link>
              </div>
              <p className="contact-details">General or partnership enquiries: <a href="mailto:info@attolearn.com">info@attolearn.com</a>.</p>
            </article>
          </div>
          <aside className="contact-warning">
            <Image src={`${imageBase}/shield-icon.png`} alt="" width={30} height={30} />
            <p><strong>Before sending:</strong> Please leave out passwords, sign-in codes, card details and personal information about a child.</p>
          </aside>
        </div>
      </section>

      <section className="contact-offices" id="office-locations" tabIndex={-1} aria-labelledby="office-title">
        <div className="contact-wrap">
          <h2 id="office-title">Office locations</h2>
          <p className="contact-section-intro">These are office addresses, not walk-in support locations. For help with AttoLearn, use the support options above.</p>
          <div className="contact-office-grid">
            {addresses.map(({ country, address, flag }) => (
              <article className="contact-office" key={country}>
                <Image src={`${imageBase}/${flag}`} alt="" width={65} height={65} />
                <h3>{country}</h3>
                <address>{address}</address>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
