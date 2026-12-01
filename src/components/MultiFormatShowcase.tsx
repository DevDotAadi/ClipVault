"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CONTAINER_CLASS,
  HorizontalDivider,
  VerticalGuides,
} from "@/components/Section";
import { Reveal } from "@/components/Reveal";

type FormatKey = "x" | "reels" | "tiktok" | "shorts" | "linkedin";

type FormatConfig = {
  key: FormatKey;
  label: string;
  videoSrc: string;
  poster: string;
  avatar: string;
  authorName: string;
  handle: string;
  subtitle?: string;
  postCopy?: string;
  footerCaption?: string;
  aspectSpec: string;
  framingSpec: string;
  hookSpec: string;
  kind: "16:9" | "9:16" | "4:5";
  maxWidth: number;
  videoHeight: number;
};

const FORMATS: FormatConfig[] = [
  {
    key: "x",
    label: "X",
    videoSrc: "/showcase/linear-launch.mp4",
    poster: "/showcase/linear-launch.jpg",
    avatar: "/showcase/linear-avatar.jpg",
    authorName: "Linear",
    handle: "@linear · 2h",
    postCopy:
      "Introducing a faster, calmer way to plan and ship product at scale. Built for teams that care about craft.",
    aspectSpec: "16:9 Landscape",
    framingSpec: "Full-bleed UI & motion",
    hookSpec: "Clean native feed, zero clutter",
    kind: "16:9",
    maxWidth: 620,
    videoHeight: 330,
  },
  {
    key: "reels",
    label: "Reels",
    videoSrc: "/showcase/reels-farza.mp4",
    poster: "/showcase/reels-farza.jpg",
    avatar: "/showcase/farza-avatar.jpg",
    authorName: "farza954",
    handle: "farza954",
    footerCaption: "i wanna show you some new stuff — @_heyclicky",
    aspectSpec: "9:16 Vertical",
    framingSpec: "Center-locked product motion",
    hookSpec: "2s scroll-stopper + safe-zone captions",
    kind: "9:16",
    maxWidth: 340,
    videoHeight: 545,
  },
  {
    key: "tiktok",
    label: "TikTok",
    videoSrc: "/showcase/tiktok-farza.mp4",
    poster: "/showcase/tiktok-farza.jpg",
    avatar: "/showcase/farza-avatar.jpg",
    authorName: "farza954",
    handle: "@farza954",
    footerCaption: "i have big news for people with a windows computer.",
    aspectSpec: "9:16 Vertical",
    framingSpec: "Subject-tracked founder cut",
    hookSpec: "Native story hook + bottom-safe captions",
    kind: "9:16",
    maxWidth: 340,
    videoHeight: 545,
  },
  {
    key: "shorts",
    label: "Shorts",
    videoSrc: "/showcase/shorts-lovable.mp4",
    poster: "/showcase/shorts-lovable.jpg",
    avatar: "/showcase/lovable-avatar.jpg",
    authorName: "Lovable",
    handle: "@lovable",
    footerCaption: "Introducing drafts in Lovable",
    aspectSpec: "9:16 Vertical",
    framingSpec: "Tight-paced demo crop",
    hookSpec: "High-retention 3s product opener",
    kind: "9:16",
    maxWidth: 340,
    videoHeight: 545,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    videoSrc: "/showcase/linkedin-figma.mp4",
    poster: "/showcase/linkedin-figma.jpg",
    avatar: "/showcase/figma-avatar.jpg",
    authorName: "Figma",
    handle: "figma",
    subtitle: "Design & Product · 1.2M followers",
    postCopy:
      "Figma Motion is here — live from Config 2026. Bring interfaces, prototypes, and product stories to life directly on the canvas.",
    aspectSpec: "4:5 Portrait",
    framingSpec: "Editorial B2B feed crop",
    hookSpec: "Muted-autoplay hook bar",
    kind: "4:5",
    maxWidth: 440,
    videoHeight: 510,
  },
];

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 30,
  mass: 0.85,
};

const PILL_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 32,
};

const CHROME_EASE = [0.22, 1, 0.36, 1] as const;

const CHROME_TRANSITION = {
  duration: 0.16,
  ease: CHROME_EASE,
};

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
    </svg>
  );
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
    </svg>
  );
}

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function YouTubeLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function LinkedInLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="3 3 18 18" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function ReplyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function RepostIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function BookmarkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  );
}

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4Z" />
    </svg>
  );
}

function ThumbUpIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  );
}

function Maximize2Icon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" x2="14" y1="3" y2="10" />
      <line x1="3" x2="10" y1="21" y2="14" />
    </svg>
  );
}

function FocusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    </svg>
  );
}

function TypeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <polyline points="4 7 4 4 20 4 20 7" />
      <line x1="9" x2="15" y1="20" y2="20" />
      <line x1="12" x2="12" y1="4" y2="20" />
    </svg>
  );
}

export default function MultiFormatShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<FormatKey, HTMLVideoElement | null>>({
    x: null,
    reels: null,
    tiktok: null,
    shorts: null,
    linkedin: null,
  });

  const [activeKey, setActiveKey] = useState<FormatKey>("x");
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [stageWidth, setStageWidth] = useState(0);

  const activeFormat =
    FORMATS.find((f) => f.key === activeKey) ?? FORMATS[0];
  const isPlaying = inView && !isPaused;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    io.observe(el);

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      setStageWidth(width);
    });
    ro.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    for (const fmt of FORMATS) {
      const video = videoRefs.current[fmt.key];
      if (!video) continue;

      if (fmt.key === activeKey && isPlaying) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  }, [activeKey, isPlaying]);

  const responsiveScale =
    stageWidth > 0 && stageWidth < activeFormat.maxWidth
      ? stageWidth / activeFormat.maxWidth
      : 1;
  const targetVideoHeight = Math.round(activeFormat.videoHeight * responsiveScale);

  return (
    <section
      id="multi-format"
      data-theme="light"
      aria-labelledby="multi-format-heading"
      className="relative w-full scroll-mt-[96px] bg-[var(--color-paper)] pt-20 pb-0 text-neutral-950 sm:pt-24 lg:pt-28"
    >
      <HorizontalDivider theme="light" className="absolute top-0" />
      <VerticalGuides theme="light" />

      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <Reveal>
          <div className="flex flex-col gap-5 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium tracking-[-0.01em] text-black/45">
                Multi-format engine
              </p>
              <h2
                id="multi-format-heading"
                className="mt-1.5 text-[36px] sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.08] text-black"
              >
                Built native for every feed.
              </h2>
            </div>

            {/* Light-Mode Header Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Platform Segmented Pill */}
              <div
                role="tablist"
                aria-label="Select platform format"
                className="inline-flex flex-wrap items-center rounded-full border border-black/[0.07] bg-black/[0.04] p-1"
              >
                {FORMATS.map((fmt) => {
                  const isActive = fmt.key === activeKey;
                  return (
                    <button
                      key={fmt.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveKey(fmt.key)}
                      className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                        isActive
                          ? "text-black"
                          : "text-black/50 hover:text-black/80"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="multiFormatActiveTab"
                          transition={PILL_SPRING}
                          className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                        />
                      )}
                      <span className="relative z-10">{fmt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Play / Pause Circular Button */}
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPlaying ? "Pause preview" : "Play preview"}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/[0.09] bg-white text-black/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-black/[0.16] hover:text-black"
              >
                {isPlaying ? (
                  <PauseIcon className="h-3.5 w-3.5" />
                ) : (
                  <PlayIcon className="h-3.5 w-3.5 translate-x-[0.5px]" />
                )}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={60}>
          {/* Locked Stage Height (Zero Vertical Page Jump) */}
          <div
            ref={stageRef}
            className="flex min-h-[680px] items-center justify-center py-8 sm:min-h-[720px]"
          >
            {/* Persistent Card Shell with Explicit maxWidth Spring */}
            <motion.div
              animate={{ maxWidth: activeFormat.maxWidth }}
              transition={CARD_SPRING}
              className="w-full overflow-hidden rounded-[20px] border border-black/[0.08] bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
            >
              {/* Smooth Header Crossfade */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeKey}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={CHROME_TRANSITION}
                  className="mb-3"
                >
                  {activeKey === "x" && (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={activeFormat.avatar}
                          alt={activeFormat.authorName}
                          className="h-9 w-9 shrink-0 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="truncate text-[14px] font-semibold leading-tight text-black">
                              {activeFormat.authorName}
                            </span>
                            <VerifiedBadge className="h-3.5 w-3.5 shrink-0 text-[#1D9BF0]" />
                          </div>
                          <p className="truncate text-[12.5px] text-black/45">
                            {activeFormat.handle}
                          </p>
                        </div>
                      </div>
                      <XLogo className="h-4 w-4 shrink-0 text-black/80" />
                    </div>
                  )}

                  {activeKey === "reels" && (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <img
                          src={activeFormat.avatar}
                          alt={activeFormat.authorName}
                          className="h-8 w-8 shrink-0 rounded-full object-cover"
                        />
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="truncate text-[13.5px] font-semibold text-black">
                            {activeFormat.handle}
                          </span>
                          <VerifiedBadge className="h-3.5 w-3.5 shrink-0 text-[#1D9BF0]" />
                          <span className="text-black/30">·</span>
                          <span className="text-[12.5px] font-medium text-[#2B50FF]">
                            Follow
                          </span>
                        </div>
                      </div>
                      <InstagramLogo className="h-4 w-4 shrink-0 text-black/80" />
                    </div>
                  )}

                  {activeKey === "tiktok" && (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <img
                          src={activeFormat.avatar}
                          alt={activeFormat.authorName}
                          className="h-8 w-8 shrink-0 rounded-full object-cover"
                        />
                        <div className="flex min-w-0 items-center gap-1">
                          <span className="truncate text-[13.5px] font-semibold text-black">
                            {activeFormat.handle}
                          </span>
                          <VerifiedBadge className="h-3.5 w-3.5 shrink-0 text-[#20D5EC]" />
                        </div>
                      </div>
                      <TikTokLogo className="h-4 w-4 shrink-0 text-black/80" />
                    </div>
                  )}

                  {activeKey === "shorts" && (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <img
                          src={activeFormat.avatar}
                          alt={activeFormat.authorName}
                          className="h-8 w-8 shrink-0 rounded-full object-cover"
                        />
                        <span className="truncate text-[13.5px] font-semibold text-black">
                          {activeFormat.authorName}
                        </span>
                        <span className="rounded-full bg-black px-2.5 py-0.5 text-[11px] font-medium text-white">
                          Subscribe
                        </span>
                      </div>
                      <YouTubeLogo className="h-4 w-4 shrink-0 text-black/80" />
                    </div>
                  )}

                  {activeKey === "linkedin" && (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={activeFormat.avatar}
                          alt={activeFormat.authorName}
                          className="h-9 w-9 shrink-0 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-semibold leading-tight text-black">
                            {activeFormat.authorName}
                          </p>
                          <p className="truncate text-[12px] text-black/50">
                            {activeFormat.subtitle}
                          </p>
                        </div>
                      </div>
                      <LinkedInLogo className="h-4 w-4 shrink-0 text-black/80" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Smooth Collapsible Post Copy (X & LinkedIn only) */}
              <AnimatePresence initial={false}>
                {activeFormat.postCopy && (
                  <motion.div
                    key="post-copy"
                    initial={{ height: 0, opacity: 0, marginBottom: 0 }}
                    animate={{ height: "auto", opacity: 1, marginBottom: 12 }}
                    exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                    transition={{ duration: 0.24, ease: CHROME_EASE }}
                    className="overflow-hidden"
                  >
                    <p
                      className={`leading-[1.45] text-black/85 ${
                        activeKey === "x" ? "text-[14px]" : "text-[13.5px]"
                      }`}
                    >
                      {activeFormat.postCopy}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Pre-Mounted Video Stack with Explicit Height Spring & Zero-Flash Crossfade */}
              <motion.div
                animate={{ height: targetVideoHeight }}
                transition={CARD_SPRING}
                style={{
                  WebkitMaskImage: "-webkit-radial-gradient(white, black)",
                }}
                className="relative isolate w-full overflow-hidden rounded-[12px] bg-black/[0.04]"
              >
                {FORMATS.map((fmt) => {
                  const isActive = fmt.key === activeKey;
                  return (
                    <motion.div
                      key={fmt.key}
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.28, ease: CHROME_EASE }}
                      className={`absolute inset-0 ${
                        isActive ? "" : "pointer-events-none"
                      }`}
                    >
                      <video
                        ref={(el) => {
                          videoRefs.current[fmt.key] = el;
                        }}
                        src={fmt.videoSrc}
                        poster={fmt.poster}
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="block h-full w-full object-cover object-center"
                      />
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Smooth Footer & Stats Crossfade */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeKey}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={CHROME_TRANSITION}
                  className="mt-3"
                >
                  {activeKey === "x" && (
                    <div className="flex items-center justify-between text-[12.5px] text-black/45 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <ReplyIcon className="h-3.5 w-3.5" />
                        <span>1.2K</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <RepostIcon className="h-3.5 w-3.5" />
                        <span>3.4K</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <HeartIcon className="h-3.5 w-3.5" />
                        <span>28.6K</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <EyeIcon className="h-3.5 w-3.5" />
                        <span>4.1M</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookmarkIcon className="h-3.5 w-3.5" />
                        <span>4.8K</span>
                      </span>
                    </div>
                  )}

                  {activeKey === "reels" && (
                    <div>
                      <div className="flex items-center justify-between text-[12.5px] text-black/50 tabular-nums">
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center gap-1.5">
                            <HeartIcon className="h-3.5 w-3.5" />
                            <span>18.6K</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ReplyIcon className="h-3.5 w-3.5" />
                            <span>120</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ShareIcon className="h-3.5 w-3.5" />
                            <span>840</span>
                          </span>
                        </div>
                        <BookmarkIcon className="h-3.5 w-3.5" />
                      </div>
                      <p className="mt-2 truncate text-[12.5px] text-black/70">
                        {activeFormat.footerCaption}
                      </p>
                    </div>
                  )}

                  {activeKey === "tiktok" && (
                    <div>
                      <div className="flex items-center justify-between text-[12.5px] text-black/50 tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <HeartIcon className="h-3.5 w-3.5" />
                          <span>1.6K</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ReplyIcon className="h-3.5 w-3.5" />
                          <span>112</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BookmarkIcon className="h-3.5 w-3.5" />
                          <span>420</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ShareIcon className="h-3.5 w-3.5" />
                          <span>190</span>
                        </span>
                      </div>
                      <p className="mt-2 truncate text-[12.5px] text-black/65">
                        {activeFormat.footerCaption}
                      </p>
                    </div>
                  )}

                  {activeKey === "shorts" && (
                    <div>
                      <div className="flex items-center justify-between text-[12.5px] text-black/45 tabular-nums">
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center gap-1.5">
                            <ThumbUpIcon className="h-3.5 w-3.5" />
                            <span>31</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ReplyIcon className="h-3.5 w-3.5" />
                            <span>5</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ShareIcon className="h-3.5 w-3.5" />
                            <span>14</span>
                          </span>
                        </div>
                        <span>1.2K views</span>
                      </div>
                      <p className="mt-2 truncate text-[12.5px] text-black/70">
                        {activeFormat.footerCaption}
                      </p>
                    </div>
                  )}

                  {activeKey === "linkedin" && (
                    <div>
                      <div className="flex items-center justify-between border-b border-black/[0.06] pb-2.5 text-[12px] text-black/45 tabular-nums">
                        <span>23,624 reactions</span>
                        <span>847 comments · 2,817 reposts</span>
                      </div>
                      <div className="grid grid-cols-4 pt-2.5 text-[12.5px] font-medium text-black/55">
                        <span className="inline-flex items-center justify-center gap-1.5">
                          <ThumbUpIcon className="h-3.5 w-3.5" />
                          <span>Like</span>
                        </span>
                        <span className="inline-flex items-center justify-center gap-1.5">
                          <ReplyIcon className="h-3.5 w-3.5" />
                          <span>Comment</span>
                        </span>
                        <span className="inline-flex items-center justify-center gap-1.5">
                          <RepostIcon className="h-3.5 w-3.5" />
                          <span>Repost</span>
                        </span>
                        <span className="inline-flex items-center justify-center gap-1.5">
                          <ShareIcon className="h-3.5 w-3.5" />
                          <span>Send</span>
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </Reveal>
      </div>

      {/* Flush Edge-to-Edge Light-Mode Spec Strip */}
      <div className="relative z-10 mx-auto mt-8 w-full max-w-[1240px] px-2 sm:px-4">
        <HorizontalDivider theme="light" contained={false} />
        <div className="grid grid-cols-1 sm:grid-cols-3">
          {[
            {
              label: "Aspect Ratio",
              value: activeFormat.aspectSpec,
              Icon: Maximize2Icon,
            },
            {
              label: "Framing",
              value: activeFormat.framingSpec,
              Icon: FocusIcon,
            },
            {
              label: "Hook & Captions",
              value: activeFormat.hookSpec,
              Icon: TypeIcon,
            },
          ].map(({ label, value, Icon }, idx) => {
            const isLast = idx === 2;
            return (
              <div key={label} className="relative px-6 py-6 sm:px-8">
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-black/40" />
                  <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-black/40">
                    {label}
                  </p>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={`${activeKey}-${label}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={CHROME_TRANSITION}
                    className="mt-2 text-[14.5px] font-medium tracking-[-0.015em] text-black/90"
                  >
                    {value}
                  </motion.p>
                </AnimatePresence>

                {!isLast && (
                  <>
                    <div
                      aria-hidden="true"
                      className="rail-v rail-v--light pointer-events-none absolute top-0 right-0 bottom-0 hidden sm:block"
                    />
                    <div
                      aria-hidden="true"
                      className="rail-h rail-h--light pointer-events-none absolute right-0 bottom-0 left-0 sm:hidden"
                    />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
