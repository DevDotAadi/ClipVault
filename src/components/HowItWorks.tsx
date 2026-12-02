"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL } from "@/config/site";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";
import { ActionButton } from "@/components/ui/ActionButton";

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
    title: "Raw Footage & Hook Mapping",
    body: "Send us your demo, keynote, or founder Loom. We audit every second and map the highest-retention hooks for X, Reels, and Shorts.",
    image: "/process/step-1-hook-mapping.jpg",
    alt: "Astronauts reviewing a glowing holographic film strip and timeline blueprint in orbit",
  },
  {
    id: "02",
    number: "02",
    title: "Native Editing & Motion",
    body: "We cut, pace, caption, and design platform-native edits—not lazy auto-crops—so every clip feels built for the feed it lands in.",
    image: "/process/step-2-native-editing.jpg",
    alt: "Astronaut floating in dark space adjusting vertical, portrait, and widescreen light frames",
  },
  {
    id: "03",
    number: "03",
    title: "Distribution & Clip Network",
    body: "We coordinate launch-day timing, creator/clip seeding, and multi-channel sequencing so your drop hits critical mass in the first 48 hours.",
    image: "/process/step-3-distribution.jpg",
    alt: "Orbital satellite relay transmitting focused light beams toward Earth's horizon",
  },
  {
    id: "04",
    number: "04",
    title: "Launch Day & Compounding",
    body: "We monitor retention curves in real time, double down on winning angles, and roll momentum into ongoing founder distribution.",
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
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasClicked, setHasClicked] = useState(false);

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
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || isHovered || hasClicked || reducedMotion) return;

    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 6500);

    return () => window.clearInterval(id);
  }, [inView, isHovered, hasClicked, reducedMotion]);

  const handleStepSelect = (index: number) => {
    setHasClicked(true);
    setActiveStep(index);
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      data-theme="dark"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-28 scroll-mt-[96px]"
    >
      <VerticalGuides theme="dark" />

      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <div
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left Column: Typography, Accordion & CTA */}
          <div>
            <p className="text-[13px] font-medium tracking-[-0.01em] text-white/45">
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-2 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px]"
            >
              How we run launches end-to-end.
            </h2>

            <div className="mt-10 space-y-5 lg:min-h-[270px]">
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepSelect(i)}
                    className="block w-full text-left"
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span
                      className={`block text-[17px] font-medium transition-colors duration-200 ${isActive
                        ? "text-white"
                        : "text-white/30 hover:text-white/60"
                        }`}
                    >
                      {step.number} — {step.title}
                    </span>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="body"
                          initial={
                            reducedMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            reducedMotion
                              ? undefined
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.26,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 max-w-[380px] text-[14px] leading-[1.6] text-white/55">
                            {step.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <div className="mt-10">
              <ActionButton href={BOOKING_URL} variant="secondary-dark" external>
                Book a call
              </ActionButton>
            </div>
          </div>

          {/* Right Column: Borderless Edge-Blended Image Stage */}
          <div>
            <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-black">
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                return (
                  <motion.img
                    key={step.id}
                    src={step.image}
                    alt={step.alt}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive || reducedMotion ? 1 : 1.03,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`absolute inset-0 h-full w-full object-cover brightness-[1.08] contrast-[1.04] ${isActive ? "" : "pointer-events-none"
                      }`}
                  />
                );
              })}

              {/* Tight Edge-Only #000000 Linear Fades (10% stops, center untouched) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#000000_0%,transparent_10%,transparent_90%,#000000_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#000000_0%,transparent_10%,transparent_90%,#000000_100%)]"
              />
            </div>

            {/* Minimal 4-Segment Progress Bar */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {STEPS.map((step, i) => {
                const isActive = i === activeStep;
                const isAutoAdvancing =
                  inView && !isHovered && !hasClicked && !reducedMotion;

                if (!isActive) {
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleStepSelect(i)}
                      aria-label={`Go to step ${step.number}`}
                      className="h-[2.5px] w-7 cursor-pointer rounded-full bg-white/15 transition-colors hover:bg-white/35"
                    />
                  );
                }

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepSelect(i)}
                    aria-label={`Go to step ${step.number}`}
                    className="relative h-[2.5px] w-12 cursor-pointer overflow-hidden rounded-full bg-white/20"
                  >
                    {isAutoAdvancing ? (
                      <motion.span
                        key={`fill-${activeStep}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 6.5, ease: "linear" }}
                        className="absolute inset-y-0 left-0 rounded-full bg-white"
                      />
                    ) : (
                      <span className="absolute inset-y-0 left-0 w-full rounded-full bg-white" />
                    )}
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
