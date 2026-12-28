import { cancellationHtml } from "./policy-html";
import "./styles.css";

export default function CancellationPolicyPage() {
  return <div id="cancellation-review" dangerouslySetInnerHTML={{ __html: cancellationHtml }} />;
}
