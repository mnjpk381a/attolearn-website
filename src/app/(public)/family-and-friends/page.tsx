import { FEEDBACK_FORM_URL } from "@/constants/support";
import { SignInLink } from "@/constants/plans";
import {
  FamilyAccountLink,
  FamilyFriendsRequestLink,
  familyFriendsRequestsOpen,
} from "@/constants/launch";
import {
  formatPrice,
  getCountryPricing,
  getPrivateInvitePricing,
} from "@/lib/pricing";

// LR-05 (AA-5926): the Tier 1 Family & Friends page, shared privately by founding members.
// The request form, manual approval, activation and the 50% claim all live in the portal (AA-5168);
// this page explains them. No joining code, no WhatsApp group link and no child information.

const primary =
  "inline-flex items-center justify-center rounded-md bg-[#0e6f7f] px-4 py-2.5 text-sm font-extrabold text-white hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e6f7f]";
const secondary =
  "inline-flex items-center justify-center rounded-md border border-[#007381] px-4 py-2.5 text-sm font-extrabold text-[#0e6f7f] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e6f7f]";
const card =
  "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";

export default function FamilyAndFriendsPage() {
  const open = familyFriendsRequestsOpen();
  const au = getCountryPricing("AU");
  const half = getPrivateInvitePricing("AU");

  return (
    <section className="bg-white">
      <div className="site-container py-10 sm:py-14">
        <p className="text-sm font-extrabold uppercase tracking-wide text-[#0e6f7f]">
          Family &amp; Friends
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          AttoLearn for our family and friends
        </h1>
        <p className="mt-4 max-w-3xl text-base text-slate-700">
          Family &amp; Friends gives families personally connected to one of our
          founding members free AttoLearn Family access for life, once their
          request is approved and their account is activated.
        </p>
      </div>

      <div className="site-container grid grid-cols-1 gap-6 pb-14 lg:grid-cols-2">
        <section className={`${card} lg:col-span-2`} aria-labelledby="ff-how">
          <h2 id="ff-how" className="text-xl font-extrabold text-slate-900">
            How to join
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-slate-700">
            <li>
              <strong className="text-slate-900">Send a request.</strong> Fill
              in the short request form and choose the founding member who told
              you about AttoLearn. You don&apos;t need a code.
            </li>
            <li>
              <strong className="text-slate-900">We review it by hand.</strong>{" "}
              An AttoLearn administrator checks each request. Sending a request
              does not give access on its own, and we may email you a question
              first.
            </li>
            <li>
              <strong className="text-slate-900">
                We email you the decision.
              </strong>{" "}
              If you already have an AttoLearn account, sign in with the same
              email address to activate your access. If you are new, the email
              tells you how to create your account and verify your email address
              before activating.
            </li>
          </ol>
          <p className="mt-4 text-sm text-slate-700">
            There is also an optional WhatsApp group for members. Joining it is
            up to you and is not needed for access.
          </p>
          {open ? (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a href={FamilyFriendsRequestLink} className={primary}>
                Request Family &amp; Friends access
              </a>
              <a href={SignInLink} className={secondary}>
                I already have access: sign in
              </a>
            </div>
          ) : (
            <p
              className="mt-5 rounded-md bg-slate-50 p-4 text-sm text-slate-700"
              role="status"
            >
              Requests are not open yet. Please check back soon, or ask the
              founding member who shared this page.
            </p>
          )}
        </section>

        <section className={card} aria-labelledby="ff-members">
          <h2 id="ff-members" className="text-xl font-extrabold text-slate-900">
            Already a member? Invite other families
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            Once your access is active, your Family plan shows your personal
            invitation link. Share it with as many families as you like: each
            family who joins with it gets 50% off the Family package. Free
            memberships don&apos;t earn referral rewards.
          </p>
          <a href={FamilyAccountLink} className={`${secondary} mt-4`}>
            Open my Family plan
          </a>
        </section>

        <section className={card} aria-labelledby="ff-invited">
          <h2 id="ff-invited" className="text-xl font-extrabold text-slate-900">
            Sent an invitation link by a member?
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            Open the link you were sent. Your family is approved for 50% off the
            Family package automatically, with no form or code.
            {half ? (
              <>
                {" "}
                In Australia that is {formatPrice(au.currency, half.monthly)} a
                month or {formatPrice(au.currency, half.annual)} a year, instead
                of {formatPrice(au.currency, au.family.monthly)} or{" "}
                {formatPrice(au.currency, au.family.annual)}.
              </>
            ) : null}
          </p>
          <p className="mt-3 text-sm text-slate-700">
            New subscriptions start at the 50% price. If you already pay for
            AttoLearn, your price changes at your next renewal; earlier payments
            are not refunded. This offer does not include an extra free month.
          </p>
        </section>

        <section
          className={`${card} lg:col-span-2`}
          aria-labelledby="ff-referrals"
        >
          <h2
            id="ff-referrals"
            className="text-xl font-extrabold text-slate-900"
          >
            Paying members: ordinary referrals
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            This is separate from Family &amp; Friends. Families who pay for
            AttoLearn, at the full or the 50% price, have their own referral
            link in their Family plan. When a family they refer completes its
            first paid month, the referrer gets half a month off their next bill
            and the new family gets one free month. Rewards come off bills; they
            are never paid in cash.
          </p>
          <p className="mt-3 text-sm text-slate-700">
            Questions?{" "}
            <a
              href={FEEDBACK_FORM_URL}
              className="font-semibold text-[#0e6f7f] underline"
            >
              Get help or send feedback
            </a>
            .
          </p>
        </section>
      </div>
    </section>
  );
}
