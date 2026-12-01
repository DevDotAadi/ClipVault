"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

type StatItem = {
  digits: string;
  suffix: string;
  label: string;
  subcopy: string;
};

const STATS: StatItem[] = [
  {
    digits: "48",
    suffix: "h",
    label: "Turnaround",
    subcopy: "Raw footage to publish-ready cuts.",
  },
  {
    digits: "60",
    suffix: "+",
    label: "Clips / month",
    subcopy: "Shipped natively across every feed.",
  },
  {
    digits: "0",
    suffix: "h",
    label: "Founder editing",
    subcopy: "Drop a Loom or launch film, we handle the rest.",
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

function buildDigitSequence(target: string): string[] {
  const targetNum = Number(target);
  const seq: string[] = [];
  for (let i = 5; i >= 1; i--) {
    seq.push(String((targetNum - i + 10) % 10));
  }
  seq.push(target);
  return seq;
}

function FlipBookDigit({
  target,
  delayMs,
  triggerCount,
  reducedMotion,
}: {
  target: string;
  delayMs: number;
  triggerCount: number;
  reducedMotion: boolean;
}) {
  const [step, setStep] = useState<{ char: string; key: number }>({
    char: target,
    key: 0,
  });

  useEffect(() => {
    if (reducedMotion || triggerCount === 0) return;

    const seq = buildDigitSequence(target);
    const timers: number[] = [];

    const startTimer = window.setTimeout(() => {
      for (let i = 0; i < seq.length; i++) {
        const nextChar = seq[i];
        const t = window.setTimeout(() => {
          setStep((prev) => ({ char: nextChar, key: prev.key + 1 }));
        }, i * 70);
        timers.push(t);
      }
    }, delayMs);

    timers.push(startTimer);

    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, [target, delayMs, triggerCount, reducedMotion]);

  if (reducedMotion) {
    return <span className="inline-block">{target}</span>;
  }

  return (
    <span className="inline-block [perspective:500px] overflow-visible">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={step.key}
          initial={{ rotateX: 75, opacity: 0, y: -8 }}
          animate={{ rotateX: 0, opacity: 1, y: 0 }}
          exit={{ rotateX: -75, opacity: 0, y: 8 }}
          transition={{ duration: 0.085, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block origin-bottom"
        >
          {step.char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FlipBookStat({
  stat,
  index,
  baseDelayMs,
  inViewTrigger,
  reducedMotion,
}: {
  stat: StatItem;
  index: number;
  baseDelayMs: number;
  inViewTrigger: number;
  reducedMotion: boolean;
}) {
  const [replayCount, setReplayCount] = useState(0);
  const triggerCount = inViewTrigger > 0 ? inViewTrigger + replayCount : 0;

  return (
    <div className={index > 0 ? "relative sm:pl-10" : undefined}>
      {index > 0 && (
        <div
          aria-hidden="true"
          className="segmented-line-y segmented-line-light pointer-events-none absolute top-0 bottom-0 left-0 hidden sm:block"
        />
      )}
      <button
        type="button"
        onClick={() => setReplayCount((c) => c + 1)}
        aria-label={`${stat.digits}${stat.suffix} ${stat.label} — replay animation`}
        className="inline-flex cursor-pointer items-baseline text-left text-[56px] font-medium leading-none tracking-[-0.04em] text-black tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:ring-offset-4 sm:text-[72px]"
      >
        <span className="inline-flex">
          {stat.digits.split("").map((digit, idx) => (
            <FlipBookDigit
              key={`${idx}-${digit}`}
              target={digit}
              delayMs={replayCount > 0 ? idx * 60 : baseDelayMs + idx * 60}
              triggerCount={triggerCount}
              reducedMotion={reducedMotion}
            />
          ))}
        </span>
        <span>{stat.suffix}</span>
      </button>

      <h3 className="mt-4 text-[15px] font-medium tracking-[-0.015em] text-black">
        {stat.label}
      </h3>
      <p className="mt-1 text-[13.5px] leading-[1.5] text-black/50">
        {stat.subcopy}
      </p>
    </div>
  );
}

export default function Results() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inViewTrigger, setInViewTrigger] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInViewTrigger((c) => (c === 0 ? 1 : c));
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Section
      id="results"
      theme="light"
      labelledBy="results-heading"
      withTopDivider
    >
      <div ref={containerRef}>
        <Reveal>
          <div>
            <p className="text-[13px] font-medium tracking-[-0.01em] text-black/45">
              By the numbers
            </p>
            <h2
              id="results-heading"
              className="mt-1.5 text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.08] text-black"
            >
              Distribution, built for speed.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-10">
          {STATS.map((stat, idx) => (
            <FlipBookStat
              key={stat.label}
              stat={stat}
              index={idx}
              baseDelayMs={idx * 100}
              inViewTrigger={inViewTrigger}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
