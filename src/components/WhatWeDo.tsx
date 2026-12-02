"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BOOKING_URL } from "@/config/site";
import { ActionButton } from "@/components/ui/ActionButton";
import { CASE_STUDIES } from "@/content/case-studies";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const HELVETICA = '"Helvetica Neue", Helvetica, Arial, sans-serif';

function EyeFilledIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 18 18"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.603 7.517C15.542 5.644 13.143 3 8.995 3S2.448 5.644 1.387 7.517a2.98 2.98 0 0 0 0 2.966C2.448 12.356 4.847 15 8.995 15s6.547-2.644 7.608-4.517a2.98 2.98 0 0 0 0-2.966M8.995 12a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
    </svg>
  );
}

function MessageCircleFilledIcon({
  className = "h-3.5 w-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

function Repeat2Icon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m2 9 3-3 3 3" />
      <path d="M13 18H7a2 2 0 0 1-2-2V6" />
      <path d="m22 15-3 3-3-3" />
      <path d="M11 6h6a2 2 0 0 1 2 2v10" />
    </svg>
  );
}

function HeartFilledIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function BookmarkFilledIcon({
  className = "h-3.5 w-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  );
}

interface LaunchSlide {
  id: string;
  label: string;
  image: string;
  video: string;
  views: string;
  replies: string;
  reposts: string;
  likes: string;
  bookmarks: string;
}

const VIRAL_CASE_CONFIG: Array<{
  id: string;
  title: string;
  localPoster?: string;
  localVideo?: string;
  views: string;
  replies: string;
  reposts: string;
  likes: string;
  bookmarks: string;
}> = [
  {
    id: "gpt-6-astra",
    title: "GPT 6 Astra",
    localPoster: "/case-studies/gpt-6-astra-thumb.jpg",
    localVideo: "/case-studies/gpt-6-astra-clip.mp4",
    views: "140M",
    replies: "8.2K",
    reposts: "24K",
    likes: "312K",
    bookmarks: "48K",
  },
  {
    id: "subvocal",
    title: "Subvocal",
    views: "12.2M",
    replies: "2.4K",
    reposts: "2.8K",
    likes: "26.1K",
    bookmarks: "12.5K",
  },
  {
    id: "manus",
    title: "Manus",
    localPoster: "/case-studies/manus-poster.jpg",
    localVideo: "/case-studies/manus.mp4",
    views: "5.7M",
    replies: "1.4K",
    reposts: "6.2K",
    likes: "48K",
    bookmarks: "11K",
  },
  {
    id: "devin",
    title: "Devin",
    localPoster: "/case-studies/devin-poster.jpg",
    localVideo: "/case-studies/devin-cognition.mp4",
    views: "31.5M",
    replies: "4K",
    reposts: "9.5K",
    likes: "42K",
    bookmarks: "25K",
  },
];

const LAUNCH_SLIDES: LaunchSlide[] = VIRAL_CASE_CONFIG.map((cfg) => {
  const cs = CASE_STUDIES.find((entry) => entry.id === cfg.id);
  return {
    id: cfg.id,
    label: cfg.title,
    image: cfg.localPoster ?? cs?.mediaUrl ?? "/case-studies/gpt-6-astra-thumb.jpg",
    video: cfg.localVideo ?? cs?.videoUrl ?? "/case-studies/gpt-6-astra-clip.mp4",
    views: cfg.views,
    replies: cfg.replies,
    reposts: cfg.reposts,
    likes: cfg.likes,
    bookmarks: cfg.bookmarks,
  };
});

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

function MetricBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [cutCount, setCutCount] = useState(30);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!inView || reduced) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 950;
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      setCutCount(Math.round(30 * easeOut(elapsed)));
      if (elapsed < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduced]);

  const filled = reduced || inView;

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <div className="flex w-full items-center justify-between px-0.5 text-[13px] font-medium leading-none text-[#f2f2f2]">
        <span className="truncate">Native clips delivered in 48 hours</span>
        <span className="ml-3 shrink-0 tabular-nums">
          {reduced ? 30 : cutCount}+
        </span>
      </div>
      <div
        aria-hidden="true"
        className="h-2 w-full overflow-hidden rounded-[32px] bg-white/10"
      >
        <div
          className="h-2 rounded-[64px] bg-white"
          style={{
            width: filled ? "78%" : "0%",
            transition: reduced
              ? "none"
              : "width 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>
    </div>
  );
}

