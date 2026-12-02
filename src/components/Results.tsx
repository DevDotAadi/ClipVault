"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { VerticalGuides } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

type ReelConfig = {
  from: number;
  to: number;
  direction: "up" | "down";
  cycle?: boolean;
};

type StatItem = {
  reels: ReelConfig[];
  suffix: string;
  caption: string;
};

const STATS: StatItem[] = [
  {
    reels: [
      { from: 0, to: 4, direction: "up" },
      { from: 0, to: 8, direction: "up" },
    ],
    suffix: "h",
    caption: "Turnaround from raw footage to ready to publish cuts",
  },
  {
    reels: [
      { from: 0, to: 6, direction: "up" },
      { from: 0, to: 0, direction: "up", cycle: true },
    ],
    suffix: "+",
    caption: "Native vertical clips shipped across every feed",
  },
  {
    reels: [{ from: 8, to: 0, direction: "down" }],
    suffix: "h",
    caption: "Founder editing time, drop a Loom, we handle the rest",
  },
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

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

function buildReelDigits(reel: ReelConfig): number[] {
  if (reel.cycle) {
    return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  }
  if (reel.direction === "down") {
    const digits: number[] = [];
    for (let d = reel.from; d >= reel.to; d--) digits.push(d);
    return digits;
  }
  const digits: number[] = [];
  for (let d = reel.from; d <= reel.to; d++) digits.push(d);
  return digits;
}

function RollingDigit({
  reel,
  animate,
  delayMs,
  reducedMotion,
}: {
  reel: ReelConfig;
  animate: boolean;
  delayMs: number;
  reducedMotion: boolean;
}) {
  const digits = buildReelDigits(reel);
  const targetIndex = digits.length - 1;
  const active = animate && !reducedMotion;
  const offset = active ? targetIndex : 0;
  const showFinal = reducedMotion;

  return (
    <span
      className="inline-flex h-[1em] flex-col overflow-hidden leading-none tabular-nums font-sans"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%)",
      }}
    >
      <span
        className="block will-change-transform"
        style={{
          transform: showFinal
            ? `translateY(-${targetIndex}em)`
            : `translateY(-${offset}em)`,
          transition: active
            ? `transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`
            : "none",
        }}
      >
        {digits.map((digit, i) => (
          <span
            key={`${digit}-${i}`}
            className="block h-[1em] leading-none"
            aria-hidden={i !== targetIndex}
          >
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}

function RollingMetric({
  stat,
  colIndex,
  animate,
  reducedMotion,
}: {
  stat: StatItem;
  colIndex: number;
  animate: boolean;
  reducedMotion: boolean;
}) {
  const colDelay = colIndex * 110;

  return (
    <span
      className="inline-flex items-baseline justify-center font-sans tabular-nums"
      aria-label={`${stat.reels.map((r) => r.to).join("")}${stat.suffix}`}
    >
      {stat.reels.map((reel, i) => (
        <RollingDigit
          key={i}
          reel={reel}
          animate={animate}
          delayMs={colDelay + i * 80}
          reducedMotion={reducedMotion}
        />
      ))}
      <span className="inline-block leading-none">{stat.suffix}</span>
    </span>
  );
}

function MetricColumn({
  stat,
  index,
  inView,
  reducedMotion,
}: {
  stat: StatItem;
  index: number;
  inView: boolean;
  reducedMotion: boolean;
}) {
  return (
    <div className="relative flex flex-col items-center px-4 text-center">
      {index > 0 && (
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-14 w-px bg-[linear-gradient(to_bottom,rgba(0,0,0,0.15)_50%,transparent_50%)] bg-[length:1px_10px] bg-repeat-y"
        />
      )}

      <div className="inline-flex cursor-default items-baseline justify-center text-[38px] font-medium leading-none tracking-[-0.03em] text-black sm:text-[44px]">
        <RollingMetric
          stat={stat}
          colIndex={index}
          animate={inView}
          reducedMotion={reducedMotion}
        />
      </div>

      <p className="mx-auto mt-3 max-w-[220px] text-[13px] leading-[1.45] text-black/55">
        {stat.caption}
      </p>
    </div>
  );
}

export default function Results() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="results"
      data-theme="light"
      aria-labelledby="results-heading"
      className="relative w-full overflow-hidden bg-[var(--color-paper)] text-neutral-950"
    >
      <VerticalGuides theme="light" />

      <div className="relative z-10 mx-auto w-full max-w-[1040px] px-6 py-14 text-center sm:px-10 sm:py-16">
        <Reveal>
          <h2
            id="results-heading"
            className="mx-auto max-w-[520px] text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-black sm:text-[42px]"
          >
            Distribution, built
            <br />
            for speed.
          </h2>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 items-start gap-8 sm:mt-10 sm:grid-cols-3 sm:gap-0">
          {STATS.map((stat, idx) => (
            <MetricColumn
              key={stat.caption}
              stat={stat}
              index={idx}
              inView={inView}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
