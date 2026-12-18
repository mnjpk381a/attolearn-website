import type { Metadata } from "next";
import AffiliatesPage from "./AffiliatesPage";
import "./styles.css";

export const metadata: Metadata = {
  title: "Affiliates | AttoLearn",
  description: "Learn how the AttoLearn Affiliate Programme works and explore an illustrative earnings example.",
};

export default function Page() {
  return <AffiliatesPage />;
}
