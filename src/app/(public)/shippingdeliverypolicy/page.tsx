import { deliveryHtml } from "./policy-html";
import PolicyContent from "@/components/PolicyContent";
import "./styles.css";

export default function ShippingDeliveryPolicyPage() {
  return <PolicyContent id="delivery-review" html={deliveryHtml} />;
}
