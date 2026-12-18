import {
  formatLegalDate,
  legalDocument,
  type LegalDocument,
} from "@/lib/legal/documents";

// AA-6100: every legal page shows the date its current text took effect.
export default function LegalLastUpdated({
  document,
}: {
  document: LegalDocument["key"];
}) {
  const { lastUpdated } = legalDocument(document);
  return (
    <p className="mt-2 text-sm text-gray-500">
      Last updated:{" "}
      <time dateTime={lastUpdated}>{formatLegalDate(lastUpdated)}</time>
    </p>
  );
}
