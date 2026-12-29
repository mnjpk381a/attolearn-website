import { refundHtml } from "./policy-html";
import PolicyContent from "@/components/PolicyContent";
import "./styles.css";

export default function RefundPolicyPage() {
  return <PolicyContent id="refund-review" html={refundHtml} />;
}
