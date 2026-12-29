import { cancellationHtml } from "./policy-html";
import PolicyContent from "@/components/PolicyContent";
import "./styles.css";

export default function CancellationPolicyPage() {
  return <PolicyContent id="cancellation-review" html={cancellationHtml} />;
}
