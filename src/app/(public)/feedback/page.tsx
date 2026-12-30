import type { Metadata } from "next";
import { FeedbackForm } from "./FeedbackForm";

export const metadata: Metadata = {
  title: "Help & Feedback | AttoLearn",
  description: "Ask for help, report a problem or suggest an improvement without signing in.",
};

export default function FeedbackPage() {
  return <FeedbackForm />;
}
