"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BOOKING_URL, BEYOND_SEARCH_URL } from "@/config/site";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const HELVETICA = '"Helvetica Neue", Helvetica, Arial, sans-serif';

function ChevronRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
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
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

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

function TrendingUpIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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
      className={className}
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function LayersIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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
      className={className}
    >
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </svg>
  );
}

function FilmIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M7 3v18" />
      <path d="M3 7.5h4" />
      <path d="M3 12h18" />
      <path d="M3 16.5h4" />
      <path d="M17 3v18" />
      <path d="M17 7.5h4" />
      <path d="M17 16.5h4" />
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

const LAUNCH_SLIDES: LaunchSlide[] = [
  {
    id: "gpt-6-astra",
    label: "GPT-6 Astra launch clip preview",
    image: "/case-studies/gpt-6-astra-thumb.jpg",
    video: "/case-studies/gpt-6-astra-clip.mp4",
    views: "13M",
    replies: "2.1K",
    reposts: "8.4K",
    likes: "96K",
    bookmarks: "14K",
  },
  {
    id: "manus",
    label: "Manus launch clip preview",
    image: "/case-studies/manus-poster.jpg",
    video: "/case-studies/manus.mp4",
    views: "5.7M",
    replies: "1.4K",
    reposts: "6.2K",
    likes: "48K",
    bookmarks: "11K",
  },
  {
    id: "rabbit-r1",
    label: "Rabbit R1 launch clip preview",
    image: "/case-studies/rabbit-r1-poster.jpg",
    video: "/case-studies/rabbit-r1.mp4",
    views: "8.2M",
    replies: "1.9K",
    reposts: "5.1K",
    likes: "62K",
    bookmarks: "9.4K",
  },
  {
    id: "devin",
    label: "Devin launch clip preview",
    image: "/case-studies/devin-poster.jpg",
    video: "/case-studies/devin.mp4",
    views: "11.4M",
    replies: "2.8K",
    reposts: "9.3K",
    likes: "84K",
    bookmarks: "18K",
  },
];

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
        <span className="truncate">Launch-week output</span>
        <span className="ml-3 shrink-0 tabular-nums">
          {reduced ? 30 : cutCount}+ cuts / 48h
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [isPaused, setIsPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const clearPrevRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const goToSlide = (nextIdx: number, dir?: "next" | "prev") => {
    setActiveIndex((curr) => {
      if (curr === nextIdx) return curr;
      setDirection(dir ?? (nextIdx > curr ? "next" : "prev"));
      setPrevIndex(curr);
      if (clearPrevRef.current) clearTimeout(clearPrevRef.current);
      clearPrevRef.current = setTimeout(() => setPrevIndex(null), 470);
      return nextIdx;
    });
  };

  useEffect(() => {
    return () => {
      if (clearPrevRef.current) clearTimeout(clearPrevRef.current);
    };
  }, []);

  useEffect(() => {
    if (isPaused || reduced) return;
    const timer = setInterval(() => {
      setActiveIndex((curr) => {
        const nextIdx = (curr + 1) % LAUNCH_SLIDES.length;
        setDirection("next");
        setPrevIndex(curr);
        if (clearPrevRef.current) clearTimeout(clearPrevRef.current);
        clearPrevRef.current = setTimeout(() => setPrevIndex(null), 470);
        return nextIdx;
      });
    }, 4500);
    return () => clearInterval(timer);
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
                    ? `z-20 ${enterAnim}`
                    : animateExit
                      ? `z-10 ${exitAnim} pointer-events-none`
                      : isActive
                        ? "z-20 opacity-100"
                        : "z-0 opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.label}
                  fill
                  sizes="(max-width: 1024px) 100vw, 406px"
                  className="object-cover"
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
                    preload={isActive ? "auto" : "none"}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            );
          })}

          {/* Atomik signature frosted bottom mask blur + gradient contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-black/30 backdrop-blur-[24px] [mask-image:linear-gradient(to_bottom,transparent_48%,black_80%)]"
          />

          {/* Top-left Frosted Views Pill with Keyed Roll */}
          <div className="pointer-events-none absolute left-4 top-4 z-30 flex h-[30px] items-center gap-1.5 overflow-hidden rounded-full bg-white/85 px-3 text-[14px] font-semibold leading-none text-black shadow-[0_0_16px_rgba(0,0,0,0.3)] backdrop-blur-xs tabular-nums">
            <EyeFilledIcon className="h-[15px] w-[15px] shrink-0 text-black" />
            <span
              key={`views-${currentSlide.id}`}
              className="clipvault-stat-tick inline-block"
            >
              Benchmark · {currentSlide.views}
            </span>
          </div>

          {/* Bottom Filled White Engagement Row with Keyed Roll */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex h-12 items-center justify-between px-5 text-[13px] font-medium text-white tabular-nums">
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

        {/* Interactive 4-Dot Carousel Indicator with Live Sweep */}
        <div
          role="tablist"
          aria-label="Featured launch previews"
          className="relative z-10 flex shrink-0 items-center justify-center gap-1.5"
        >
          {LAUNCH_SLIDES.map((slide, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Show ${slide.label}`}
                onClick={() => goToSlide(index)}
                className={`relative h-2 cursor-pointer overflow-hidden rounded-full bg-white/20 transition-all duration-300 hover:bg-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 motion-reduce:transition-none ${
                  selected ? "w-5" : "w-2"
                }`}
              >
                {selected && (
                  <span
                    key={`${slide.id}-${activeIndex}`}
                    className="clipvault-dot-progress absolute inset-0 origin-left bg-white"
                    style={{
                      animationPlayState: isPaused ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <p className="relative z-10 -mt-3 text-[11px] font-normal text-white/40">
          Launch formats we study &amp; model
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

const ONGOING_METRICS = [
  { label: "Monthly output", value: "60+ clips", Icon: FilmIcon },
  { label: "Turnaround", value: "48 hours", Icon: TrendingUpIcon },
  { label: "Active channels", value: "X · IG · YT", Icon: LayersIcon },
  { label: "Formats", value: "9:16 & 16:9", Icon: FilmIcon },
];

function OngoingVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [autoPct, setAutoPct] = useState(84);
  const [manualPct, setManualPct] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView || manualPct !== null) return;
    let frameId = 0;
    const start = performance.now();
    const cycleMs = 7200;
    const easeInOut = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = (now: number) => {
      const m = (now - start) % cycleMs;
      let r = 1;
      if (m < 2600) r = easeInOut(m / 2600);
      else if (m < 4800) r = 1;
      else if (m < 6400) r = 1 - easeInOut((m - 4800) / 1600);
      else r = 0;

      setAutoPct(32 + (84 - 32) * r);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reduced, manualPct]);

  const pct = reduced ? 84 : (manualPct ?? autoPct);
  const displayPct = Math.round(pct);
  const weeklyClips = Math.round(5 + ((pct - 32) / (84 - 32)) * (13 - 5));

  const staggerStyle = (step: number) => ({
    opacity: reduced || inView ? 1 : 0,
    transform: reduced || inView ? "translateY(0)" : "translateY(5px)",
    transition: reduced
      ? "none"
      : `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${step * 55}ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${step * 55}ms`,
  });

  return (
    <div
      ref={ref}
      style={{
        opacity: reduced || inView ? 1 : 0,
        transform:
          reduced || inView
            ? undefined
            : "translateY(8px) scale(0.97)",
        transition: reduced
          ? "none"
          : "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 500ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease",
      }}
      className="mx-auto mt-4 w-full max-w-[350px] overflow-hidden rounded-2xl border border-white/[0.15] bg-[rgba(26,26,26,0.75)] shadow-[0_24px_50px_rgba(0,0,0,0.45)] backdrop-blur-[7px] hover:border-white/25 sm:mt-0 sm:absolute sm:left-1/2 sm:top-[calc(50%-62px)] sm:z-10 sm:-translate-x-1/2 sm:-translate-y-1/2"
    >
      <div className="flex items-center gap-3.5 p-4" style={staggerStyle(0)}>
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-white/15">
          <Image
            src="/case-studies/avatars/scott-wu.png"
            alt="Founder avatar"
            width={36}
            height={36}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-0.5 leading-normal">
          <p className="truncate text-[14px] font-medium text-white">
            Clip Vault Engine
          </p>
          <p className="text-xs font-normal text-white/60">
            Standard monthly cadence
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 border-t border-white/[0.15]">
        {ONGOING_METRICS.map((m, i) => {
          const CellIcon = m.Icon;
          return (
            <div
              key={m.label}
              style={staggerStyle(i + 1)}
              className={`group/cell flex min-w-0 flex-col items-start gap-1.5 p-4 transition-colors duration-150 hover:bg-white/[0.04] ${
                i < 2 ? "border-b border-white/[0.15]" : ""
              } ${i % 2 === 0 ? "border-r border-white/[0.15]" : ""}`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <p className="truncate text-xs font-medium leading-none text-white/60 transition-colors duration-150 group-hover/cell:text-white/80">
                  {m.label}
                </p>
                <CellIcon className="h-[14px] w-[14px] shrink-0 text-white/60 transition-colors duration-150 group-hover/cell:text-white/95" />
              </div>
              <p className="whitespace-nowrap text-[14px] font-semibold leading-[1.5] text-white tabular-nums">
                {m.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-[11px] border-t border-white/[0.15] p-5 sm:p-6">
        <div
          className="flex items-center justify-between whitespace-nowrap text-xs leading-none text-white"
          style={staggerStyle(5)}
        >
          <span className="font-medium">Weekly ship queue</span>
          <span className="font-medium tabular-nums">{displayPct}%</span>
        </div>
        <div
          style={staggerStyle(6)}
          className="group/slider relative h-2 w-full rounded-[32px] bg-white/10 transition-shadow has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white/80 has-[:focus-visible]:ring-offset-4 has-[:focus-visible]:ring-offset-[#1a1a1a]"
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 rounded-[64px] bg-white/30"
            style={{ width: `${pct.toFixed(2)}%` }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 h-2 w-4 -translate-x-1/2 -translate-y-1/2 rounded-[64px] bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.3)]"
            style={{ left: `${pct.toFixed(2)}%` }}
          />
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={displayPct}
            aria-label="Weekly ship queue"
            aria-valuetext={`${displayPct}% — ${weeklyClips} / 15 clips this week`}
            onChange={(e) => setManualPct(Number(e.target.value))}
            onBlur={() => setManualPct(null)}
            className="absolute inset-x-0 -inset-y-3 z-10 h-8 w-full cursor-pointer opacity-0"
          />
        </div>
        <p
          className="whitespace-nowrap text-xs font-medium leading-none text-white tabular-nums"
          style={staggerStyle(7)}
        >
          {weeklyClips} / 15 clips this week
        </p>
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
                What we do
              </p>
              <h2
                id="what-we-do-heading"
                className="mt-2 text-[34px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.08] text-[#0A0A0A]"
                style={{ fontSize: "clamp(2.125rem, 3.2vw, 2.5rem)" }}
              >
                Distribution is the moat.
                <br />
                We build yours.
              </h2>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex h-[38px] shrink-0 items-center gap-1.5 self-start rounded-full bg-[#F3F3F5] px-4 text-[13px] font-medium text-[#0A0A0A] transition-[background-color,transform] duration-150 hover:bg-[#E7E7EB] active:scale-[0.98] sm:self-end"
            >
              <span>Book a call</span>
              <ChevronRight className="h-3.5 w-3.5 text-[#737373] transition-[transform,color] duration-150 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover/btn:translate-x-[2px] group-hover/btn:text-[#0A0A0A] motion-reduce:transition-none" />
            </a>
          </div>
        </Reveal>

        <div className="flex flex-col gap-2.5">
          {/* Card 1: Launch Week Virality */}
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
                      Launch Week Sprints
                    </h3>
                    <p className="text-[15px] font-normal leading-[1.5] text-white/70">
                      You ship the product. We take your demo, keynote, or
                      funding drop and turn it into a week of native clips
                      built for X, Reels, Shorts &amp; LinkedIn.
                    </p>
                    <MetricBar />
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-white/[0.08] px-4 text-[13px] font-medium text-white backdrop-blur-[3px] transition-[background-color,transform] duration-150 hover:bg-white/[0.15] active:scale-[0.98]"
                    >
                      <span>Book launch sprint</span>
                      <ChevronRight className="h-3.5 w-3.5 text-white/75 transition-[transform,color] duration-150 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover/btn:translate-x-[2px] group-hover/btn:text-white motion-reduce:transition-none" />
                    </a>
                  </div>
                </div>

                <LaunchPreview />
              </div>
            </article>
          </Reveal>

          {/* Bottom 2-Column Square Bento Cards */}
          <div className="grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-2">
            {/* Card 2: Ongoing Clipping */}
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
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(0,0,0,0) 42%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0.92) 88%, #000000 100%)",
                    }}
                  />
                </div>

                <OngoingVisual />

                <div className="relative z-20 mt-auto flex flex-col gap-3 pt-6">
                  <h3 className="text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] leading-normal text-white">
                    Ongoing Clipping
                  </h3>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-[330px] text-[14px] sm:text-[15px] font-normal leading-[1.5] text-white/80">
                      Send us your raw demos, podcasts, or founder calls. We
                      pull the sharpest moments and ship them daily across X,
                      Reels &amp; Shorts.
                    </p>
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/[0.08] px-4 text-[13px] font-medium text-white backdrop-blur-[3px] transition-[background-color,transform] duration-150 hover:bg-white/[0.15] active:scale-[0.98]"
                    >
                      <span>Learn more</span>
                      <ChevronRight className="h-3.5 w-3.5 text-white/75 transition-[transform,color] duration-150 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover/btn:translate-x-[2px] group-hover/btn:text-white motion-reduce:transition-none" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Card 3: Beyond Search Builds */}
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
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.82) 78%, #000000 100%)",
                    }}
                  />
                </div>

                <div className="relative z-20 mt-auto flex flex-col gap-3 pt-6">
                  <h3 className="text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] leading-normal text-white">
                    Beyond Search Builds
                  </h3>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-[330px] text-[14px] sm:text-[15px] font-normal leading-[1.5] text-white/80">
                      Launch spikes fade in a week. We pair your video engine
                      with AI search visibility so buyers still find you months
                      later.
                    </p>
                    <a
                      href={BEYOND_SEARCH_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/[0.08] px-4 text-[13px] font-medium text-white backdrop-blur-[3px] transition-[background-color,transform] duration-150 hover:bg-white/[0.15] active:scale-[0.98]"
                    >
                      <span>Beyond Search</span>
                      <ChevronRight className="h-3.5 w-3.5 text-white/75 transition-[transform,color] duration-150 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover/btn:translate-x-[2px] group-hover/btn:text-white motion-reduce:transition-none" />
                    </a>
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
