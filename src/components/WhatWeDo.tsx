"use client";

import { SERVICES, CROSS_SELL } from "@/content/services";
import { PLATFORMS } from "@/config/site";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

function FilmStripIllustration() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center justify-center gap-2 px-4 w-full"
    >
      {/* Top sprocket dots */}
      <div className="flex items-center justify-between w-full max-w-[240px] px-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="h-1 w-1 rounded-full bg-black/15"
          />
        ))}
      </div>

      {/* 6 rounded frames */}
      <div className="grid grid-cols-6 gap-1.5 w-full max-w-[240px]">
        {[1, 2, 3, 4, 5, 6].map((frame) => {
          const isPicked = frame >= 2 && frame <= 4;
          return (
            <div
              key={frame}
              className={`h-[52px] rounded-[7px] border bg-white transition-colors ${
                isPicked
                  ? "border-[1.5px] border-[#FF5A1F] shadow-[0_0_0_2px_rgba(255,90,31,0.08)]"
                  : "border-[#E6E6E6]"
              }`}
            >
              <div className="flex h-full flex-col justify-between p-1.5">
                <div
                  className={`h-1 w-3/4 rounded-full ${
                    isPicked ? "bg-[#FF5A1F]/40" : "bg-black/10"
                  }`}
                />
                <div
                  className={`h-1 w-1/2 rounded-full ${
                    isPicked ? "bg-[#FF5A1F]/25" : "bg-black/10"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom sprocket dots */}
      <div className="flex items-center justify-between w-full max-w-[240px] px-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="h-1 w-1 rounded-full bg-black/15"
          />
        ))}
      </div>
    </div>
  );
}

function PlatformTilesIllustration() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-wrap items-center justify-center gap-2 w-full max-w-[240px]"
    >
      {PLATFORMS.map((label, i) => (
        <div
          key={label}
          className="relative flex items-center justify-center rounded-[10px] border border-[#E6E6E6] bg-white px-3 py-2 text-center"
        >
          <span className="text-[11px] font-medium tracking-[-0.01em] text-[#111111]">
            {label}
          </span>
          {i === 0 && (
            <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
          )}
        </div>
      ))}
    </div>
  );
}

function PhoneClipIllustration() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center justify-center"
    >
      <div className="relative flex h-[112px] w-[68px] flex-col items-center justify-between rounded-[14px] border border-[#E6E6E6] bg-white p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
        <div className="h-1 w-5 rounded-full bg-black/15" />

        {/* Play triangle */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F3]">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
          >
            <path d="M3 2.25L9.75 6L3 9.75V2.25Z" fill="#FF5A1F" />
          </svg>
        </div>

        {/* Two short caption bars */}
        <div className="flex w-full flex-col items-center gap-1">
          <div className="h-1.5 w-10 rounded-full bg-[#111111]/75" />
          <div className="h-1.5 w-7 rounded-full bg-black/20" />
        </div>
      </div>
    </div>
  );
}

const IllustrationMap: Record<string, React.ReactNode> = {
  clips: <FilmStripIllustration />,
  platforms: <PlatformTilesIllustration />,
  phone: <PhoneClipIllustration />,
};

export default function WhatWeDo() {
  return (
    <Section
      id="what-we-do"
      theme="light"
      labelledBy="what-we-do-heading"
      withScrollMargin
      withTopDivider
    >
      <Reveal>
        <div className="max-w-[38rem]">
          <p className="text-[14px] font-medium tracking-[-0.01em] text-[var(--color-muted-light)]">
            What we do
          </p>
          <h2
            id="what-we-do-heading"
            className="mt-3 text-[clamp(32px,4.5vw,56px)] font-normal tracking-[-0.03em] leading-[1.06] text-[var(--color-dark-text)]"
          >
            Distribution for products worth launching.
          </h2>
          <p className="mt-4 max-w-[36rem] text-[18px] font-normal leading-[1.6] text-[var(--color-muted-light)]">
            Clip Vault turns your footage into short-form clips and gets them
            posted where people scroll.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICES.map((service, index) => (
          <Reveal key={service.title} delay={index * 60}>
            <div className="flex h-full flex-col rounded-[20px] border border-[var(--color-line-light)] bg-white p-6">
              <div className="flex h-[160px] w-full items-center justify-center rounded-[14px] bg-[#F3F3F3] px-4">
                {IllustrationMap[service.illustration]}
              </div>
              <h3 className="mt-6 text-[22px] md:text-[24px] font-medium tracking-[-0.025em] leading-[1.15] text-[var(--color-dark-text)]">
                {service.title}
              </h3>
              <p className="mt-3 text-[16px] md:text-[18px] font-normal leading-[1.6] text-[var(--color-muted-light)]">
                {service.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-8 flex flex-col gap-4 rounded-[20px] border border-[var(--color-line-light)] bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-[16px] font-normal leading-[1.5] text-[var(--color-dark-text)]">
            {CROSS_SELL.title}{" "}
            <span className="text-[var(--color-muted-light)]">
              {CROSS_SELL.body}
            </span>
          </p>
          <a
            href={CROSS_SELL.linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium text-[var(--color-dark-text)] transition-colors duration-150 hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
          >
            {CROSS_SELL.linkText}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
