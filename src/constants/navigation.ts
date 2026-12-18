export type NavItem =
  | { label: string; href: string }
  | {
      label: string;
      children: {
        label: string;
        href: string;
        disabled?: boolean;
      }[];
    };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Who it’s for",
    children: [
      { label: "Learners", href: "/learners" },
      { label: "Families", href: "/families" },
      { label: "Find a Tutor", href: "/find-a-tutor" },
      { label: "Home Schooling", href: "/home-education" },
      { label: "Independent Tutors", href: "/tutors" },
      { label: "Tuition Centres", href: "/tuition-centres" },
      { label: "Affiliates", href: "/affiliates" },
    ],
  },
  {
    label: "Why AttoLearn",
    children: [
      { label: "Learning Philosophy", href: "/why-attolearn" },
      { label: "Assessment & Paper Generator", href: "/paper-generator" },
      { label: "Curriculum Coverage", href: "/curriculum-coverage" },
    ],
  },
  { label: "Adaptive Learning", href: "/adaptive-learning" },
  { label: "Pricing", href: "/pricing" },
  { label: "Download the App", href: "/download-the-app" },
  {
    label: "Company",
    children: [
      { label: "About", href: "/about" },
      { label: "Partners", href: "/partners" },
      { label: "Team", href: "/team" },
      { label: "Learning Philosophy", href: "/why-attolearn" },
    ],
  },
  {
    label: "Help",
    children: [
      { label: "FAQ", href: "/faq" },
      { label: "Start Here", href: "/start-here" },
      { label: "Safety & Trust", href: "/safety-and-trust" },
      { label: "Contact & Locations", href: "/contact" },
    ],
  },
];
