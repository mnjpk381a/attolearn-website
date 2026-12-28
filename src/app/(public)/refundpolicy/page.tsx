import { refundHtml } from "./policy-html";
import "./styles.css";

export default function RefundPolicyPage() {
  return <div id="refund-review" dangerouslySetInnerHTML={{ __html: refundHtml }} />;
}
