"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKING_URL } from "@/config/site";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";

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
      className="h-3.5 w-3.5 text-white/75"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function SceneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 p-5 sm:p-7 lg:p-8">
      <div className="relative h-full w-full overflow-hidden rounded-[16px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 20% 15%, rgba(255,255,255,0.08), transparent 60%), radial-gradient(ellipse 45% 40% at 85% 80%, rgba(255,255,255,0.05), transparent 65%)",
          }}
        />
        <div className="relative h-full w-full p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

function StepOneScene() {
  return (
    <SceneFrame>
      <div className="flex h-full flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-white/35">Hook mapping</p>
            <p className="mt-1 text-[15px] font-medium text-white/90">Founder demo audit</p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-white/55">03:42 source</span>
        </div>
        <div className="grid flex-1 grid-cols-12 gap-4">
          <div className="col-span-7 rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <div className="aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-white/10 via-white/[0.04] to-transparent" />
            <div className="mt-3 space-y-2">
              {[72, 100, 56, 84].map((w, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-10 text-[10px] tabular-nums text-white/35">0{i + 1}:1{i}</span>
                  <div className="h-2 flex-1 rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-white/35" style={{ width: `${w}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-5 space-y-2.5">
            {[
              { t: "Hook #1", s: "Problem in first 2s", on: true },
              { t: "Hook #2", s: "Product reveal", on: false },
              { t: "Hook #3", s: "Founder proof point", on: false },
            ].map((h) => (
              <div key={h.t} className={`rounded-xl border px-3 py-3 ${h.on ? "border-white/20 bg-white/[0.08]" : "border-white/[0.07] bg-black/20"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-white/85">{h.t}</span>
                  <span className={`h-1.5 w-1.5 rounded-full ${h.on ? "bg-white" : "bg-white/25"}`} />
                </div>
                <p className="mt-1 text-[10px] text-white/45">{h.s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function StepTwoScene() {
  return (
    <SceneFrame>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-white/35">Native editing</p>
            <p className="mt-1 text-[15px] font-medium text-white/90">Platform-specific cuts</p>
          </div>
          <div className="flex gap-1.5">
            {["9:16", "1:1", "16:9"].map((r, i) => (
              <span key={r} className={`rounded-md px-2 py-1 text-[10px] ${i === 0 ? "bg-white/12 text-white/80" : "bg-white/[0.04] text-white/40"}`}>{r}</span>
            ))}
          </div>
        </div>
        <div className="mt-5 grid flex-1 grid-cols-3 gap-3">
          <div className="rounded-xl border border-white/[0.08] bg-black/25 p-2">
            <div className="aspect-[9/14] rounded-lg bg-gradient-to-b from-white/12 to-white/[0.03] p-2">
              <div className="mt-auto h-8 rounded bg-black/45 backdrop-blur-sm" />
            </div>
            <p className="mt-2 text-center text-[10px] text-white/45">Reels / TikTok</p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-black/25 p-2">
            <div className="aspect-[9/14] rounded-lg bg-gradient-to-b from-white/10 to-white/[0.03] p-2" />
            <p className="mt-2 text-center text-[10px] text-white/45">Shorts</p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-black/25 p-2">
            <div className="aspect-[9/14] rounded-lg bg-gradient-to-b from-white/10 to-white/[0.03] p-2" />
            <p className="mt-2 text-center text-[10px] text-white/45">X / LinkedIn</p>
          </div>
        </div>
        <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-2.5">
          <div className="flex items-center gap-2 text-[10px] text-white/45">
            <span>Captions</span><span className="h-1 w-1 rounded-full bg-white/20" /><span>Motion</span><span className="h-1 w-1 rounded-full bg-white/20" /><span>Pacing</span><span className="h-1 w-1 rounded-full bg-white/20" /><span>Safe zones</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-white/[0.06]">
            <div className="h-full w-[68%] rounded-full bg-white/45" />
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function StepThreeScene() {
  return (
    <SceneFrame>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-white/35">Launch wave</p>
            <p className="mt-1 text-[15px] font-medium text-white/90">Multi-channel distribution</p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-white/55">First 48 hours</span>
        </div>
        <div className="mt-5 grid flex-1 grid-cols-4 gap-3">
          {[
            { name: "X", v: "4.2M", h: 78 },
            { name: "Reels", v: "3.1M", h: 58 },
            { name: "Shorts", v: "2.8M", h: 52 },
            { name: "LinkedIn", v: "1.4M", h: 30 },
          ].map((c) => (
            <div key={c.name} className="flex flex-col rounded-xl border border-white/[0.07] bg-black/20 p-3">
              <span className="text-[11px] text-white/55">{c.name}</span>
              <span className="mt-1 text-[15px] font-semibold text-white">{c.v}</span>
              <div className="mt-auto pt-4">
                <div className="h-24 w-full rounded-md bg-white/[0.05] relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 rounded-t-md bg-gradient-to-t from-white/15 to-white/45" style={{ height: `${c.h}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 text-[10px] text-white/45">
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-white/70" />Owned</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-white/30" />Seeded</span>
          <span className="ml-auto text-white/35">Sequenced rollout active</span>
        </div>
      </div>
    </SceneFrame>
  );
}

function StepFourScene() {
  return (
    <SceneFrame>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-white/35">Compounding</p>
            <p className="mt-1 text-[15px] font-medium text-white/90">48h view velocity</p>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-300">+124% vs baseline</span>
        </div>
        <div className="mt-5 flex-1 rounded-xl border border-white/[0.07] bg-black/20 p-4">
          <svg viewBox="0 0 600 220" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="hw-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>
            {[0, 55, 110, 165, 220].map((y) => (
              <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.06)" />
            ))}
            <path d="M0 190 C 60 185, 90 170, 140 150 C 190 130, 230 138, 280 110 C 330 82, 360 90, 410 62 C 460 34, 520 40, 600 18 L 600 220 L 0 220 Z" fill="url(#hw-area)" />
            <path d="M0 190 C 60 185, 90 170, 140 150 C 190 130, 230 138, 280 110 C 330 82, 360 90, 410 62 C 460 34, 520 40, 600 18" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
            <circle cx="410" cy="62" r="4" fill="white" />
            <circle cx="410" cy="62" r="9" fill="rgba(255,255,255,0.12)" />
          </svg>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[{ l: "Winning hook", v: "Problem-first" }, { l: "Best channel", v: "X + Reels" }, { l: "Next action", v: "Double down" }].map((s) => (
            <div key={s.l} className="rounded-lg border border-white/[0.07] bg-black/20 px-3 py-2.5">
              <p className="text-[10px] text-white/40">{s.l}</p>
              <p className="mt-1 text-[12px] font-medium text-white/80">{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
}

const SCENES = [StepOneScene, StepTwoScene, StepThreeScene, StepFourScene];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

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
      data-theme="dark"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-24 lg:py-28 scroll-mt-[96px]"
    >
      <VerticalGuides theme="dark" />
      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <div
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="lg:col-span-5">
            <h2
              id="how-it-works-heading"
              className="text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px]"
            >
              How we run
              <br />
              launches end-to-end
            </h2>

            <div className="mt-12 space-y-6">
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepClick(i)}
                    className="block w-full text-left"
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span
                      className={`block text-[18px] font-semibold transition-colors duration-200 ${
                        isActive ? "text-white" : "text-white/25 hover:text-white/55"
                      }`}
                    >
                      {step.number} - {step.title}
                    </span>
                    <span
                      className={`grid transition-all duration-300 ease-out ${
                        isActive ? "mt-2.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block max-w-sm text-[14px] leading-[1.6] text-white/55">
                          {step.body}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[38px] items-center gap-1.5 rounded-full bg-white/10 px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-white/18"
              >
                <span>Book a call</span>
                <ChevronRight />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] border border-white/[0.06] bg-[#08080A]">
              {SCENES.map((Scene, i) => (
                <div
                  key={STEPS[i].id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    i === activeStep ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                  aria-hidden={i !== activeStep}
                >
                  <Scene />
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              {STEPS.map((step, i) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(i)}
                  aria-label={`Go to step ${i + 1}`}
                  className="relative h-[3px] w-12 cursor-pointer overflow-hidden rounded-full bg-white/15"
                >
                  <span
                    className={`block h-full rounded-full bg-white transition-all duration-300 ${
                      i === activeStep ? "w-full" : i < activeStep ? "w-full opacity-40" : "w-0"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
