import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { ActionButton } from "@/components/ui/ActionButton";
import { CONTAINER_CLASS, Section } from "@/components/Section";
import ClosingCta from "@/components/ClosingCta";
import Footer from "@/app/Footer";
import { BEYOND_SEARCH_URL, BOOKING_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "About | Clip Vault",
  description:
    "Clip Vault is the short-form distribution arm of The Beyond Search, turning launch films, demos, and founder Looms into native reach.",
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Native, never recycled",
    description:
      "Every cut is framed, paced, and captioned for the exact feed it lands on.",
  },
  {
    number: "02",
    title: "Speed over bloat",
    description:
      "48h turnaround from raw footage to ready to publish clips with 0h founder editing.",
  },
  {
    number: "03",
    title: "Built by The Beyond Search",
    description:
      "Backed by the team building AI search and distribution systems for modern startups.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar />

      <main id="main-content" className="relative flex-1">
        {/* 1. Dark Hero Band (no vertical rails) */}
        <section
          data-theme="dark"
          className="relative overflow-hidden bg-black text-white pt-36 pb-20 sm:pt-44 sm:pb-28"
        >
          <div className={`relative z-10 ${CONTAINER_CLASS}`}>
            <p className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-white/50">
              About Clip Vault
            </p>
            <h1 className="mt-4 max-w-[780px] text-[38px] sm:text-[56px] font-medium tracking-[-0.035em] leading-[1.06] text-white">
              Built for startups that ship faster than they market.
            </h1>
            <p className="mt-5 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.55] text-white/65">
              Clip Vault is the short-form distribution arm of{" "}
              <a
                href={BEYOND_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                The Beyond Search
              </a>
              , turning launch films, demos, and founder Looms into native reach
              across X, Reels, Shorts, TikTok, and LinkedIn.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ActionButton href={BOOKING_URL} variant="primary-dark" external>
                Book a call
              </ActionButton>
            </div>
          </div>
        </section>

        {/* 2. Why We Exist / Philosophy (Light, with outer vertical dashed rails) */}
        <Section theme="light" className="py-20 sm:py-28">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <p className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-black/45">
                Why we exist
              </p>
              <h2 className="mt-3 text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111111]">
                Great products die in quiet feeds.
              </h2>
            </div>

            <div className="flex flex-col gap-6 text-[16px] sm:text-[17px] leading-[1.65] text-black/70">
              <p>
                Shipping great software used to be the hard part. Today, product
                velocity is table stakes, distribution is the moat. Too many
                launch films, customer demos, and sharp founder insights get
                posted once, seen for twelve hours, and buried forever.
              </p>
              <p>
                Founders and product engineers shouldn&apos;t burn evenings in
                Premiere slicing aspect ratios, writing hooks, or guessing what
                performs on Reels versus X. Your job is building the product and
                talking to users.
              </p>
              <p>
                Clip Vault runs native multi-platform distribution end-to-end in
                48 hours: we take your raw launch footage, podcasts, or Looms,
                cut them specifically for each algorithm, and ship consistent
                organic reach across every feed your buyers actually scroll.
              </p>
            </div>
          </div>
        </Section>

        {/* 3. How We Operate: 3 Core Principles (Light, dashed grid) */}
        <Section theme="light" withTopDivider className="py-20 sm:py-24">
          <div className="max-w-[540px]">
            <p className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-black/45">
              How we operate
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
              Three rules behind every clip we ship.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dashed divide-black/15 rounded-[14px] border border-dashed border-black/15 bg-white">
            {PRINCIPLES.map((item) => (
              <div key={item.number} className="p-7 sm:p-8">
                <span className="text-[12px] font-medium tabular-nums tracking-[0.06em] text-black/40">
                  {item.number}
                </span>
                <h3 className="mt-3 text-[19px] font-medium tracking-[-0.02em] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-black/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* 4. Closing Moon CTA */}
        <ClosingCta />
      </main>

      <Footer withTopDivider={false} />
    </div>
  );
}
