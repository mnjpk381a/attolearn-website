import { policyHtml } from "./policy-html";
import "./styles.css";

export default function PrivacyPolicyPage() {
  return <div id="privacy-review" dangerouslySetInnerHTML={{ __html: policyHtml }} />;
}
