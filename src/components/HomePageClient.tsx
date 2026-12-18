"use client";

import Image from "next/image";
import Link from "next/link";
import HomeSample from "@/components/HomeSample";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Home,
  ReceiptText,
  Users,
} from "lucide-react";

const pathways = [
  {
    image: "/images/homepage/pathways/families.png",
    title: "Families",
    copy: "Help your child practise, progress and build confidence while you stay in control.",
    href: "/families",
    link: "For Families",
  },
  {
    image: "/images/homepage/pathways/home-schooling.png",
    title: "Home Schooling",
    copy: "Combine curriculum-aligned learning, planning, assessment and tutor support.",
    href: "/home-education",
    link: "Home Schooling",
  },
  {
    image: "/images/homepage/pathways/tutors.png",
    title: "Tutors",
    copy: "See clearer evidence, prepare before lessons and assign targeted work.",
    href: "/tutors",
    link: "Tutor Workspace",
  },
  {
    image: "/images/homepage/pathways/tuition-centres.png",
    title: "Tuition Centres",
    copy: "Bring adaptive learning, assessment and tutor coordination into one pathway.",
    href: "/tuition-centres",
    link: "For Centres",
  },
] as const;

const evidence = [
  {
    image: "/images/homepage/evidence-icons/core-understanding.png",
    title: "Core Understanding",
    copy: "Grasp of the underlying concept",
  },
  {
    image: "/images/homepage/evidence-icons/fluency.png",
    title: "Fluency",
    copy: "Speed and accuracy in action",
  },
  {
    image: "/images/homepage/evidence-icons/retention.png",
    title: "Retention",
    copy: "Remembering over time and context",
  },
  {
    image: "/images/homepage/evidence-icons/transfer.png",
    title: "Transfer",
    copy: "Applying learning in new situations",
  },
  {
    image: "/images/homepage/evidence-icons/reasoning.png",
    title: "Reasoning",
    copy: "Thinking critically and logically",
  },
  {
    image: "/images/homepage/evidence-icons/independence.png",
    title: "Independence",
    copy: "Working confidently alone",
  },
  {
    image: "/images/homepage/evidence-icons/consistency.png",
    title: "Consistency",
    copy: "Reliable performance across contexts",
  },
] as const;

const finePrint = [
  {
    image: "/images/homepage/small-print-icons/prices-local.png",
    title: "Prices are local",
    copy: "Each market is priced in its own currency, not converted from US dollars.",
  },
  {
    image: "/images/homepage/small-print-icons/cancel-any-time.png",
    title: "Cancel any time",
    copy: "Monthly plans stop at the end of the period you have paid for.",
  },
  {
    image: "/images/homepage/small-print-icons/records-stay-yours.png",
    title: "Your records stay yours",
    copy: "Learning evidence belongs to the family, including if a school or tutor relationship ends.",
  },
  {
    image: "/images/homepage/small-print-icons/invited-tutor-free.png",
    title: "One invited tutor is free",
    copy: "A tutor a parent invites is included — the tutor is never billed for that family.",
  },
] as const;

