import Navbar from "@/components/Navbar";
import { ActionButton } from "@/components/ui/ActionButton";
import {
  CONTAINER_CLASS,
  HorizontalDivider,
  Section,
  VerticalGuides,
} from "@/components/Section";
import ClosingCta from "@/components/ClosingCta";
import Footer from "@/app/Footer";
import { BOOKING_URL } from "@/config/site";

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceStat {
  value: string;
  label: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServicePageData {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  ctaLabel?: string;
  featuresTitle: string;
  featuresSubtitle: string;
  features: [ServiceFeature, ServiceFeature, ServiceFeature, ServiceFeature];
  stats: [ServiceStat, ServiceStat, ServiceStat];
  stepsTitle: string;
  steps: [ServiceStep, ServiceStep, ServiceStep];
}

export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar />

      <main id="main-content" className="relative flex-1">
        {/* 1. Dark Hero Band */}
        <section
          data-theme="dark"
          className="relative overflow-hidden bg-black text-white pt-32 pb-20 sm:pt-40 sm:pb-28"
        >
          <VerticalGuides theme="dark" />
          <div className={`relative z-10 ${CONTAINER_CLASS}`}>
            <p className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-white/50">
              Services / {data.eyebrow}
            </p>
            <h1 className="mt-4 max-w-[780px] text-[40px] sm:text-[56px] font-medium tracking-[-0.035em] leading-[1.06] text-white">
              {data.headlineLine1}
              <br />
              {data.headlineLine2}
            </h1>
            <p className="mt-5 max-w-[560px] text-[16px] sm:text-[18px] leading-[1.55] text-white/65">
              {data.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ActionButton href={BOOKING_URL} variant="primary-dark" external>
                {data.ctaLabel ?? "Book a call"}
              </ActionButton>
              <ActionButton href="#whats-included" variant="secondary-dark">
                What&apos;s included
              </ActionButton>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 z-10">
            <HorizontalDivider theme="dark" />
          </div>
        </section>

        {/* 2. What's Included Grid */}
        <Section
          id="whats-included"
          theme="light"
          className="py-20 sm:py-24"
        >
          <div className="max-w-[560px]">
            <h2 className="text-[30px] sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
              {data.featuresTitle}
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.55] text-black/60">
              {data.featuresSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.features.map((feature, idx) => (
              <div
                key={feature.title}
                className="rounded-[14px] border border-dashed border-black/15 bg-white p-7 sm:p-8"
              >
                <span className="text-[12px] font-medium tabular-nums tracking-[0.06em] text-black/40">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#111111]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-black/65">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* 3. Output & Cadence Strip */}
        <Section theme="light" withTopDivider className="py-16 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-dashed divide-black/15 rounded-[14px] border border-dashed border-black/15 bg-white">
            {data.stats.map((stat) => (
              <div key={stat.label} className="px-7 py-8 sm:px-8 sm:py-9">
                <div className="text-[36px] sm:text-[44px] font-medium tracking-[-0.035em] leading-none tabular-nums text-[#111111]">
                  {stat.value}
                </div>
                <p className="mt-2.5 text-[13.5px] font-medium text-black/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* 4. Compact 3-Step Flow */}
        <Section theme="light" withTopDivider className="py-20 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-[30px] sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
              {data.stepsTitle}
            </h2>
            <ActionButton href={BOOKING_URL} variant="secondary-light" external>
              Book a call
            </ActionButton>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.steps.map((item) => (
              <div
                key={item.step}
                className="rounded-[14px] border border-dashed border-black/15 bg-black/[0.015] p-7"
              >
                <span className="inline-flex h-7 items-center rounded-full border border-black/12 bg-white px-2.5 text-[11.5px] font-medium tabular-nums text-black/60">
                  {item.step}
                </span>
                <h3 className="mt-4 text-[18px] font-medium tracking-[-0.015em] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-black/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* 5. Closing CTA */}
        <ClosingCta />
      </main>

      <Footer withTopDivider={false} />
    </div>
  );
}
