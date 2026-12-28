import { deliveryHtml } from "./policy-html";
import "./styles.css";

export default function ShippingDeliveryPolicyPage() {
  return <div id="delivery-review" dangerouslySetInnerHTML={{ __html: deliveryHtml }} />;
}