function ActionLink({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-bold transition ${outline ? "border border-[#087d83] bg-white text-[#08757b] hover:bg-teal-50" : "bg-[#f5a817] text-white hover:bg-[#de9410]"}`}
    >
      {children}
    </Link>
  );
}

function CapabilityIcon({ index }: { index: number }) {
  const Icon = [GraduationCap, CheckCircle2, ReceiptText][index] ?? GraduationCap;
  return (
    <span aria-hidden className="grid h-16 w-20 shrink-0 place-items-center rounded-xl bg-[#e8f7f2] text-[#08757b]">
      <Icon className="h-9 w-9" strokeWidth={1.8} />
    </span>
  );
}
export default function HomePageClient() {
  return (
    <main className="overflow-hidden bg-white text-[#10243d]">
      <section className="home-platform-hero relative overflow-hidden bg-[#fffdf2]">
        <div className="relative">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/homepage/home-hero-background.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center lg:object-fill"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-white/35 lg:bg-white/12" />
          <div className="site-container pointer-events-none absolute inset-0 hidden lg:block">
            <div className="absolute inset-y-0 right-6 w-[62%] max-w-190">
              <Image
                src="/images/homepage/home-hero-right.png"
                alt="AttoLearn learning dashboard with mascot"
                fill
                priority
                sizes="(min-width: 1280px) 760px, 62vw"
                className="translate-y-[6%] object-contain object-bottom"
              />
            </div>
          </div>
          <div className="site-container relative flex flex-col items-center pb-3 pt-8 lg:min-h-135 lg:flex-row lg:pt-8">
            <div className="relative z-10 w-full max-w-107.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#9edbd6] bg-white/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#08757b]">
                <Users className="h-4 w-4" /> Learning and assessment
              </span>
              <h1 className="mt-4 text-[36px] font-black leading-[1.03] tracking-[-.035em] text-[#07163f] sm:text-[40px] lg:text-[42px]">
                One connected platform for every learner.
                <span className="mt-3 block font-black text-[#168f8c]">
                  And everyone who helps them learn.
                </span>
              </h1>
              <p className="home-hero-description mt-4 max-w-105 text-[13px] font-medium leading-5 text-[#1d3150]">
                Learners get practice that adapts to their needs. Families,
                tutors and tuition centres can set goals, see progress and
                decide what to work on next.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <Link
                  href="/join"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-linear-to-r from-[#168f8c] to-[#08777c] px-6 text-sm font-extrabold text-white shadow-[0_8px_18px_rgba(8,119,124,.18)] transition hover:brightness-95"
                >
                  Choose how to start <ArrowRight className="h-4 w-4" />
                </Link>
                <ActionLink href="#sample" outline>
                  Try a sample question
                </ActionLink>
              </div>
            </div>
            <div className="relative mt-6 aspect-3/2 w-full lg:hidden">
              <Image
                src="/images/homepage/home-hero-right.png"
                alt="AttoLearn learning dashboard with mascot"
                fill
                priority
                sizes="(min-width: 640px) 90vw, 100vw"
                className="translate-y-[6%] object-contain object-bottom"
              />
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-265 px-3 pb-7 sm:px-4">
          <div className="grid gap-3 rounded-2xl border border-[#e4dccb] bg-[#fffdf4]/95 px-6 py-4 shadow-[0_8px_22px_rgba(21,91,86,.08)] sm:grid-cols-3">
            {[
              ["Foundation to Year 10", "A complete learning journey"],
              ["Maths, English and Science", "Core subjects, real progress"],
              ["7–12 minute sessions", "Focused practice, lasting results"],
            ].map(([label, copy], index) => (
              <div
                key={label}
                className="flex items-center justify-center gap-4 sm:min-h-16 sm:border-r sm:border-[#ddd8c9] sm:last:border-0"
              >
                <CapabilityIcon index={index} />
                <span className="min-w-0">
                  <b className="block text-[13px] font-black text-[#07163f]">
                    {label}
                  </b>
                  <small className="mt-1 block text-[11px] text-[#8c7db4]">
                    {copy}
                  </small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fffdf4] py-14 lg:py-16">
        <div className="site-container relative">
          <div className="text-center">
            <div className="flex items-center justify-center gap-5">
              <span className="h-1 w-9 rounded-full bg-[#f2a800]" />
              <h2 className="text-[30px] font-black tracking-[-.025em] text-[#075f68] sm:text-[38px]">
                Choose how you use AttoLearn
              </h2>
              <span className="h-1 w-9 rounded-full bg-[#f2a800]" />
            </div>
            <p className="mt-3 text-base font-medium text-slate-500">
              Start with the pathway that matches your role.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pathways.map(({ image, title, copy, href, link }) => (
              <article
                key={title}
                className="flex min-h-100 flex-col rounded-xl border border-[#ece6d8] bg-[#fffef8] p-5 shadow-[0_8px_24px_rgba(57,78,68,.07)]"
              >
                <div className="relative mx-auto h-28 w-full">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="180px"
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-4 text-xl font-black text-[#075f68]">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] font-medium leading-7 text-[#3d4548]">
                  {copy}
                </p>
                <Link
                  href={href}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-[15px] font-extrabold text-[#155d62]"
                >
                  {link} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-[#344558]">Want to recommend AttoLearn? <Link href="/affiliates" className="font-bold text-[#075f68] underline">Explore the Affiliate programme</Link>.</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="site-container">
          <div className="text-center">
            <h2 className="text-[30px] font-extrabold text-[#075f68] sm:text-[38px]">
              Learn. Assess. Manage.
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Three connected capabilities, each useful on its own and stronger
              together.
            </p>
          </div>
          <div className="mt-10">
            {[
              {
                title: "Adaptive Learning is the heart of AttoLearn",
                copy: "Short practice sessions become useful learning evidence. That evidence helps AttoLearn choose one clear, manageable next step.",
                bullets: [
                  "7–12 minute focused sessions",
                  "One clear next step",
                  "Evidence beyond right and wrong",
                  "Plain-language reasons",
                ],
                button: "Explore Adaptive Learning",
                image:
                  "/images/homepage/learn-assess-manage/adaptive-learning-tablet-v2.png",
                href: "/adaptive-learning",
                reverse: false,
              },


            ].map((item) => (
              <article
                key={item.title}
                className="content-split py-12 first:pt-0 last:pb-0"
              >
                <div
                  className={`${item.reverse ? "lg:order-2 lg:pl-4" : "lg:pr-4"}`}
                >
                  <h3 className="text-[28px] font-black leading-[1.16] tracking-[-.02em] text-[#075f68] sm:text-[32px] lg:text-[36px]">
                    {item.title}
                  </h3>
                  <p className="mt-5 max-w-125 text-[16px] font-medium leading-7 text-[#3d4650] sm:text-[17px]">
                    {item.copy}
                  </p>
                  {item.bullets.length > 0 && (
                    <ul className="mt-6 space-y-3">
                      {item.bullets.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-3 text-[15px] font-semibold text-[#283840] sm:text-[16px]"
                        >
                          <CheckCircle2
                            className="h-5 w-5 shrink-0 text-[#087f84]"
                            strokeWidth={2.6}
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={item.href}
                    className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-md bg-[#08757b] px-5 text-sm font-extrabold text-white"
                  >
                    {item.button} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div
                  className={`content-split-media relative order-2 overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(79,55,31,.08)] ${item.title === "Assessment for everyone" ? "aspect-3/2" : "aspect-630/500"} ${item.reverse ? "content-split-media-left lg:order-1" : "content-split-media-right"}`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 560px,100vw"
                    quality={100}
                    className={
                      item.title === "Assessment for everyone"
                        ? "object-contain object-center"
                        : "object-cover object-center"
                    }
                  />
                </div>
              </article>
            ))}
          </div>
          <aside className="mt-8 rounded-xl border border-[#d9ece9] bg-[#f1f8f8] p-6" aria-labelledby="home-lesson-support">
            <p className="text-xs font-bold uppercase tracking-widest text-[#08797d]">Lesson support</p>
            <h3 id="home-lesson-support" className="mt-2 text-xl font-bold text-[#075f68]">Learn the method, then practise</h3>
            <p className="mt-2 max-w-3xl text-base text-[#344558]">Open illustrated lesson explanations, work through step-by-step solved examples or watch an approved lesson video where available. Then try practice to see what to work on next.</p><Link href="/adaptive-learning#learn-first" className="mt-3 inline-block font-bold text-[#075f68] underline">Try the Learn First example →</Link>
          </aside>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              { audience: "Families & home educators", title: "Know what to practise next", points: ["Set a learning goal for your child.", "Give them practice that adapts to how they answer.", "See which skills they’ve mastered and what to revisit."], href: "/families", action: "Explore family features" },
              { audience: "Independent tutors", title: "Make the next lesson count", points: ["Assign focused practice between lessons.", "See what each learner completed and where they needed help.", "Use those results to plan the next session."], href: "/tutors", action: "Explore tutor features" },
              { audience: "Tuition centres", title: "Keep teachers and learners organised", points: ["Manage teachers and learners in one centre workspace.", "Link learners with parent or guardian approval.", "Assign practice and review results across the centre."], href: "/tuition-centres", action: "Explore centre features" },
            ].map(item => <article key={item.title} className="flex flex-col rounded-xl border border-[#d9ece9] bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#08797d]">{item.audience}</p><h3 className="mt-2 text-lg font-bold text-[#075f68]">{item.title}</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#344558]">{item.points.map(point => <li key={point}>{point}</li>)}</ul><Link href={item.href} className="mt-auto pt-5 text-sm font-bold text-[#075f68] underline">{item.action}</Link></article>)}
          </div>
          <figure className="mt-6 rounded-xl border border-[#d9ece9] bg-[#f8fbfb] p-5"><figcaption><p className="text-xs font-bold uppercase tracking-wide text-[#08797d]">Example progress summary</p><strong className="mt-1 block text-lg text-[#075f68]">From a result to a next step</strong><p className="text-sm text-[#344558]">Illustrative demo data, not an actual learner record.</p></figcaption><dl className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-lg bg-white p-3"><dt className="text-sm font-semibold">Skill understood</dt><dd className="mt-1 text-sm">Recognise equivalent fractions</dd></div><div className="rounded-lg bg-white p-3"><dt className="text-sm font-semibold">Suggested next practice</dt><dd className="mt-1 text-sm">Compare fractions with different denominators</dd></div></dl></figure>
        </div>
      </section>

      <HomeSample />

      <section className="bg-[linear-gradient(180deg,#fff_0%,#fbfffe_100%)] py-16 lg:py-20">
        <div className="site-container">
          <div className="mx-auto max-w-7xl text-center">
            <h2 className="evidence-heading whitespace-nowrap text-[22px] font-black leading-[1.12] tracking-[-.025em] text-[#075f68] sm:text-[28px] lg:text-[32px]">
              Learning is not a single score. Learning is a pattern of evidence.
            </h2>
            <p className="mx-auto mt-5 max-w-4xl text-[16px] font-medium leading-7 text-slate-600 sm:text-[17px]">
              A child can get the same answer right for very different reasons.
              AttoLearn looks at the same skill seven ways, so what you see
              reflects understanding rather than a tally of ticks.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {evidence.map(({ image, title, copy }) => (
              <article
                key={title}
                className="flex min-h-72 flex-col rounded-xl border border-[#eee7da] bg-[#fffef8] p-4 text-center shadow-[0_7px_22px_rgba(63,81,69,.06)]"
              >
                <div className="relative mx-auto h-28 w-28">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-4 text-[17px] font-black leading-5 text-[#075f68]">
                  {title}
                </h3>
                <p className="mt-3 text-[14px] font-medium leading-6 text-[#596067]">
                  {copy}
                </p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-7 flex max-w-4xl flex-col items-center gap-4 rounded-xl border-l-4 border-[#f0a01a] bg-[#fff8e8] px-5 py-4 sm:flex-row">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f5a817] text-white">
              <GraduationCap className="h-7 w-7" />
            </span>
            <p className="text-sm leading-6 text-slate-700">
              <b>Mastery</b> is what a learner appears to know.{" "}
              <b>Evidence Confidence</b> is how reliable that picture is right
              now — the strength of the evidence, not the child’s self-belief.
            </p>
          </div>
          <div className="mt-6 text-center">
            <ActionLink href="/why-attolearn">
              Read Our Learning Philosophy <ArrowRight className="h-4 w-4" />
            </ActionLink>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="site-container">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-[#075f68]">
              Start with the AttoLearn pathway that fits you
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Different starting points. One connected platform.
            </p>
          </div>
          <div className="mx-auto mt-8 grid max-w-4xl gap-5 md:grid-cols-2">
            {[
              [
                "/images/homepage/pathway-photos/families.png",
                "Families",
                "Start with one child and explore adaptive learning at home.",
                "/families",
                Home,
              ],
              [
                "/images/homepage/pathway-photos/tutors-centres.png",
                "Tutors & Centres",
                "Explore support across your teaching practice.",
                "/tutors",
                Building2,
              ],
            ].map(([src, title, copy, href, Icon]) => {
              const I = Icon as typeof Home;
              return (
                <Link
                  key={String(title)}
                  href={String(href)}
                  className="group relative min-h-56 overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(15,74,75,.10)]"
                >
                  <Image
                    src={String(src)}
                    alt=""
                    fill
                    sizes="(min-width:768px) 33vw,100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-[#064f56]/96" />
                  <div className="absolute inset-x-0 bottom-0 flex min-h-24 items-center gap-4 px-5 py-4 text-white">
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#fffdf4] text-[#168f8c]">
                      <I className="h-9 w-9" strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="text-[18px] font-black">
                        {String(title)}
                      </h3>
                      <p className="mt-1 max-w-70 text-[14px] font-medium leading-5 text-white/90">
                        {String(copy)}
                      </p>
                    </div>
                    <span className="ml-auto grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#168f8c]">
                      <ArrowRight className="h-6 w-6" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10" aria-label="Download and help"><div className="site-container grid gap-5 md:grid-cols-2"><Link href="/download-the-app" className="rounded-xl border border-[#d9ece9] bg-[#f1f8f8] p-6 text-[#075f68] hover:bg-[#e8f7f2]"><h2 className="text-xl font-bold">Download the App →</h2><p className="mt-2 text-base text-[#344558]">Find the app for your phone or continue on web.</p></Link><Link href="/faq" className="rounded-xl border border-[#d9ece9] bg-[#f1f8f8] p-6 text-[#075f68] hover:bg-[#e8f7f2]"><h2 className="text-xl font-bold">Browse the FAQ →</h2><p className="mt-2 text-base text-[#344558]">Find answers for your role without signing in.</p></Link></div></section>

      <section className="bg-[#fbfcff] py-16">
        <div className="site-container">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.12em] text-[#ee8b00]">
              The small print, said plainly
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold text-[#075f68] sm:text-[38px]">
              Things worth knowing before you pay
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {finePrint.map(({ image, title, copy }) => (
              <article
                key={title}
                className="flex min-h-60 flex-col rounded-xl border border-[#eee7da] bg-[#fffef8] p-5 shadow-[0_7px_22px_rgba(63,81,69,.06)]"
              >
                <div className="relative h-20 w-20">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-4 text-[18px] font-black text-[#075f68]">
                  {title}
                </h3>
                <p className="mt-3 text-[14px] font-medium leading-6 text-[#596067]">
                  {copy}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-5 flex flex-col items-center gap-5 rounded-xl border-2 border-dashed border-[#f0a01a] bg-[#fff9ef] px-6 py-5 sm:flex-row">
            <span className="grid h-18 w-18 shrink-0 place-items-center rounded-xl bg-white text-[#ee8b00]">
              <ReceiptText className="h-11 w-11" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-[#075f68]">On tax</h3>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Whether the figures shown include GST or VAT determines the
                final amount you pay, and consumer price display rules differ by
                market.
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase text-[#ee8b00]">
                Tax-inclusive vs tax-exclusive display to be confirmed per
                market before these prices go live.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden text-white">
        <Image
          src="/images/homepage/pre-footer/home-start-free-banner.png"
          alt="Family learning together at home"
          fill
          sizes="100vw"
          quality={100}
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#075f68]/82" />
        <div className="site-container relative flex min-h-64 flex-col items-center justify-center py-12 text-center">
          <h2 className="text-[34px] font-black leading-tight tracking-[-.02em] sm:text-[42px]">
            Start free, decide later
          </h2>
          <p className="mt-3 max-w-2xl text-[16px] font-medium text-white/90 sm:text-[17px]">
            No card to try it. Move to a paid plan when it&apos;s earning its
            place.
          </p>
          <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/join"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#f6a914] px-9 text-[16px] font-extrabold text-white shadow-[0_8px_20px_rgba(0,0,0,.15)] transition hover:bg-[#df970d]"
            >
              Start Free
            </Link>
            <Link
              href="/faq"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/80 bg-[#075f68]/25 px-9 text-[16px] font-extrabold text-white transition hover:bg-white/10"
            >
              Find an answer
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}


