import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Cpu,
  Film,
  Megaphone,
  MonitorPlay,
  PenLine,
  Presentation,
  Scissors,
  Share2,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/app/Footer";
import ClosingCta from "@/components/ClosingCta";
import { ActionButton } from "@/components/ui/ActionButton";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";
import { CASE_STUDIES, type LaunchMixIcon } from "@/content/case-studies";

const LAUNCH_MIX_ICONS: Record<LaunchMixIcon, typeof MonitorPlay> = {
  MonitorPlay,
  PenLine,
  Megaphone,
  Presentation,
  Scissors,
  Share2,
  Cpu,
  Film,
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = CASE_STUDIES.find((entry) => entry.slug === slug);
  if (!item) return { title: "Case Study | Clip Vault" };
  return {
    title: `${item.company} | Case Study | Clip Vault`,
    description: item.headline,
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = CASE_STUDIES.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-paper)] text-[#111111]">
      <Navbar />

      <main id="main-content" className="relative flex-1">
        <section
          data-theme="light"
          className="relative overflow-hidden bg-[var(--color-paper)] pt-10 pb-14 sm:pt-14 sm:pb-16"
        >
          <VerticalGuides theme="light" />
          <div className={`relative z-10 ${CONTAINER_CLASS}`}>
            <div className="max-w-[760px]">
              <div className="flex items-center gap-2 text-[13px]">
                <img
                  src={item.companyIcon}
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] shrink-0 rounded-[4px] object-cover"
                />
                <span className="font-semibold text-[#0A0A0A]">{item.company}</span>
                <span className="font-normal text-[#737373]">{item.date}</span>
              </div>

              <p className="mt-6 text-[12.5px] font-medium uppercase tracking-[0.1em] text-black/45">
                Case Study
              </p>
              <h1 className="mt-4 text-[34px] sm:text-[48px] font-medium tracking-[-0.035em] leading-[1.08] text-[#111111]">
                {item.headline}
              </h1>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-black/60">
                {item.launchMix.map((mix) => {
                  const Icon = LAUNCH_MIX_ICONS[mix.icon];
                  return (
                    <span key={mix.label} className="inline-flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-black/45" strokeWidth={1.8} aria-hidden="true" />
                      <span>{mix.label}</span>
                    </span>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <ActionButton href={item.launchUrl} variant="primary-light" external>
                  View launch
                </ActionButton>
                <ActionButton href="/case-studies" variant="secondary-light">
                  All breakdowns
                </ActionButton>
              </div>
            </div>

            <div className="mt-12 overflow-hidden rounded-[20px] bg-black/5 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
              {item.videoUrl ? (
                <video
                  src={item.videoUrl}
                  poster={item.mediaUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="block aspect-[16/9] w-full bg-black object-cover"
                />
              ) : (
                <img
                  src={item.mediaUrl}
                  alt={`${item.company} launch`}
                  className="block aspect-[16/9] w-full object-cover"
                />
              )}
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <div className="flex items-start gap-3">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-black/45" strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-black/45">
                      Distribution result
                    </p>
                    <p className="mt-2 text-[16px] leading-[1.65] text-[#333]">
                      {item.resultMetric}
                    </p>
                  </div>
                </div>

                <div id="playbook" className="mt-10 scroll-mt-28 flex items-start gap-3">
                  <Scissors className="mt-0.5 h-4 w-4 shrink-0 text-black/45" strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-black/45">
                      Our playbook
                    </p>
                    <p className="mt-2 text-[16px] leading-[1.65] text-[#333]">
                      {item.ourPlaybook}
                    </p>
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-[16px] border border-black/[0.08] bg-white p-6">
                  <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-black/45">
                    Launch reference
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#F3F3F5]">
                      <img
                        src={item.founderAvatar}
                        alt={item.founderName}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[#0A0A0A]">
                        {item.founderName}
                      </p>
                      <p className="truncate text-[13px] text-[#737373]">
                        {item.founderRole}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-[13px] leading-[1.6] text-black/55">
                    Reference launch. We study the format, hook, and distribution pattern, then build a repeatable playbook for your product.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <ClosingCta />
      </main>

      <Footer withTopDivider={false} />
    </div>
  );
}
