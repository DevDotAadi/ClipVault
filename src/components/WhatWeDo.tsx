"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaXTwitter, FaInstagram, FaYoutube } from "react-icons/fa6";
import { BOOKING_URL, BEYOND_SEARCH_URL } from "@/config/site";
import { CASE_STUDIES } from "@/content/case-studies";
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

function ScissorsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="6" cy="6" r="3" />
      <path d="M8.12 8.12 12 12" />
      <path d="M20 4 8.12 15.88" />
      <circle cx="6" cy="18" r="3" />
      <path d="M14.8 14.8 20 20" />
    </svg>
  );
}

function ClapperboardIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
      <path d="m6.2 5.3 3.1 3.9" />
      <path d="m12.4 3.4 3.1 4" />
      <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

function ClockIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function Share2Icon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </svg>
  );
}

function MonitorSmartphoneIcon({
  className = "h-3.5 w-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" />
      <path d="M10 19v-3.96 3.15" />
      <path d="M7 19h5" />
      <rect width="6" height="10" x="16" y="12" rx="2" />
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
    views: "12.2M",
    replies: "2.4K",
    reposts: "2.8K",
    likes: "26.1K",
    bookmarks: "12.5K",
  },
  {
    id: "manus",
    localPoster: "/case-studies/manus-poster.jpg",
    localVideo: "/case-studies/manus.mp4",
    views: "5.7M",
    replies: "1.4K",
    reposts: "6.2K",
    likes: "48K",
    bookmarks: "11K",
  },
  {
    id: "rabbit-r1",
    localPoster: "/case-studies/rabbit-r1-poster.jpg",
    localVideo: "/case-studies/rabbit-r1.mp4",
    views: "5.4M",
    replies: "1.9K",
    reposts: "5.1K",
    likes: "62K",
    bookmarks: "9.4K",
  },
];

