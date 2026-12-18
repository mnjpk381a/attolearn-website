import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find a Tutor | AttoLearn",
  description: "Find independent tutors and tuition centres serving your country.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
