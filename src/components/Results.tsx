"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VerticalGuides } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

type StatItem = {
  digits: string;
  suffix: string;
  caption: string;
};

const STATS: StatItem[] = [
  {
    digits: "48",
    suffix: "h",
    caption: "Turnaround from raw footage to publish-ready cuts",
  },
  {
    digits: "60",
    suffix: "+",
    caption: "Native short-form clips shipped across every feed",
  },
  {
    digits: "0",
    suffix: "h",
    caption: "Founder editing time—drop a Loom, we handle the rest",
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
    <div className="relative flex flex-col items-center px-4 text-center">
      {index > 0 && (
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-14 border-l border-dashed border-black/[0.14]"
        />
      )}

      <button
        type="button"
        onClick={() => setReplayCount((c) => c + 1)}
        aria-label={`${stat.digits}${stat.suffix} — replay animation`}
        className="inline-flex cursor-pointer items-baseline justify-center text-[38px] font-medium leading-none tracking-[-0.03em] text-black tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:ring-offset-4 sm:text-[44px]"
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

      <p className="mx-auto mt-3 max-w-[220px] text-[13px] leading-[1.45] text-black/55">
        {stat.caption}
      </p>
    </div>
  );
}

export default function Results() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inViewTrigger, setInViewTrigger] = useState(0);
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
    <section
      ref={sectionRef}
      id="results"
      data-theme="light"
      aria-labelledby="results-heading"
      className="relative w-full overflow-hidden bg-[var(--color-paper)] text-neutral-950"
    >
      <VerticalGuides theme="light" />

      {/* Centered Content */}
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
            <FlipBookStat
              key={stat.caption}
              stat={stat}
              index={idx}
              baseDelayMs={idx * 100}
              inViewTrigger={inViewTrigger}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
