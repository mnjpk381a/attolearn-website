# AA-6100: AttoLearn Terms of Use and legal policy review

**Status:** website changes ready; policy text **awaiting legal approval**.

The story says legal approves before any new page or policy change is published. So this change doesn't alter a single
word of the policies. It adds what's needed around them, and lists the text changes for legal to decide.

## Done in this change (no policy wording changed)

| Item | Detail |
|---|---|
| One list of legal documents | `src/lib/legal/documents.ts`: title, address and last-updated date for each document. The footer and the date on each page both read from it |
| Date on every page | "Last updated: 4 August 2026" under each title (`LegalLastUpdated`). That's when the current wording went live on this site; it hasn't changed since. **Legal to confirm or replace** |
| Footer | A "Legal" row with Terms of Use, Privacy Policy, Refund Policy, Cancellation Policy and Shipping and Delivery Policy. It wraps onto two lines on phones. Privacy and Terms moved out of the Support column so they aren't listed twice |
| One name | The page has always been headed "Terms of Use". The footer, page title for search, sign-up consent and Safety & Trust card now use the same name (they said Terms of Service or Terms and Conditions) |
| Broken link fixed | Terms §8 linked to `/returnpolicy`, which never existed. It now goes to `/cancellationpolicy`, and `/returnpolicy` redirects there for old links. `/terms-of-use` redirects to the Terms page |

Checked in the browser at desktop and phone (375 px) widths:
- every footer link opens the right page;
- every page shows its date;
- both redirects land correctly.

The page address stays `/termsofservice`, so existing links and search results keep working.

## When legal approves

1. Replace the page text with the approved wording.
2. Set that document's `lastUpdated` to the approved effective date, in the same release.
3. After release, update the app links (§C).

## A. Broken wording on the live pages

Every occurrence of the word "return" seems to have been stripped out. Suggested fixes restore the obvious word:

| Page and section | Live text | Suggested |
|---|---|---|
| Terms §8 (last line) | "For details on cancellations and subscription s, please see our Return Policy" | "…cancellations and subscription returns, please see our Cancellation Policy" |
| Privacy, Cookies | "helps websites recognize ing users" | "recognize returning users" |
| Privacy, Security | "see our Data Management and Securityclause in Terms of Services" | "see the Data Management and Security clause in our Terms of Use" (and link it) |
| Cancellation, intro | "there are no physical products to ." | "to return." |
| Cancellation §3 | "purchases are final and non-able once delivered" | "non-returnable" |
| Cancellation heading | "Return / Cancellation Policy" | Legal to choose one name; the footer says "Cancellation Policy" |

## B. Text that doesn't match the current product

Legal decides the wording. Engineering facts are from the code as of 9 Dec 2026; items marked *confirm* need an
owner's answer.

1. **Scope.**
   - **Issue:** the Terms and Privacy Policy cover all of Attobility, including health, fitness, finance, real estate,
     vehicles and social networking (Terms §1, §2.2; Privacy §1, §3.4, Sensitive Information).
   - **Decision:** an AttoLearn-only Terms of Use, or keep group-wide terms with an AttoLearn section?
   - **If AttoLearn-only:** remove the health clauses.
2. **App store subscriptions.**
   - **Issue:** the AttoLearn app sells subscriptions through the **Apple App Store and Google Play**. For those
     purchases, billing, renewal, cancellation and refunds are handled by Apple or Google, not by "account settings" or
     info@attolearn.com. The Terms (§8–9), Refund Policy and Cancellation Policy only describe buying direct.
   - **Proposal:** add an in-app purchase clause to each.
   - **Note:** Apple expects a link to the app's Terms of Use with subscriptions. Until AttoLearn publishes its own, the
     iOS app shows Apple's standard licence agreement (see §C).
3. **Payments on the web.**
   - **Issue:** card payments go through Stripe. "Third-party payment providers" is accurate.
   - **Decision:** whether to name the provider.
4. **AI services.**
   - **Issue:** AttoLearn uses third-party AI services (OpenAI, Anthropic, and Google Vertex AI / Gemini, called through
     Google's global endpoint) for content generation and checking. Neither policy mentions AI.
   - *Confirm* with engineering exactly what learner or user data, if any, is sent to each service.
   - **Proposal:** add an AI processing section, and list these providers under Disclosure and International Data
     Transfers.
5. **Hosting and data location.**
   - **Issue:** the Privacy Policy says data may be stored in "the United States, Australia, Europe, and Asia". Hosting
     is moving from Intergrid to Google Cloud (G-series), with the region not yet decided.
   - **Action:** update this when the region is decided (G06).
6. **Children, parents and tutors.**
   - **Issue:** the product works like this:
     - parents create child accounts and give consent;
     - learners join with invite codes;
     - tutors see a learner's data only after a parent agrees and the tutor accepts the responsibility statement
       (AA-5090).
   
   The policies describe only school-managed accounts.
   - **Proposal:** describe the parent consent and tutor access flows.
   - *Confirm* the minimum age (Terms §13.4 and Privacy say 14).
7. **Deleting an account.**
   - **Issue:** the Privacy Policy covers access and correction only.
   - **Proposal:** add how to delete an account and its data, and the retention exceptions. Apple also requires apps
     to offer account deletion.
   - *Confirm* the deletion process with engineering.
8. **Complaints.**
   - **Issue:** the Australian Privacy Act (APP 1.4) requires the policy to say how to make a privacy complaint and how
     it will be handled, including escalation to the OAIC. That's missing.
   - **Proposal:** name a privacy contact, not just info@attolearn.com.
9. **Who you contract with.**
   - **Issue:** the policies name Attobility Pty Ltd (Australia) and Attobility (Firm, Pakistan). The footer also lists
     offices in Thailand and the USA. Terms §4 says "the State in which Attobility Pty Ltd is registered" without naming
     it (the Australian address is in Western Australia).
   - **Proposal:** name the State, add the ABN, and say how the Thailand and US offices fit.
10. **Prices and currency** (Terms §9).
    - **Issue:** the Terms say AUD by default and PKR in Pakistan.
    - *Confirm* against the current pricing page and store prices.
11. **Service commitments** (Terms §14).
    - **Issue:** they promise 99% monthly uptime and support 9–5 Monday to Friday, without a time zone.
    - *Confirm* with operations (G13) and add the time zone.

## C. App links to update after approval (AttolearnAL repository, not changed here)

| Where | Now | Should be |
|---|---|---|
| Sign-up screen | Terms → `attobility.com/Home/Termsofservice` | `https://attolearn.com/termsofservice` |
| Store purchase screen (`LiveStorePurchase.tsx`) | Privacy → `attobility.com/privacy` | `https://attolearn.com/privacypolicy` |
| | Terms → iOS: Apple's standard licence; **Android: the privacy page** | `https://attolearn.com/termsofservice` on both, once approved |
| Copy (`tutorJoin.ts`, Review & Subscribe) | "Terms of Service" | "Terms of Use" |

## D. Approval record

| Document | Reviewer | Decision | Approved effective date | Live in release |
|---|---|---|---|---|
| Terms of Use | | | | |
| Privacy Policy | | | | |
| Refund Policy | | | | |
| Cancellation Policy | | | | |
| Shipping and Delivery Policy | | | | |
