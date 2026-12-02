"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL } from "@/config/site";
import { CONTAINER_CLASS, HorizontalDivider, VerticalGuides } from "@/components/Section";

type Step = {
  id: string;
  number: string;
  title: string;
  body: string;
};

const STEPS: Step[] = [
  {
    id: "01",
    number: "01",
    title: "Raw Footage & Hook Mapping",
    body: "Send us your demo, keynote, or founder Loom. We audit every second and map the highest-retention hooks for X, Reels, and Shorts.",
  },
  {
    id: "02",
    number: "02",
    title: "Native Editing & Motion",
    body: "We cut, pace, caption, and design platform-native edits—not lazy auto-crops—so every clip feels built for the feed it lands in.",
  },
  {
    id: "03",
    number: "03",
    title: "Distribution & Clip Network",
    body: "We coordinate launch-day timing, creator/clip seeding, and multi-channel sequencing so your drop hits critical mass in the first 48 hours.",
  },
  {
    id: "04",
    number: "04",
    title: "Launch Day & Compounding",
    body: "We monitor retention curves in real time, double down on winning angles, and roll momentum into ongoing founder distribution.",
  },
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const EASE = [0.22, 1, 0.36, 1] as const;

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function ChevronRight() {
  return (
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
      className="h-3.5 w-3.5"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="3 3 18 18" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const WAVEFORM_BARS = [
  24, 38, 52, 34, 68, 84, 92, 60, 74, 88, 64, 48, 72, 95, 78, 54, 40, 32, 46,
  58, 36, 44, 62, 50, 30, 42, 66, 74, 48, 34, 28, 36,
];

function StepOneScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-black/40">
            Hook mapping
          </p>
          <p className="mt-0.5 text-[15px] font-medium tracking-[-0.015em] text-black">
            Loom_launch_raw.mp4
          </p>
        </div>
        <span className="rounded-full border border-black/[0.07] bg-black/[0.03] px-2.5 py-0.5 text-[11.5px] font-medium tabular-nums text-black/55">
          00:00:04:12
        </span>
      </div>

      <div className="relative rounded-[14px] border border-black/[0.07] bg-white p-4">
        <div className="mb-4 flex items-center justify-between pl-14 font-mono text-[10.5px] tabular-nums text-black/35">
          {["0:00", "0:04", "0:08", "0:12", "0:16"].map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <div className="relative mb-2.5 h-6 pl-14">
          <span className="absolute left-14 top-0 rounded-full bg-black px-2 py-0.5 text-[11px] font-medium text-white">
            0:00 Hook
          </span>
          <span className="absolute left-[38%] top-0 rounded-full bg-black px-2 py-0.5 text-[11px] font-medium text-white">
            0:04 Proof
          </span>
          <span className="absolute left-[74%] top-0 rounded-full bg-black px-2 py-0.5 text-[11px] font-medium text-white">
            0:12 CTA
          </span>
        </div>

        <div className="relative space-y-2.5">
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { left: "36%" } : { left: "12%" }}
            animate={
              reducedMotion ? { left: "36%" } : { left: ["12%", "94%", "12%"] }
            }
            transition={
              reducedMotion
                ? undefined
                : { duration: 6, repeat: Infinity, ease: "linear" }
            }
            className="pointer-events-none absolute top-0 bottom-0 z-20 w-px bg-black/80"
          >
            <span className="absolute -top-1.5 -left-[3.5px] h-2 w-2 rotate-45 bg-black" />
          </motion.div>

          <div className="flex items-center gap-3">
            <span className="w-11 shrink-0 text-[11px] font-medium text-black/45">
              Video
            </span>
            <div className="relative flex h-9 flex-1 items-center gap-1.5 rounded-[10px] border border-black/[0.07] bg-white p-1">
              <div className="h-full w-[26%] rounded-md border border-black/[0.12] bg-black/[0.06]" />
              <div className="h-full w-[38%] rounded-md border border-black/[0.1] bg-black/[0.05]" />
              <div className="h-full w-[32%] rounded-md border border-black/[0.08] bg-black/[0.03]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-11 shrink-0 text-[11px] font-medium text-black/45">
              Captions
            </span>
            <div className="relative flex h-8 flex-1 items-center gap-2 rounded-[10px] border border-black/[0.07] bg-white p-1">
              <div className="h-full w-[24%] rounded-md border border-black/[0.1] bg-black/[0.05]" />
              <div className="h-full w-[22%] rounded-md border border-black/[0.08] bg-black/[0.04]" />
              <div className="ml-auto h-full w-[24%] rounded-md border border-black/[0.1] bg-black/[0.05]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-11 shrink-0 text-[11px] font-medium text-black/45">
              Audio
            </span>
            <div className="flex h-10 flex-1 items-center gap-[3px] rounded-[10px] border border-black/[0.07] bg-white px-2">
              {WAVEFORM_BARS.map((height, idx) => {
                const inHookWindow = idx >= 2 && idx <= 14;
                return (
                  <span
                    key={idx}
                    className={`flex-1 rounded-full ${
                      inHookWindow ? "bg-black/50" : "bg-black/20"
                    }`}
                    style={{ height: `${Math.round(height * 0.28)}px` }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11.5px] font-medium text-black/45">
        <span>3 high-retention cut points flagged</span>
        <span className="tabular-nums">00:16 selected</span>
      </div>
    </div>
  );
}

const STEP_TWO_CLIPS = [
  {
    src: "/showcase/reels-farza.mp4",
    poster: "/showcase/reels-farza.jpg",
    label: "Reels / TikTok · 9:16",
    aspectClass: "aspect-[9/16]",
  },
  {
    src: "/showcase/shorts-lovable.mp4",
    poster: "/showcase/shorts-lovable.jpg",
    label: "Shorts · 9:16",
    aspectClass: "aspect-[9/16]",
  },
  {
    src: "/showcase/linkedin-figma.mp4",
    poster: "/showcase/linkedin-figma.jpg",
    label: "LinkedIn · 4:5",
    aspectClass: "aspect-[4/5]",
  },
] as const;

function StepTwoScene() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-black/40">
            Native editing
          </p>
          <p className="mt-0.5 text-[15px] font-medium tracking-[-0.015em] text-black">
            Platform-specific cuts
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {["9:16", "4:5", "16:9"].map((ratio) => (
            <span
              key={ratio}
              className="rounded-full border border-black/[0.07] bg-black/[0.03] px-2.5 py-0.5 text-[11.5px] font-medium text-black/55 tabular-nums"
            >
              {ratio}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 items-center gap-3 sm:gap-4">
        {STEP_TWO_CLIPS.map((clip) => (
          <div key={clip.label} className="flex flex-col items-center">
            <div
              style={{
                WebkitMaskImage: "-webkit-radial-gradient(white, black)",
              }}
              className={`relative isolate w-full overflow-hidden rounded-[12px] border border-black/[0.08] bg-black shadow-[0_4px_14px_rgba(0,0,0,0.06)] ${clip.aspectClass}`}
            >
              <video
                src={clip.src}
                poster={clip.poster}
                autoPlay
                muted
                loop
                playsInline
                className="block h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-2.5 text-center text-[11px] font-medium text-black/55">
              {clip.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const QUEUE_ROWS = [
  {
    platform: "X",
    detail: "16:9 · Launch film",
    time: "Published · 9:00 AM",
    status: "Live",
    live: true,
    Icon: XIcon,
  },
  {
    platform: "Instagram Reels",
    detail: "9:16 · Founder hook",
    time: "Published · 9:15 AM",
    status: "Live",
    live: true,
    Icon: InstagramIcon,
  },
  {
    platform: "TikTok",
    detail: "9:16 · Feature reveal",
    time: "Published · 9:30 AM",
    status: "Live",
    live: true,
    Icon: TikTokIcon,
  },
  {
    platform: "YouTube Shorts",
    detail: "9:16 · Demo cut",
    time: "Scheduled · 12:00 PM",
    status: "Queued",
    live: false,
    Icon: YouTubeIcon,
  },
  {
    platform: "LinkedIn",
    detail: "4:5 · Founder post",
    time: "Scheduled · 2:00 PM",
    status: "Queued",
    live: false,
    Icon: LinkedInIcon,
  },
] as const;

function StepThreeScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-black/40">
            Distribution queue
          </p>
          <p className="mt-0.5 text-[15px] font-medium tracking-[-0.015em] text-black">
            Native multi-feed drops
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-black/[0.03] px-2.5 py-0.5 text-[11.5px] font-medium text-black/55">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          5 channels active
        </span>
      </div>

      <div className="space-y-2">
        {QUEUE_ROWS.map((row, idx) => {
          const Icon = row.Icon;
          return (
            <motion.div
              key={row.platform}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 0.2,
                      delay: idx * 0.045,
                      ease: EASE,
                    }
              }
              className="flex items-center justify-between gap-3 rounded-[12px] border border-black/[0.07] bg-white px-3.5 py-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-black/[0.04] text-black/80">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-black">
                    {row.platform}
                  </p>
                  <p className="truncate text-[11px] text-black/45">
                    {row.detail}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <span className="hidden text-[11.5px] tabular-nums text-black/45 sm:inline">
                  {row.time}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium ${
                    row.live
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700"
                      : "border-black/[0.07] bg-black/[0.03] text-black/55"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function StepFourScene({ reducedMotion }: { reducedMotion: boolean }) {
  const curvePath =
    "M 24 185 C 95 178, 130 164, 195 140 C 260 116, 320 96, 390 68 C 460 40, 515 26, 568 18";
  const areaPath = `${curvePath} L 568 205 L 24 205 Z`;

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-black/40">
            Compounding reach
          </p>
          <p className="mt-0.5 text-[15px] font-medium tracking-[-0.015em] text-black">
            Post-launch momentum
          </p>
        </div>
        <div className="text-right">
          <p className="text-[20px] font-medium leading-none tracking-[-0.02em] text-black tabular-nums">
            1.4M+
          </p>
          <p className="mt-1 text-[11px] font-medium text-black/45">
            30-day organic views
          </p>
        </div>
      </div>

      <div className="relative flex-1 rounded-[14px] border border-black/[0.07] bg-white p-4">
        <svg
          viewBox="0 0 600 220"
          className="h-full min-h-[220px] w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="hw-compounding-area-light"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="rgba(0,0,0,0.08)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
          </defs>

          {[45, 95, 145, 195].map((y) => (
            <line
              key={y}
              x1="16"
              y1={y}
              x2="584"
              y2={y}
              stroke="rgba(0,0,0,0.07)"
              strokeDasharray="4 4"
            />
          ))}

          <motion.path
            d={areaPath}
            fill="url(#hw-compounding-area-light)"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          />

          <motion.path
            d={curvePath}
            fill="none"
            stroke="#0B0B0C"
            strokeWidth={2}
            strokeLinecap="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 0.9, ease: EASE }
            }
          />

          {[
            { x: 24, y: 185, label: "Launch day · 120K", boxX: 16, boxY: 145, width: 108 },
            { x: 260, y: 115, label: "Day 7 · 540K", boxX: 214, boxY: 75, width: 92 },
            { x: 568, y: 18, label: "Day 30 · 1.4M", boxX: 470, boxY: -22, width: 98 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="6" fill="#ffffff" />
              <circle cx={pt.x} cy={pt.y} r="3.5" fill="#0B0B0C" />
              <rect
                x={pt.boxX}
                y={pt.boxY}
                width={pt.width}
                height="22"
                rx="6"
                fill="#ffffff"
                stroke="rgba(0,0,0,0.08)"
              />
              <text
                x={pt.boxX + pt.width / 2}
                y={pt.boxY + 14.5}
                textAnchor="middle"
                fill="#0B0B0C"
                fontSize="10.5"
                fontWeight="500"
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 6000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeStep, isPaused]);

  const handleStepClick = (index: number) => {
    setActiveStep(index);
  };

  return (
    <section
      id="how-it-works"
      data-theme="light"
      aria-labelledby="how-it-works-heading"
      className="relative w-full scroll-mt-[96px] bg-[var(--color-paper)] py-20 text-neutral-950 sm:py-24 lg:py-28"
    >
      <HorizontalDivider theme="light" className="absolute top-0" />
      <VerticalGuides theme="light" />

      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <div
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium tracking-[-0.01em] text-black/45">
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-1.5 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-black sm:text-[40px]"
            >
              How we run launches end-to-end.
            </h2>

            <div className="mt-10 divide-y divide-dashed divide-black/[0.08]">
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepClick(i)}
                    aria-current={isActive ? "step" : undefined}
                    className="group w-full py-3.5 text-left transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[13px] font-medium tabular-nums transition-colors ${
                          isActive ? "text-black" : "text-black/35"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`text-[15.5px] font-medium tracking-[-0.015em] transition-colors ${
                          isActive
                            ? "text-black"
                            : "text-black/40 group-hover:text-black/75"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE }}
                          className="block overflow-hidden"
                        >
                          <span className="block max-w-[380px] pl-[calc(2ch+0.75rem)] pt-2 text-[13.5px] leading-[1.55] text-black/55">
                            {step.body}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-black px-5 py-2.5 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-all hover:bg-black/85 active:scale-[0.98]"
            >
              <span>Book a call</span>
              <ChevronRight />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[20px] border border-black/[0.08] bg-white p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={STEPS[activeStep].id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="flex flex-1 flex-col justify-between"
                >
                  {activeStep === 0 && (
                    <StepOneScene reducedMotion={reducedMotion} />
                  )}
                  {activeStep === 1 && <StepTwoScene />}
                  {activeStep === 2 && (
                    <StepThreeScene reducedMotion={reducedMotion} />
                  )}
                  {activeStep === 3 && (
                    <StepFourScene reducedMotion={reducedMotion} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {STEPS.map((step, i) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(i)}
                  aria-label={`Go to step ${i + 1}`}
                  className={`h-[3px] rounded-full transition-all duration-300 ${
                    i === activeStep
                      ? "w-8 bg-black"
                      : "w-4 bg-black/[0.12] hover:bg-black/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <HorizontalDivider theme="light" className="absolute bottom-0" />
    </section>
  );
}