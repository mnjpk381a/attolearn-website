import { pageMetadata } from "@/lib/seo/pages";
import SeoPageExtras from "@/components/SeoPageExtras";

export const metadata = pageMetadata("/start-here");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SeoPageExtras path="/start-here">{children}</SeoPageExtras>;
}
