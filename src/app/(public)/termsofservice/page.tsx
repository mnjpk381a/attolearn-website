import { termsHtml } from "./policy-html";
import PolicyContent from "@/components/PolicyContent";
import "./styles.css";

export default function TermsOfServicePage() {
  return <PolicyContent id="terms-review" html={termsHtml} />;
}
