import Image from "next/image";
import Link from "next/link";
import { FEEDBACK_FORM_URL } from "@/constants/support";
import { social } from "@/constants/social";

const columns = [
  { title: "Products", links: [
    { label: "Adaptive Learning", href: "/adaptive-learning" },
    { label: "Assessment & Paper Generator", href: "/paper-generator" },
    { label: "Curriculum Content & CGO", href: "/curriculum-content" },
  ] },
  { title: "Solutions", links: [
    { label: "Learners", href: "/learners" },
    { label: "Families", href: "/families" },
    { label: "Find a Tutor", href: "/find-a-tutor" },
    { label: "Home Schooling", href: "/home-education" },
    { label: "Tutors", href: "/tutors" },
    { label: "Tuition Centres", href: "/tuition-centres" },
    { label: "Affiliates", href: "/affiliates" },
    { label: "Pricing", href: "/pricing" },
  ] },
  { title: "Company", links: [
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Learning Philosophy", href: "/why-attolearn" },
    { label: "Partners", href: "/partners" },
    { label: "AttoCampus", href: "https://portal.attocampus.com/auth/login" },
  ] },
  { title: "Support", links: [
    { label: "Start Here", href: "/start-here" },
    { label: "Contact & Locations", href: "/contact" },
    { label: "Help & feedback", href: FEEDBACK_FORM_URL },
    { label: "Safety & Trust", href: "/safety-and-trust" },
    { label: "Download the App", href: "/download-the-app" },
    { label: "FAQ", href: "/faq" },
  ] },
  { title: "Policies", links: [
    { label: "Terms of Use", href: "/termsofservice" },
    { label: "Privacy Policy", href: "/privacypolicy" },
    { label: "Refund Policy", href: "/refundpolicy" },
    { label: "Cancellation Policy", href: "/cancellationpolicy" },
    { label: "Digital Access & Delivery", href: "/shippingdeliverypolicy" },
  ] },
] as const;

export default function Footer() {
  return (
    <footer className="bg-[#007381] text-white">
      <div className="mx-auto max-w-[1232px] px-3 py-8 sm:px-4 lg:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(5,minmax(0,1fr))] lg:gap-7">
          <div>
            <Link href="/" prefetch={false} className="inline-flex">
              <span className="relative block h-[68px] w-[190px]">
                <Image src="/brand/attolearn-portal-logo.png" alt="AttoLearn" fill sizes="190px" className="object-contain" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-white"
                  style={{
                    maskImage: "url('/brand/attolearn-portal-logo.png')",
                    maskSize: "100% 100%",
                    maskRepeat: "no-repeat",
                    clipPath: "polygon(25.5% 0, 100% 0, 100% 100%, 22.5% 100%, 22.5% 87%, 25.5% 71%)",
                  }}
                />
              </span>
            </Link>
            <p className="mt-3 max-w-52 text-sm leading-6">
              Learning practice and evidence for families, tutors and tuition centres.
            </p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-sm font-bold">{column.title}</h2>
              <ul className="mt-2 space-y-1.5 text-sm leading-5">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} prefetch={false} className="hover:underline">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-7 flex flex-col gap-5 border-t border-white/35 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold">Follow Us</h2>
            <p className="mt-1 text-sm">Find AttoLearn news and product updates.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {social.map((item) => (
              <a key={item.alt} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.alt} className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white transition hover:bg-white/10">
                <Image src={item.img} alt={item.alt} width={24} height={24} className="h-6 w-6" />
              </a>
            ))}
            <a href="mailto:info@attolearn.com" className="ml-3 text-sm hover:underline">info@attolearn.com</a>
          </div>
        </div>
        <p className="mt-7 text-center text-xs">© AttoLearn {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
