"use client";

import { BOOKING_URL, PLATFORMS } from "@/config/site";
import { PLAYBOOKS, type PlaybookItem } from "@/content/playbooks";
import {
  HorizontalDivider,
  Section,
} from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

function SprintPreview() {
  const days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"];
  return (
    <div className="flex h-full w-full flex-col justify-between gap-4 p-5 sm:p-8">
      <div className="flex items-center justify-between text-[12px] text-[var(--color-muted-light)]">
        <span className="font-medium text-[var(--color-dark-text)]">
          Launch week wave
        </span>
        <span>Illustrative schedule</span>
      </div>

      <div className="my-auto grid grid-cols-5 gap-1.5 sm:gap-2.5">
        {days.map((day, idx) => (
          <div
            key={day}
            className="flex flex-col justify-between rounded-[10px] border border-[var(--color-line-light)] bg-[#FAFAFA] p-2 sm:p-2.5 h-[88px] sm:h-[112px]"
          >
            <span className="text-[11px] font-medium text-[var(--color-muted-light)]">
              {day}
            </span>
            <div className="flex flex-col gap-1.5">
              <span
                className="h-2 w-full rounded-full"
                style={{
                  backgroundColor: idx === 0 ? "#FF5A1F" : "rgba(0,0,0,0.14)",
                }}
              />
              <span className="h-2 w-3/4 rounded-full bg-black/10" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-black/8 pt-3 text-[11px] text-[var(--color-muted-light)]">
        <span>1 source video</span>
        <span>Distributed across {PLATFORMS.length} platforms</span>
      </div>
    </div>
  );
}

function MatrixPreview() {
  const rows = [
    { label: "Hook A", note: "Problem statement" },
    { label: "Hook B", note: "Live product demo" },
    { label: "Hook C", note: "Founder insight" },
  ];
  return (
    <div className="flex h-full w-full flex-col justify-between gap-4 p-5 sm:p-8">
      <div className="flex items-center justify-between text-[12px] text-[var(--color-muted-light)]">
        <span className="font-medium text-[var(--color-dark-text)]">
          Clip breakdown
        </span>
        <span>Hook + caption pass</span>
      </div>

      <div className="my-auto flex flex-col gap-2.5">
        {rows.map((row, idx) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-[10px] border border-[var(--color-line-light)] bg-[#FAFAFA] px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: idx === 0 ? "#FF5A1F" : "rgba(0,0,0,0.2)",
                }}
              />
              <span className="text-[13px] font-medium text-[var(--color-dark-text)]">
                {row.label}
              </span>
            </div>
            <span className="text-[12px] text-[var(--color-muted-light)]">
              {row.note}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-black/8 pt-3 text-[11px] text-[var(--color-muted-light)]">
        <span>Captioned &amp; paced</span>
        <span>Ready for the feed</span>
      </div>
    </div>
  );
}

function SyncPreview() {
  const stages = [
    { step: "Build", owner: "Beyond Search", active: false },
    { step: "Capture", owner: "Demos & milestones", active: false },
    { step: "Distribute", owner: "Clip Vault", active: true },
  ];
  return (
    <div className="flex h-full w-full flex-col justify-between gap-4 p-5 sm:p-8">
      <div className="flex items-center justify-between text-[12px] text-[var(--color-muted-light)]">
        <span className="font-medium text-[var(--color-dark-text)]">
          Build-to-launch pipeline
        </span>
        <span>Beyond Search + Clip Vault</span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-3">
        {stages.map((s) => (
          <div
            key={s.step}
            className={`flex flex-col justify-between rounded-[12px] border p-3.5 h-[112px] ${
              s.active
                ? "border-[#FF5A1F] bg-[#FF5A1F]/[0.04]"
                : "border-[var(--color-line-light)] bg-[#FAFAFA]"
            }`}
          >
            <span
              className={`text-[12px] font-medium ${
                s.active ? "text-[#FF5A1F]" : "text-[var(--color-muted-light)]"
              }`}
            >
              {s.step}
            </span>
            <span className="text-[13px] font-medium text-[var(--color-dark-text)]">
              {s.owner}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-black/8 pt-3 text-[11px] text-[var(--color-muted-light)]">
        <span>Planned during the build</span>
        <span>Launches on day one</span>
      </div>
    </div>
  );
}

function PlaybookVisual({ type }: { type: PlaybookItem["visualType"] }) {
  switch (type) {
    case "sprint":
      return <SprintPreview />;
    case "matrix":
      return <MatrixPreview />;
    case "sync":
      return <SyncPreview />;
  }
}

export default function Playbooks() {
  return (
    <Section id="playbooks" theme="light" labelledBy="playbooks-heading">
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[14px] font-medium tracking-[-0.01em] text-[var(--color-muted-light)]">
              Playbooks
            </p>
            <h2
              id="playbooks-heading"
              className="mt-2 text-[clamp(32px,4.5vw,56px)] font-normal tracking-[-0.03em] leading-[1.06] text-[var(--color-dark-text)]"
            >
              How launches ship
            </h2>
            <p className="mt-3 max-w-[34rem] text-[18px] font-normal leading-[1.6] text-[var(--color-muted-light)]">
              Structured workflows for launch week, ongoing founder content, and
              Beyond Search builds.
            </p>
          </div>

          <Button href={BOOKING_URL} variant="dark" size="md" external>
            Book a call
          </Button>
        </div>
      </Reveal>

      <div className="mt-14 flex flex-col">
        {PLAYBOOKS.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 60}>
            <HorizontalDivider theme="light" contained={false} />
            <div className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Left column */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 text-[13px] text-[var(--color-muted-light)]">
                  <span className="font-medium text-[var(--color-dark-text)]">
                    {item.tag}
                  </span>
                  <span>{item.cadence}</span>
                </div>

                <h3 className="mt-4 text-[26px] sm:text-[30px] font-normal tracking-[-0.025em] leading-[1.15] text-[var(--color-dark-text)]">
                  {item.title}
                </h3>

                <ul className="mt-6 flex flex-col gap-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-[var(--color-muted-light)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-black/40 select-none"
                      >
                        ↳
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href={BOOKING_URL} variant="dark" size="sm" external>
                    Book a call
                  </Button>
                  <a
                    href="#how-it-works"
                    className="inline-flex h-9 items-center rounded-full border border-black/15 bg-white px-4 text-[13px] font-medium text-[var(--color-dark-text)] transition-colors duration-150 hover:bg-[#F3F3F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                  >
                    See workflow
                  </a>
                </div>
              </div>

              {/* Right column: 16:9 visual card + footer caption */}
              <div className="lg:col-span-7">
                <div className="min-h-[240px] sm:min-h-0 sm:aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-[var(--color-line-light)] bg-white">
                  <PlaybookVisual type={item.visualType} />
                </div>
                <div className="mt-3.5 flex items-center justify-between px-1">
                  <div>
                    <p className="text-[14px] font-medium text-[var(--color-dark-text)]">
                      {item.captionTitle}
                    </p>
                    <p className="text-[12px] text-[var(--color-muted-light)]">
                      {item.captionSubtitle}
                    </p>
                  </div>
                  <span className="rounded-full border border-black/12 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[var(--color-muted-light)]">
                    Illustrative workflow
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
