import { policyHtml } from "./policy-html";
import PolicyContent from "@/components/PolicyContent";
import "./styles.css";

export default function PrivacyPolicyPage() {
  return <PolicyContent id="privacy-review" html={policyHtml} />;
}
