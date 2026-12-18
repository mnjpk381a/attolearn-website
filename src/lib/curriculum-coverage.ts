export type CoverageCountry = "AU" | "GB" | "NZ" | "US" | "OTHER";
export type CoverageSubject = "Mathematics" | "English" | "Science";

export type ApprovedCoverage = {
  country: CoverageCountry;
  curriculum: string;
  subject: CoverageSubject;
  year: number;
  scope: "verified" | "partial";
  topics: { name: string; subtopics: string[] }[];
  /** Approval must confirm live delivery for this exact selection. */
  deliverable: true;
};

export type ApprovedGuestActivity = {
  country: CoverageCountry;
  curriculum: string;
  subject: CoverageSubject;
  year: number;
  /** A tested no-account activity at the canonical /try root. */
  playableWithoutAccount: true;
};

// No market-readiness export or reviewed live catalogue is present in this workspace.
// Add only published, exact-selection records approved by AA-5988 and AA-6089.
export const approvedCoverage: ApprovedCoverage[] = [];
export const approvedGuestActivities: ApprovedGuestActivity[] = [];
