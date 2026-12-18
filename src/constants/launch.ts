import { AttoLearnAppUrl } from "./plans";

/**
 * LR-05 (AA-5926): launch links. Approval, offers and invitations stay in the AttoLearn portal (AA-5168);
 * the website only explains them and links there. Nothing here carries a child's details or a private
 * WhatsApp group link.
 */

/** The public page official social and video profiles should link to. */
export const START_HERE_PATH = "/start-here";

/** The Tier 1 request form on the portal (AA-5168). */
export const FamilyFriendsRequestLink = `${AttoLearnAppUrl}/family-friends`;

/** The parent account's Family plan, where invitations, referral links and 50% offers are shown. */
export const FamilyAccountLink = `${AttoLearnAppUrl}/?view=family-plan`;

/**
 * Only an https URL is accepted, so a missing or mistyped value hides the link instead of
 * publishing a broken or unsafe one.
 */
export function httpsUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

/**
 * The request form is linked only once approval and activation are operational (AA-5926 acceptance).
 * Off unless the deployment sets NEXT_PUBLIC_FAMILY_FRIENDS_REQUESTS_OPEN=true.
 */
export function familyFriendsRequestsOpen(
  value = process.env.NEXT_PUBLIC_FAMILY_FRIENDS_REQUESTS_OPEN,
): boolean {
  return value === "true";
}

/** Store listings and the approved quick-start video (AA-5927); each is shown only when set. */
export const appStoreUrl = httpsUrl(process.env.NEXT_PUBLIC_APP_STORE_URL);
export const playStoreUrl = httpsUrl(process.env.NEXT_PUBLIC_PLAY_STORE_URL);
export const quickStartVideoUrl = httpsUrl(
  process.env.NEXT_PUBLIC_QUICK_START_VIDEO_URL,
);