function LaunchPreview() {
  const SLIDE_DURATION = 4500;
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const clearPrevRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const cycleStartRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const fillRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const activeIndexRef = useRef(0);
  const goToSlideRef = useRef<(nextIdx: number, dir?: "next" | "prev") => void>(() => {});

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const goToSlide = (nextIdx: number, dir?: "next" | "prev") => {
    const total = LAUNCH_SLIDES.length;
    const normalized = ((nextIdx % total) + total) % total;
    setActiveIndex((curr) => {
      if (curr === normalized) {
        cycleStartRef.current = performance.now();
        const fill = fillRefs.current[curr];
        if (fill) {
          fill.style.transform = "scaleX(0)";
          fill.dataset.progress = "0";
        }
        return curr;
      }
      const nextDir = dir ?? (normalized > curr ? "next" : "prev");
      setDirection(nextDir);
      setPrevIndex(curr);
      if (clearPrevRef.current) clearTimeout(clearPrevRef.current);
      clearPrevRef.current = setTimeout(() => setPrevIndex(null), 470);
      activeIndexRef.current = normalized;
      cycleStartRef.current = performance.now();
      fillRefs.current.forEach((fill, i) => {
        if (fill) {
          fill.style.transform = "scaleX(0)";
          fill.dataset.progress = i === normalized ? "0" : "0";
        }
      });
      return normalized;
    });
  };

  goToSlideRef.current = goToSlide;

  useEffect(() => {
    return () => {
      if (clearPrevRef.current) clearTimeout(clearPrevRef.current);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    cycleStartRef.current = performance.now();
  }, []);

  useEffect(() => {
    if (reduced) {
      fillRefs.current.forEach((fill) => {
        if (fill) {
          fill.style.transform = "scaleX(0)";
          fill.dataset.progress = "0";
        }
      });
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = (now: number) => {
      const paused = isPaused || document.hidden;
      if (paused) {
        const currentProgress = parseFloat(fillRefs.current[activeIndexRef.current]?.dataset.progress ?? "0");
        cycleStartRef.current = now - currentProgress * SLIDE_DURATION;
      } else {
        const elapsed = now - cycleStartRef.current;
        const progress = Math.min(1, Math.max(0, elapsed / SLIDE_DURATION));
        const fill = fillRefs.current[activeIndexRef.current];
        if (fill) {
          fill.style.transform = `scaleX(${progress})`;
          fill.dataset.progress = String(progress);
        }
        if (progress >= 1) {
          const nextIdx = (activeIndexRef.current + 1) % LAUNCH_SLIDES.length;
          goToSlideRef.current(nextIdx, "next");
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [isPaused, reduced]);

  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === activeIndex && !reduced) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIndex, reduced]);

  const currentSlide = LAUNCH_SLIDES[activeIndex];
  const enterAnim =
    direction === "next" ? "clipvault-slide-in-next" : "clipvault-slide-in-prev";
  const exitAnim =
    direction === "next" ? "clipvault-slide-out-next" : "clipvault-slide-out-prev";

  return (
    <div
      className="relative flex min-h-[400px] items-center justify-center sm:min-h-[440px] lg:h-full lg:min-h-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Atomik-proportioned phone column: bleeds cleanly off the bottom card edge */}
      <div className="relative mx-auto flex w-full max-w-[396px] flex-col items-center gap-5 pt-4 pb-8 lg:absolute lg:left-[calc(50%-16px)] lg:top-[68px] lg:-translate-x-1/2 lg:py-5">
        {/* Frosted Phone Frame Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[535px] w-[320px] -translate-x-1/2 rounded-t-[42px] bg-[rgba(194,194,194,0.1)] backdrop-blur-[4px]"
        />

        {/* Top Phone Speaker Pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 h-[28px] w-[112px] shrink-0 rounded-full bg-white/10"
        />

        {/* Floating Curved-Glass Video Card (clickable to advance slides) */}
        <button
          type="button"
          onClick={() =>
            goToSlide((activeIndex + 1) % LAUNCH_SLIDES.length, "next")
          }
          aria-label={`Next launch preview (currently ${currentSlide.label})`}
          className="group/preview relative z-10 h-[242px] w-full shrink-0 cursor-pointer overflow-hidden rounded-[24px] bg-black text-left shadow-[0_4px_6px_rgba(0,0,0,0.2),0_0_24px_rgba(0,0,0,0.2)] outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:h-[258px]"
        >
          {LAUNCH_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const isExiting = index === prevIndex && index !== activeIndex;
            const animateEnter = isActive && prevIndex !== null && !reduced;
            const animateExit = isExiting && !reduced;

            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 ${
                  animateEnter
                    ? enterAnim
                    : animateExit
                    ? exitAnim
                    : isActive
                    ? "z-[2] opacity-100"
                    : "z-0 opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.label}
                  fill
                  sizes="(min-width: 640px) 396px, calc(100vw - 80px)"
                  quality={100}
                  unoptimized
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {!reduced && (
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    src={slide.video}
                    poster={slide.image}
                    muted
                    loop
                    playsInline
                    preload={index === 0 ? "metadata" : "none"}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            );
          })}

          {/* Bottom gradient overlay + post stats */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[102px] bg-gradient-to-t from-black/80 via-black/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-center gap-4 px-3 pb-3.5 text-[13px] font-medium leading-[1.2] text-white sm:gap-5">
            <span className="inline-flex items-center gap-1.5 overflow-hidden">
              <EyeFilledIcon className="h-[15px] w-[15px] shrink-0 text-white" />
              <span
                key={`views-${currentSlide.id}`}
                className="clipvault-stat-tick inline-block"
              >
                {currentSlide.views}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 overflow-hidden">
              <MessageCircleFilledIcon className="h-[15px] w-[15px] shrink-0 text-white" />
              <span
                key={`replies-${currentSlide.id}`}
                className="clipvault-stat-tick inline-block"
              >
                {currentSlide.replies}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 overflow-hidden">
              <Repeat2Icon className="h-[15px] w-[15px] shrink-0 text-white" />
              <span
                key={`reposts-${currentSlide.id}`}
                className="clipvault-stat-tick inline-block"
              >
                {currentSlide.reposts}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 overflow-hidden">
              <HeartFilledIcon className="h-[15px] w-[15px] shrink-0 text-white" />
              <span
                key={`likes-${currentSlide.id}`}
                className="clipvault-stat-tick inline-block"
              >
                {currentSlide.likes}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 overflow-hidden">
              <BookmarkFilledIcon className="h-[15px] w-[15px] shrink-0 text-white" />
              <span
                key={`bookmarks-${currentSlide.id}`}
                className="clipvault-stat-tick inline-block"
              >
                {currentSlide.bookmarks}
              </span>
            </span>
          </div>

          {/* Atomik Signature 3D Glass Bevel Lip & Soft Inner Rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.22),inset_-2px_-2px_4px_rgba(0,0,0,0.25)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] ring-1 ring-inset ring-black/30"
          />
        </button>

        {/* Slide indicators */}
        <div className="relative z-10 flex shrink-0 items-center justify-center gap-1.5">
          {LAUNCH_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const showLabel = hoveredIndex === index;
            return (
              <div key={slide.id} className="relative flex items-center justify-center">
                {showLabel && (
                  <span className="pointer-events-none absolute bottom-full mb-2 whitespace-nowrap rounded-full bg-[#0d1017]/85 px-2.5 py-1 font-sans text-[11.5px] font-medium tracking-[-0.01em] text-white/90 backdrop-blur-md">
                    {slide.label}
                  </span>
                )}
                <button
                  type="button"
                  aria-label={`Show slide ${index + 1} of ${LAUNCH_SLIDES.length}: ${slide.label}`}
                  aria-pressed={isActive}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  onClick={() => goToSlide(index)}
                  className={`relative h-2 cursor-pointer overflow-hidden rounded-full transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 motion-reduce:transition-none ${
                    isActive ? "w-8 bg-white/20" : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                >
                  <span
                    ref={(el) => {
                      fillRefs.current[index] = el;
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 origin-left bg-white"
                    style={{ transform: "scaleX(0)" }}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <p className="relative z-20 mt-3 text-center text-[11px] tracking-[-0.01em] text-white/45">
          Reference launches. Playbooks we replicate.
        </p>

        {/* Peeking Skeleton Cards Inside Bottom of Phone */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 hidden w-[320px] shrink-0 flex-col gap-3 px-5 lg:flex"
        >
          <div className="h-20 w-full rounded-xl bg-white/10" />
          <div className="h-20 w-full rounded-xl bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export default function WhatWeDo() {
  return (
    <Section
      id="what-we-do"
      theme="light"
      labelledBy="what-we-do-heading"
      withScrollMargin
      withTopDivider
    >
      <div style={{ fontFamily: HELVETICA }}>
        <Reveal>
          <div className="flex flex-col gap-5 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-normal tracking-[-0.01em] text-[#737373]">
                Our services
              </p>
              <h2
                id="what-we-do-heading"
                className="mt-2 text-[34px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.08] text-[#0A0A0A]"
                style={{ fontSize: "clamp(2.125rem, 3.2vw, 2.5rem)" }}
              >
                You ship the product.
                <br />
                We own the feed.
              </h2>
            </div>
            <ActionButton
              href={BOOKING_URL}
              variant="secondary-light"
              external
              className="self-start sm:self-end"
            >
              Book a call
            </ActionButton>
          </div>
        </Reveal>

        <div className="flex flex-col gap-2.5">
          {/* Card 1: Launch Sprints */}
          <Reveal delay={40}>
            <article className="group relative overflow-hidden rounded-[16px] bg-[#06101a] text-white ring-1 ring-inset ring-white/[0.08] transition-[box-shadow] duration-300 hover:ring-white/[0.16] lg:h-[560px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <Image
                  src="/what-we-do/launch-virality-bg.png"
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 100vw, 1240px"
                  className="h-full w-full object-cover object-center sm:blur-[4px]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(95deg, rgba(6,16,26,0.72) 0%, rgba(6,16,26,0.28) 46%, rgba(6,16,26,0.06) 100%)",
                  }}
                />
              </div>

              <div className="relative z-10 flex flex-col lg:grid lg:h-full lg:grid-cols-2">
                <div className="flex shrink-0 justify-center px-8 py-12 sm:px-12 lg:h-full lg:items-center lg:py-0">
                  <div className="flex w-full max-w-[400px] flex-col items-start gap-7">
                    <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.025em] leading-normal text-white">
                      Launch Sprints
                    </h3>
                    <p className="text-[15px] font-normal leading-[1.5] text-white/70">
                      Product launches, demos, and keynotes cut into native
                      clips across X, Reels, Shorts, and LinkedIn.
                    </p>
                    <MetricBar />
                    <ActionButton href="/services/launch-sprints" variant="secondary-dark-glass">
                      Learn more
                    </ActionButton>
                  </div>
                </div>

                <LaunchPreview />
              </div>
            </article>
          </Reveal>

          {/* Bottom 2-Column Square Bento Cards */}
          <div className="grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-2">
            {/* Card 2: Clipping */}
            <Reveal delay={60} className="h-full">
              <article className="group relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[16px] bg-black p-6 text-white ring-1 ring-inset ring-white/[0.08] transition-[box-shadow] duration-300 hover:ring-white/[0.16] sm:aspect-square sm:min-h-0 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <Image
                    src="/mission-2.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                </div>

                <div className="relative z-20 mt-auto flex flex-col gap-3 pt-6">
                  <h3 className="text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] leading-normal text-white">
                    Clipping &amp; UGC
                  </h3>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-[330px] text-[14px] sm:text-[14.5px] font-normal leading-[1.5] text-white/80">
                      Daily clips and creator videos shipped natively across
                      Reels, TikTok, and Shorts.
                    </p>
                    <ActionButton href="/services/clipping-ugc" variant="secondary-dark-glass">
                      Learn more
                    </ActionButton>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Card 3: Founder Media */}
            <Reveal delay={90} className="h-full">
              <article className="group relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[16px] bg-black p-6 text-white ring-1 ring-inset ring-white/[0.08] transition-[box-shadow] duration-300 hover:ring-white/[0.16] sm:aspect-square sm:min-h-0 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <Image
                    src="/mission-3.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                </div>

                <div className="relative z-20 mt-auto flex flex-col gap-3 pt-6">
                  <h3 className="text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] leading-normal text-white">
                    Founder Media
                  </h3>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-[330px] text-[14px] sm:text-[14.5px] font-normal leading-[1.5] text-white/80">
                      Executive video, podcast clips, and founder distribution
                      across X, LinkedIn, and YouTube.
                    </p>
                    <ActionButton
                      href="/services/founder-media"
                      variant="secondary-dark-glass"
                    >
                      Learn more
                    </ActionButton>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
