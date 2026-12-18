import { AttoLearnAppUrl } from "./plans";

/**
 * LR-07 (AA-5928): the website has no contact backend; help requests and feedback go to the existing staff feedback
 * inbox (AA-5980) through the portal form, tagged as coming from the website. No second support system.
 */
export const FEEDBACK_FORM_URL = `${AttoLearnAppUrl}/feedback?source=website`;
