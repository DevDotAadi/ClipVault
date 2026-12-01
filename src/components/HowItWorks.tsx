"use client";

import { useEffect, useRef, useState } from "react";
import { STEPS } from "@/content/how-it-works";
import { PLATFORMS } from "@/config/site";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";

function DropZoneVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    if (!active) {
      const reset = setTimeout(() => setCompleted(false), 0);
      return () => clearTimeout(reset);
    }
    const t = setTimeout(() => setCompleted(true), 1400);
    return () => clearTimeout(t);
  }, [active, reducedMotion]);

  const done = reducedMotion || (active && completed);

  const progressWidth = reducedMotion ? "100%" : active ? "100%" : "0%";

  return (
    <div className="flex w-full max-w-[440px] flex-col gap-3.5">
      <div className="flex h-[116px] flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-white/20 bg-white/[0.02] px-4 text-center">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-white/50"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <p className="text-[14px] font-medium text-white/80">
          Drop footage or paste a link
        </p>
      </div>

      {/* Active upload row */}
      <div className="flex items-center justify-between gap-3 rounded-[12px] border border-white/15 bg-white/[0.04] px-4 py-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center justify-between gap-2 text-[13px]">
            <span className="truncate font-medium text-white">
              launch-demo.mp4
            </span>
            <span className="shrink-0 text-[12px] text-white/50">142 MB</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#FF5A1F]"
              style={{
                width: progressWidth,
                transition: reducedMotion ? "none" : "width 1400ms ease-out",
              }}
            />
          </div>
        </div>
        <div
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-opacity duration-200 ${done ? "opacity-100 bg-[#FF5A1F]/15 text-[#FF5A1F]" : "opacity-0"
            }`}
          aria-hidden="true"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      </div>

      {/* Queued dim rows */}
      {[
        { name: "founder-interview.mov", size: "318 MB" },
        { name: "podcast-episode.wav", size: "86 MB" },
      ].map((file) => (
        <div
          key={file.name}
          className="flex items-center justify-between rounded-[12px] border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 opacity-45"
        >
          <span className="truncate text-[13px] text-white/80">
            {file.name}
          </span>
          <span className="text-[12px] text-white/45">{file.size}</span>
        </div>
      ))}
    </div>
  );
}

const WAVEFORM_HEIGHTS = Array.from({ length: 60 }, (_, i) =>
  Math.round(18 + ((Math.sin(i * 0.65) + 1) * 14) + ((i * 17) % 15))
);

function TimelineVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const show = reducedMotion || active;
  const durations = ["0:24", "0:31", "0:18"];

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-5">
      {/* Waveform track */}
      <div className="relative h-[74px] w-full overflow-hidden rounded-[12px] border border-white/12 bg-white/[0.03] px-3 py-2">
        {/* Highlighted segments */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[14%] w-[16%] bg-[#FF5A1F]/20 border-x border-[#FF5A1F]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[44%] w-[18%] bg-[#FF5A1F]/20 border-x border-[#FF5A1F]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[73%] w-[14%] bg-[#FF5A1F]/20 border-x border-[#FF5A1F]/40"
        />

        {/* 60 waveform bars */}
        <div className="relative z-10 flex h-full items-center justify-between gap-[2px]">
          {WAVEFORM_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className="w-[2px] rounded-full bg-white/35"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        {/* Sweeping playhead */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 z-20 w-[2px] bg-[#FF5A1F]"
          style={{
            left: reducedMotion ? "62%" : active ? "86%" : "8%",
            transition: reducedMotion ? "none" : "left 2200ms linear",
          }}
        />
      </div>

      {/* Three 9:16 clip cards */}
      <div className="grid grid-cols-3 gap-3">
        {durations.map((dur, i) => (
          <div
            key={dur}
            className="flex flex-col justify-between rounded-[12px] border border-white/12 bg-white/[0.04] p-2.5 aspect-[9/14]"
            style={{
              opacity: show ? 1 : 0,
              transform: show ? "translateY(0)" : "translateY(14px)",
              transition: reducedMotion
                ? "none"
                : `opacity 450ms ease ${i * 150}ms, transform 450ms ease ${i * 150}ms`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/80">
                {dur}
              </span>
            </div>

            <div className="my-auto flex flex-col gap-1.5 px-1">
              <div className="rounded bg-white/10 px-2 py-1 text-center text-[10px] font-medium text-white/85">
                Hook line here
              </div>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-[#FF5A1F]/80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCHEDULE_CELLS: Record<string, number[]> = {
  "YouTube Shorts": [0, 2, 4, 6],
  "Instagram Reels": [1, 3, 5],
  TikTok: [0, 1, 3, 4, 6],
  LinkedIn: [1, 3, 4],
  X: [0, 2, 4, 5],
};

function ScheduleVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const show = reducedMotion || active;

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-white">This week</span>
        <span className="text-[12px] text-white/45">Steady cadence</span>
      </div>

      <div className="rounded-[14px] border border-white/12 bg-white/[0.03] p-3 sm:p-4">
        <div className="grid grid-cols-[84px_repeat(7,1fr)] sm:grid-cols-[112px_repeat(7,1fr)] gap-1 sm:gap-1.5 pb-2.5 border-b border-white/10">
          <div />
          {days.map((d) => (
            <div
              key={d}
              className="text-center text-[10px] sm:text-[11px] font-medium text-white/45"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-2.5">
          {PLATFORMS.map((platform) => {
            const activeDays = SCHEDULE_CELLS[platform] ?? [];
            return (
              <div
                key={platform}
                className="grid grid-cols-[84px_repeat(7,1fr)] sm:grid-cols-[112px_repeat(7,1fr)] items-center gap-1 sm:gap-1.5"
              >
                <span className="truncate text-[11px] sm:text-[12px] font-medium text-white/75">
                  {platform}
                </span>
                {days.map((_, di) => {
                  const isScheduled = activeDays.includes(di);
                  return (
                    <div
                      key={di}
                      className="flex h-6 items-center justify-center rounded-[6px] bg-white/[0.03]"
                    >
                      {isScheduled && (
                        <span
                          className="h-2.5 w-4 rounded-full bg-[#FF5A1F]"
                          style={{
                            opacity: show ? 1 : 0,
                            transform: show ? "scale(1)" : "scale(0.6)",
                            transition: reducedMotion
                              ? "none"
                              : `opacity 300ms ease ${di * 90}ms, transform 300ms ease ${di * 90}ms`,
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const CHART_BARS = [24, 34, 30, 48, 56, 72, 88];

function ChartVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const show = reducedMotion || active;

  return (
    <div className="flex w-full max-w-[440px] flex-col gap-4">
      <div className="flex flex-col justify-between rounded-[14px] border border-white/12 bg-white/[0.03] p-5">
        <div className="flex h-[132px] items-end justify-between gap-3 border-b border-white/10 pb-3">
          {CHART_BARS.map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-[6px] bg-white/15"
              style={{
                height: show ? `${height}%` : "8%",
                backgroundColor:
                  i >= 5 ? "#FF5A1F" : "rgba(255, 255, 255, 0.22)",
                transition: reducedMotion
                  ? "none"
                  : `height 600ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 70}ms`,
              }}
            />
          ))}
        </div>
        <p className="mt-3 text-[12px] text-white/45">
          Illustrative example, not real data
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {["Hook rate", "Watch time", "Shares"].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[12px] font-medium text-white/80"
            >
              {chip}
            </span>
          ))}
        </div>
        <span className="text-[12px] text-white/45">Tracked per clip</span>
      </div>
    </div>
  );
}

function StepVisual({
  illustration,
  active,
  reducedMotion,
}: {
  illustration: "dropzone" | "timeline" | "schedule" | "chart";
  active: boolean;
  reducedMotion: boolean;
}) {
  switch (illustration) {
    case "dropzone":
      return <DropZoneVisual active={active} reducedMotion={reducedMotion} />;
    case "timeline":
      return <TimelineVisual active={active} reducedMotion={reducedMotion} />;
    case "schedule":
      return <ScheduleVisual active={active} reducedMotion={reducedMotion} />;
    case "chart":
      return <ChartVisual active={active} reducedMotion={reducedMotion} />;
  }
}

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const scaled = raw * STEPS.length;
      const idx = Math.min(STEPS.length - 1, Math.floor(scaled));
      const within = raw >= 1 ? 1 : Math.min(Math.max(scaled - idx, 0), 1);

      setActiveStep(idx);
      setStepProgress(within);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  const jumpToStep = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const targetRatio = (index + 0.15) / STEPS.length;
    window.scrollTo({
      top: sectionTop + targetRatio * scrollable,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      data-theme="dark"
      aria-labelledby="how-it-works-heading"
      className={`relative w-full bg-[var(--color-black)] scroll-mt-[96px] ${reducedMotion ? "py-[clamp(80px,10vw,136px)]" : "py-[clamp(80px,10vw,136px)] lg:py-0 lg:h-[400vh]"
        }`}
    >
      <VerticalGuides theme="dark" />

      {/* Desktop sticky layout (when motion is allowed) */}
      <div
        className={
          reducedMotion
            ? "hidden"
            : "hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center"
        }
      >
        <div className={`relative z-10 ${CONTAINER_CLASS}`}>
          <div className="flex items-center gap-12">
            {/* Left column (~42%) */}
            <div className="w-[42%] shrink-0">
              <h2
                id="how-it-works-heading"
                className="text-[clamp(32px,4.5vw,56px)] font-normal tracking-[-0.03em] leading-[1.06] text-white"
              >
                How Clip Vault works
              </h2>

              <div className="mt-10 flex flex-col gap-5">
                {STEPS.map((step, i) => {
                  const isActive = activeStep === i;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => jumpToStep(i)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group text-left transition-opacity duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-lg p-1 -m-1 ${isActive ? "opacity-100" : "opacity-30 hover:opacity-55"
                        }`}
                    >
                      <div className="text-[24px] xl:text-[28px] font-normal tracking-[-0.025em] leading-[1.15] text-white">
                        {step.number} - {step.title}
                      </div>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isActive
                          ? "grid-rows-[1fr] opacity-100 mt-2.5"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                          }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-[34ch] text-[16px] font-normal leading-[1.6] text-[var(--color-muted-dark)]">
                            {step.body}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right column (~58%) */}
            <div className="w-[58%]">
              <div
                className="relative h-[430px] w-full overflow-hidden rounded-[24px] border border-[var(--color-line-dark)] bg-[#0E0E0E]"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(255,255,255,0.06), transparent 70%)",
                }}
              >
                {STEPS.map((step, i) => {
                  const isActive = activeStep === i;
                  return (
                    <div
                      key={step.number}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-400 ${isActive
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                        }`}
                    >
                      <StepVisual
                        illustration={step.illustration}
                        active={isActive}
                        reducedMotion={reducedMotion}
                      />
                    </div>
                  );
                })}
              </div>

              {/* 4-segment progress indicator */}
              <div
                aria-hidden="true"
                className="mt-4 grid grid-cols-4 gap-2.5"
              >
                {STEPS.map((step, i) => {
                  const isCompleted = i < activeStep;
                  const isCurrent = i === activeStep;
                  return (
                    <div
                      key={step.number}
                      className="h-1 w-full overflow-hidden rounded-full bg-white/15"
                    >
                      <div
                        className={`h-full rounded-full ${isCompleted
                          ? "w-full bg-white"
                          : isCurrent
                            ? "bg-[#FF5A1F]"
                            : "w-0"
                          }`}
                        style={
                          isCurrent
                            ? { width: `${Math.max(stepProgress * 100, 6)}%` }
                            : undefined
                        }
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & reduced-motion stacked layout */}
      <div
        className={`relative z-10 ${CONTAINER_CLASS} ${
          reducedMotion ? "block" : "block lg:hidden"
        }`}
      >
        <h2
          id={reducedMotion ? "how-it-works-heading" : undefined}
          className="text-[clamp(32px,4.5vw,56px)] font-normal tracking-[-0.03em] leading-[1.06] text-white"
        >
          How Clip Vault works
        </h2>

        <div className="mt-10 flex flex-col gap-12">
          {STEPS.map((step) => (
            <div key={step.number} className="flex flex-col gap-5">
              <div>
                <h3 className="text-[24px] font-normal tracking-[-0.025em] leading-[1.15] text-white">
                  {step.number} - {step.title}
                </h3>
                <p className="mt-2.5 max-w-[40ch] text-[16px] font-normal leading-[1.6] text-[var(--color-muted-dark)]">
                  {step.body}
                </p>
              </div>
              <div
                className="flex min-h-[280px] items-center justify-center rounded-[24px] border border-[var(--color-line-dark)] bg-[#0E0E0E] p-6"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(255,255,255,0.06), transparent 70%)",
                }}
              >
                <StepVisual
                  illustration={step.illustration}
                  active
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
