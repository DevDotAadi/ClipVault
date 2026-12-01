"use client";

import { COMPARISON_COLUMNS } from "@/content/playbooks";
import { HorizontalDivider, Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export default function Comparison() {
  return (
    <Section theme="light" labelledBy="comparison-heading" withTopDivider>
      <Reveal>
        <div className="max-w-[36rem]">
          <p className="text-[14px] font-medium tracking-[-0.01em] text-[var(--color-muted-light)]">
            Why Clip Vault
          </p>
          <h2
            id="comparison-heading"
            className="mt-3 text-[clamp(32px,4.5vw,56px)] font-normal tracking-[-0.03em] leading-[1.06] text-[var(--color-dark-text)]"
          >
            Built for product launches, not retainers.
          </h2>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <div className="relative mt-12">
          <HorizontalDivider theme="light" contained={false} />
          <div
            aria-hidden="true"
            className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 left-0 z-10"
          />
          <div
            aria-hidden="true"
            className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 right-0 z-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-3">
            {COMPARISON_COLUMNS.map((col, idx) => (
              <div
                key={col.title}
                className={`relative flex flex-col justify-between p-7 sm:p-8 ${
                  col.highlighted ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[var(--color-dark-text)]">
                      {col.title}
                    </h3>
                    {col.highlighted && (
                      <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
                    )}
                  </div>
                  <p className="mt-1.5 text-[14px] text-[var(--color-muted-light)]">
                    {col.subtitle}
                  </p>

                  <ul className="mt-6 flex flex-col gap-3">
                    {col.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-[var(--color-dark-text)]"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            col.highlighted ? "bg-[#FF5A1F]" : "bg-black/25"
                          }`}
                        />
                        <span
                          className={
                            col.highlighted
                              ? "text-[var(--color-dark-text)]"
                              : "text-[var(--color-muted-light)]"
                          }
                        >
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {idx < COMPARISON_COLUMNS.length - 1 && (
                  <>
                    <div
                      aria-hidden="true"
                      className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 right-0 hidden md:block"
                    />
                    <div
                      aria-hidden="true"
                      className="rail-h rail-h--light pointer-events-none absolute right-0 bottom-0 left-0 md:hidden"
                    />
                  </>
                )}
              </div>
            ))}
          </div>

          <HorizontalDivider theme="light" contained={false} />
        </div>
      </Reveal>
    </Section>
  );
}
