"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";

type Step = {
  id: string;
  number: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

const STEPS: Step[] = [
  {
    id: "01",
    number: "01",
    title: "Footage & hook mapping",
    body: "Send us your demo, keynote, or founder Loom. We audit every second and map the highest retention hooks for X, Reels, and Shorts.",
    image: "/process/step-1-hook-mapping.jpg",
    alt: "Astronauts reviewing a glowing holographic film strip and timeline blueprint in orbit",
  },
  {
    id: "02",
    number: "02",
    title: "Native editing & motion",
    body: "We cut, pace, and design every clip natively for each feed with crisp typography, motion, and clean sound.",
    image: "/process/step-2-native-editing.jpg",
    alt: "Astronaut floating in dark space adjusting vertical, portrait, and widescreen light frames",
  },
  {
    id: "03",
    number: "03",
    title: "Creator & feed rollout",
    body: "Clips ship across founder accounts, brand channels, and vetted UGC creators in one coordinated launch wave.",
    image: "/process/step-3-distribution.jpg",
    alt: "Orbital satellite relay transmitting focused light beams toward Earth's horizon",
  },
  {
    id: "04",
    number: "04",
    title: "Testing & compounding",
    body: "We track retention, double down on winning hooks, and keep shipping daily clips long after launch day.",
    image: "/process/step-4-launch-day.jpg",
    alt: "Spacesuit-gloved finger pressing a warmly glowing amber launch ignition button",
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

export default function HowItWorks() {
  const STEP_DURATION = 6500;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const activeStepRef = useRef(0);
  const startTimeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const fillRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const setProgress = (index: number, value: number) => {
    const fill = fillRefs.current[index];
    if (fill) fill.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
  };

  const resetProgress = (index: number) => {
    fillRefs.current.forEach((fill, i) => {
      if (!fill) return;
      fill.style.transform = i === index ? "scaleX(0)" : "scaleX(0)";
    });
  };

  const goToStep = (index: number) => {
    const total = STEPS.length;
    const normalized = ((index % total) + total) % total;
    activeStepRef.current = normalized;
    setActiveStep(normalized);
    startTimeRef.current = performance.now();
    resetProgress(normalized);
  };

  const progressRef = useRef(0);

  useEffect(() => {
    startTimeRef.current = performance.now();
    progressRef.current = 0;
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      fillRefs.current.forEach((fill) => {
        if (fill) fill.style.transform = "scaleX(0)";
      });
      progressRef.current = 0;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = (now: number) => {
      const paused = !inView || isHovered || document.hidden;
      if (paused) {
        startTimeRef.current = now - progressRef.current * STEP_DURATION;
      } else {
        const elapsed = now - startTimeRef.current;
        const progress = Math.min(1, Math.max(0, elapsed / STEP_DURATION));
        progressRef.current = progress;
        setProgress(activeStepRef.current, progress);
        if (progress >= 1) {
          const next = (activeStepRef.current + 1) % STEPS.length;
          activeStepRef.current = next;
          setActiveStep(next);
          startTimeRef.current = now;
          progressRef.current = 0;
          resetProgress(next);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [inView, isHovered, reducedMotion]);

  const handleStepSelect = (index: number) => {
    progressRef.current = 0;
    goToStep(index);
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      data-theme="dark"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-black py-24 text-white sm:py-32 scroll-mt-[96px]"
    >
      <VerticalGuides theme="dark" />

      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <div
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="lg:col-span-5">
            <p className="mb-4 text-[13px] font-medium tracking-[0.01em] text-white/45">
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[42px]"
            >
              <span className="block">How we take launches</span>
              <span className="block">from footage to feed.</span>
            </h2>

            <div className="mt-8 flex flex-col gap-5">
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepSelect(i)}
                    className="block w-full text-left"
                    aria-label={`Go to step ${step.number}: ${step.title}`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="w-7 shrink-0 font-sans text-[15px] font-normal tabular-nums text-white/40">
                        {step.number}
                      </span>
                      <span
                        className={`text-[18px] font-medium tracking-[-0.02em] transition-colors sm:text-[20px] ${
                          isActive
                            ? "text-white"
                            : "text-white/45 hover:text-white/75"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.span
                          key="body"
                          initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="block overflow-hidden"
                        >
                          <span className="mt-2.5 block max-w-[44ch] pl-10 text-[15px] leading-[1.55] text-white/65">
                            {step.body}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="grid aspect-[4/3] w-full max-h-[540px] place-items-center overflow-hidden lg:aspect-[5/4]"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 76% 74% at 50% 50%, #000 54%, transparent 98%)",
                maskImage:
                  "radial-gradient(ellipse 76% 74% at 50% 50%, #000 54%, transparent 98%)",
              }}
            >
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                const deepTone = i === 2 || i === 3;
                return (
                  <div
                    key={step.id}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 h-full w-full transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      reducedMotion ? "duration-[180ms]" : "duration-[450ms]"
                    } ${
                      isActive
                        ? "pointer-events-auto z-10 opacity-100 scale-100 blur-0"
                        : "pointer-events-none z-0 opacity-0 scale-[0.97] blur-[10px]"
                    } ${reducedMotion && !isActive ? "scale-100 blur-0" : ""}`}
                    style={{ willChange: "opacity, transform, filter" }}
                  >
                    <img
                      src={step.image}
                      alt={step.alt}
                      className={`h-full w-full scale-[1.08] object-cover object-center ${
                        deepTone
                          ? "brightness-[0.94] contrast-[1.08]"
                          : "brightness-[1.08] contrast-[1.04]"
                      }`}
                    />
                  </div>
                );
              })}
              <div
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 z-20 h-full w-full"
              >
                <div className="h-full w-full bg-[linear-gradient(to_bottom,#000_0%,transparent_14%,transparent_86%,#000_100%)]" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 z-20 h-full w-full bg-[linear-gradient(to_right,#000_0%,transparent_12%,transparent_88%,#000_100%)]"
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-2" aria-label="How it works progress">
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepSelect(i)}
                    aria-label={`Go to step ${step.number}: ${step.title}`}
                    aria-pressed={isActive}
                    className={`relative h-1.5 cursor-pointer overflow-hidden rounded-full transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
                      isActive ? "w-10 bg-white/20" : "w-5 bg-white/25 hover:bg-white/45"
                    }`}
                  >
                    <span
                      ref={(el) => {
                        fillRefs.current[i] = el;
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 origin-left bg-white"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
