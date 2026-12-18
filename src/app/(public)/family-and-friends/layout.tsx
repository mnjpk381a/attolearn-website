import type { Metadata } from "next";
import { privateRobots } from "@/lib/seo/config";

// LR-05 (AA-5926): shared privately by founding members, so it is never indexed or listed in the sitemap.
export const metadata: Metadata = {
  title: "AttoLearn Family & Friends",
  description: "How to request AttoLearn Family & Friends access.",
  robots: privateRobots,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
