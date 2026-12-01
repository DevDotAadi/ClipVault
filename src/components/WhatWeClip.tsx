"use client";

import { CLIP_FORMATS } from "@/content/playbooks";
import { HorizontalDivider, Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export default function WhatWeClip() {
  return (
    <Section theme="light" labelledBy="what-we-clip-heading">
      <Reveal>
        <p
          id="what-we-clip-heading"
          className="text-center text-[15px] font-normal tracking-[-0.01em] text-[var(--color-muted-light)]"
        >
          Everything we turn into clips
        </p>
      </Reveal>

      <Reveal delay={60}>
        <div className="relative mt-10">
          <HorizontalDivider theme="light" contained={false} />
          <div
            aria-hidden="true"
            className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 left-0 z-10"
          />
          <div
            aria-hidden="true"
            className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 right-0 z-10"
          />

          <div className="grid grid-cols-2 md:grid-cols-5">
            {CLIP_FORMATS.map((item, i) => {
              const isLastMobileCol = i % 2 === 1;
              const isLastDesktopCol = i % 5 === 4;
              const isLastDesktopRow = i >= 5;
              const isLastMobileRow = i >= 8;

              return (
                <div
                  key={item.title}
                  className="group relative flex min-h-[144px] flex-col items-center justify-center bg-white px-4 py-6 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-xl bg-[#F2F2F2]/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <span className="relative z-10 text-[11px] font-medium tabular-nums text-black/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative z-10 mt-2 text-[15px] font-medium tracking-[-0.015em] text-[var(--color-dark-text)]">
                    {item.title}
                  </span>
                  <span className="relative z-10 mt-1 text-[12px] font-normal text-[var(--color-muted-light)]">
                    {item.subtitle}
                  </span>

                  {/* Right vertical segmented rail */}
                  {!isLastMobileCol && (
                    <div
                      aria-hidden="true"
                      className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 right-0 md:hidden"
                    />
                  )}
                  {!isLastDesktopCol && (
                    <div
                      aria-hidden="true"
                      className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 right-0 hidden md:block"
                    />
                  )}

                  {/* Bottom horizontal segmented rail */}
                  {!isLastMobileRow && (
                    <div
                      aria-hidden="true"
                      className="rail-h rail-h--light pointer-events-none absolute right-0 bottom-0 left-0 md:hidden"
                    />
                  )}
                  {!isLastDesktopRow && (
                    <div
                      aria-hidden="true"
                      className="rail-h rail-h--light pointer-events-none absolute right-0 bottom-0 left-0 hidden md:block"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <HorizontalDivider theme="light" contained={false} />
        </div>
      </Reveal>
    </Section>
  );
}