const LAUNCH_SLIDES: LaunchSlide[] = VIRAL_CASE_CONFIG.map((cfg) => {
  const cs = CASE_STUDIES.find((entry) => entry.id === cfg.id);
  return {
    id: cfg.id,
    label: cs ? `${cs.company} launch clip preview` : `${cfg.id} launch clip`,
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

function FlipNumber({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex overflow-hidden tabular-nums ${className}`}>
      {value.split("").map((ch, i) => (
        <span
          key={`${i}-${ch}`}
          className="clipvault-flip-digit inline-block whitespace-pre motion-reduce:animate-none"
        >
          {ch}
        </span>
      ))}
    </span>
  );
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

          {/* Top-left Frosted Views Pill (clean eye + count only) */}
          <div className="pointer-events-none absolute left-4 top-4 z-30 flex h-[30px] items-center gap-1.5 overflow-hidden rounded-full bg-white/85 px-3 text-[14px] font-semibold leading-none text-black shadow-[0_0_16px_rgba(0,0,0,0.3)] backdrop-blur-xs tabular-nums">
            <EyeFilledIcon className="h-[15px] w-[15px] shrink-0 text-black" />
            <span
              key={`views-${currentSlide.id}`}
              className="clipvault-stat-tick inline-block"
            >
              {currentSlide.views}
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

function OngoingVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [capacity, setCapacity] = useState(75);
  const [isDragging, setIsDragging] = useState(false);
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

  const updateCapacityFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.round(Math.max(25, Math.min(100, rawPct)));
    setCapacity(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateCapacityFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateCapacityFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setCapacity((c) => Math.min(100, c + 5));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setCapacity((c) => Math.max(25, c - 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setCapacity(25);
    } else if (e.key === "End") {
      e.preventDefault();
      setCapacity(100);
    }
  };

  const monthlyClips = Math.round((capacity / 100) * 120);
  const weeklyClips = Math.round(monthlyClips / 4);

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
          reduced || inView ? undefined : "translateY(8px) scale(0.97)",
        transition: reduced
          ? "none"
          : "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="relative mx-auto mt-4 w-full max-w-[335px] divide-y divide-white/[0.08] overflow-hidden rounded-[20px] bg-gradient-to-b from-[#1C1F26]/85 via-[#111318]/82 to-[#0A0B0E]/90 shadow-[0_28px_64px_-12px_rgba(0,0,0,0.8),0_6px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] ring-1 ring-white/[0.14] backdrop-blur-2xl sm:mt-0 sm:absolute sm:left-1/2 sm:top-[calc(50%-62px)] sm:z-10 sm:-translate-x-1/2 sm:-translate-y-1/2"
    >
      {/* Top-edge specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      {/* Header with monochrome Clip Vault mark */}
      <div className="flex items-center gap-3.5 p-4" style={staggerStyle(0)}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-white/15 to-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] ring-1 ring-white/15">
          <ScissorsIcon className="h-4 w-4 text-white" />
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

      {/* 2x2 Metric Grid with unique icons & platform badges */}
      <div className="grid grid-cols-2">
        <div
          style={staggerStyle(1)}
          className="group/cell flex min-w-0 flex-col items-start gap-1.5 border-b border-r border-white/[0.08] p-4 transition-colors duration-150 hover:bg-white/[0.04]"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <p className="truncate text-xs font-medium leading-none text-white/60 transition-colors duration-150 group-hover/cell:text-white/80">
              Monthly output
            </p>
            <ClapperboardIcon className="h-3.5 w-3.5 shrink-0 text-white/40 transition-colors duration-150 group-hover/cell:text-white/85" />
          </div>
          <p className="whitespace-nowrap text-[14px] font-semibold leading-[1.5] text-white tabular-nums">
            <FlipNumber value={`${monthlyClips}`} /> clips
          </p>
        </div>

        <div
          style={staggerStyle(2)}
          className="group/cell flex min-w-0 flex-col items-start gap-1.5 border-b border-white/[0.08] p-4 transition-colors duration-150 hover:bg-white/[0.04]"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <p className="truncate text-xs font-medium leading-none text-white/60 transition-colors duration-150 group-hover/cell:text-white/80">
              Turnaround
            </p>
            <ClockIcon className="h-3.5 w-3.5 shrink-0 text-white/40 transition-colors duration-150 group-hover/cell:text-white/85" />
          </div>
          <p className="whitespace-nowrap text-[14px] font-semibold leading-[1.5] text-white tabular-nums">
            48 hours
          </p>
        </div>

        <div
          style={staggerStyle(3)}
          className="group/cell flex min-w-0 flex-col items-start gap-1.5 border-r border-white/[0.08] p-4 transition-colors duration-150 hover:bg-white/[0.04]"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <p className="truncate text-xs font-medium leading-none text-white/60 transition-colors duration-150 group-hover/cell:text-white/80">
              Active channels
            </p>
            <Share2Icon className="h-3.5 w-3.5 shrink-0 text-white/40 transition-colors duration-150 group-hover/cell:text-white/85" />
          </div>
          <div className="flex items-center gap-1.5 pt-0.5 text-white/90">
            <FaXTwitter size={13} aria-label="X" />
            <span className="text-[11px] text-white/35" aria-hidden="true">
              ·
            </span>
            <FaInstagram size={13} aria-label="Instagram" />
            <span className="text-[11px] text-white/35" aria-hidden="true">
              ·
            </span>
            <FaYoutube size={14} aria-label="YouTube" />
          </div>
        </div>

        <div
          style={staggerStyle(4)}
          className="group/cell flex min-w-0 flex-col items-start gap-1.5 p-4 transition-colors duration-150 hover:bg-white/[0.04]"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <p className="truncate text-xs font-medium leading-none text-white/60 transition-colors duration-150 group-hover/cell:text-white/80">
              Formats
            </p>
            <MonitorSmartphoneIcon className="h-3.5 w-3.5 shrink-0 text-white/40 transition-colors duration-150 group-hover/cell:text-white/85" />
          </div>
          <p className="whitespace-nowrap text-[14px] font-semibold leading-[1.5] text-white tabular-nums">
            9:16 &amp; 16:9
          </p>
        </div>
      </div>

      {/* Pointer-Draggable Weekly Ship Queue Slider */}
      <div className="flex flex-col gap-[11px] p-5 sm:p-6">
        <div
          className="flex items-center justify-between whitespace-nowrap text-xs leading-none text-white"
          style={staggerStyle(5)}
        >
          <span className="font-medium">Weekly ship queue</span>
          <FlipNumber value={`${capacity}%`} className="font-medium" />
        </div>

        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Weekly ship queue capacity"
          aria-valuemin={25}
          aria-valuemax={100}
          aria-valuenow={capacity}
          aria-valuetext={`${capacity}% — ${weeklyClips} clips per week`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          style={staggerStyle(6)}
          className="relative flex h-6 w-full touch-none select-none cursor-grab items-center outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-[#111318] rounded-full"
        >
          <div className="pointer-events-none relative h-2 w-full rounded-[32px] bg-white/10">
            <div
              className="absolute inset-y-0 left-0 rounded-[64px] bg-white/30"
              style={{ width: `${capacity}%` }}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 h-2 w-4 -translate-x-1/2 -translate-y-1/2 rounded-[64px] bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.3)] transition-transform duration-150 ${
                isDragging ? "scale-110" : "scale-100"
              }`}
              style={{ left: `${capacity}%` }}
            />
          </div>
        </div>

        <p
          className="whitespace-nowrap text-xs font-medium leading-none text-white/85 tabular-nums"
          style={staggerStyle(7)}
        >
          <FlipNumber value={`${weeklyClips}`} /> clips / week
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
          {/* Card 1: Launch Week Sprints */}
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
                      We turn your product drop, demo, or keynote into a full
                      week of native clips for X, Reels, Shorts &amp; LinkedIn.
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
                    Clipping
                  </h3>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-[330px] text-[14px] sm:text-[15px] font-normal leading-[1.5] text-white/80">
                      Drop your raw demos, podcasts, or founder calls. We cut
                      the sharpest moments and ship daily.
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
