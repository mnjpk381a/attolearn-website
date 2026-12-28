import { termsHtml } from "./policy-html";
import "./styles.css";

export default function TermsOfServicePage() {
  return <div id="terms-review" dangerouslySetInnerHTML={{ __html: termsHtml }} />;
}
