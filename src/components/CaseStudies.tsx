import Image from "next/image";
import { Section, CONTAINER_CLASS } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { LAUNCH_BREAKDOWNS, type LaunchBreakdown } from "@/content/case-studies";

function BrandIcon({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <Image
      src={src}
      alt=""
      width={18}
      height={18}
      unoptimized
      className="shrink-0"
    />
  );
}

function ViewBadge({ views }: { views?: string }) {
  if (!views) return null;
  return (
    <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold leading-none tabular-nums text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="2" y="8" width="2.2" height="6" rx="0.6" />
        <rect x="6.9" y="3" width="2.2" height="11" rx="0.6" />
        <rect x="11.8" y="6" width="2.2" height="8" rx="0.6" />
      </svg>
      {views}
    </span>
  );
}

function MediaColumn({
  breakdown,
  side,
}: {
  breakdown: LaunchBreakdown;
  side: "text-left" | "media-left";
}) {
  return (
    <div
      className={
        "relative isolate flex flex-col items-center" +
        (side === "media-left" ? " lg:flex-row-reverse" : "")
      }
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-100 border border-neutral-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <Image
          src={breakdown.mediaUrl}
          alt={breakdown.company}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center h-full w-full"
        />
        <ViewBadge views={breakdown.id === "truffle" ? "2.3M" : undefined} />
      </div>

      <div className="mt-4 flex w-full flex-col items-center justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-[13px] font-medium text-neutral-900"
          >
            {breakdown.founderName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <span className="text-sm font-semibold text-neutral-900 leading-none">
              {breakdown.founderName}
            </span>
            <p className="mt-0.5 text-xs text-neutral-500 leading-none">
              {breakdown.founderRole}
            </p>
          </div>
        </div>
        <a
          href="#book-call"
          className="inline-flex h-8 items-center justify-center rounded-full bg-neutral-100 px-4 py-2 text-xs font-medium text-neutral-800 hover:bg-neutral-200 transition-colors"
        >
          See our playbook<span aria-hidden="true"> ›</span>
        </a>
      </div>
    </div>
  );
}

function TextColumn({ breakdown }: { breakdown: LaunchBreakdown }) {
  return (
    <div className="flex flex-col gap-0">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between gap-x-4">
        <div className="flex items-center gap-2">
          <BrandIcon src={breakdown.brandIcon} />
          <span className="text-sm font-semibold text-neutral-900">
            {breakdown.company}
          </span>
        </div>
        <span className="text-sm text-neutral-400 leading-none">
          {breakdown.date}
        </span>
      </div>

      <h3 className="mt-3 text-2xl lg:text-[28px] font-semibold tracking-tight leading-[1.2] text-neutral-950">
        {breakdown.headline}
      </h3>

      <ul className="mt-5 space-y-2.5 text-sm text-neutral-600">
        {breakdown.bullets.map((bullet, i) => (
          <li key={i} className="flex items-start gap-1.5 leading-[1.5]">
            <span className="shrink-0 text-neutral-400">↳</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={breakdown.breakdownUrl}
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-medium text-white hover:bg-black transition-colors"
        >
          Read breakdown<span aria-hidden="true"> ›</span>
        </a>
        <a
          href={breakdown.launchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 px-5 py-2.5 text-xs font-medium text-neutral-900 hover:bg-neutral-200 transition-colors"
        >
          View launch 𝕏<span aria-hidden="true"> ›</span>
        </a>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <Section id="case-studies" theme="light" labelledBy="case-studies-heading">
      <div className={`${CONTAINER_CLASS} relative z-10`}>
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between mb-12">
            <div>
              <p className="text-xs font-medium tracking-wider text-neutral-500 uppercase">
                Distribution breakdowns
              </p>
              <h2
                id="case-studies-heading"
                className="mt-2 text-[clamp(30px,4vw,46px)] font-normal tracking-[-0.03em] leading-[1.08] text-neutral-950"
              >
                Case studies
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-neutral-600 max-w-[48ch]">
                The most viral tech launches, why they broke the feed, and how we
                engineer the same lift.
              </p>
            </div>
            <a
              href="#book-call"
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 px-4 py-2 text-xs font-medium text-neutral-800 hover:bg-neutral-200 transition-colors"
            >
              All breakdowns<span aria-hidden="true"> ›</span>
            </a>
          </div>
        </Reveal>

        <div className="relative z-10">
          {LAUNCH_BREAKDOWNS.map((breakdown, index) => {
            const isLast = index === LAUNCH_BREAKDOWNS.length - 1;
            return (
              <Reveal key={breakdown.id} delay={index * 60}>
                <div
                  className={`relative flex flex-col lg:flex-row gap-12 lg:gap-16 items-center border-t border-dashed border-neutral-200 pt-20 lg:pt-24 ${
                    index === 0 ? "border-t-0 pt-0" : ""
                  }`}
                >
                  {breakdown.side === "text-left" ? (
                    <>
                      <div className="lg:w-[48%] flex-shrink-0">
                        <TextColumn breakdown={breakdown} />
                      </div>
                      <div className="lg:w-[48%] flex-shrink-0">
                        <MediaColumn breakdown={breakdown} side="text-left" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="lg:w-[48%] flex-shrink-0">
                        <MediaColumn breakdown={breakdown} side="media-left" />
                      </div>
                      <div className="lg:w-[48%] flex-shrink-0">
                        <TextColumn breakdown={breakdown} />
                      </div>
                    </>
                  )}
                </div>
                {!isLast && (
                  <div className="border-t border-dashed border-neutral-200 mt-20 lg:mt-24" />
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
