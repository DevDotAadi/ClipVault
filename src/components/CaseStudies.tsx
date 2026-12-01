"use client";

import { useEffect, useRef, useState } from "react";
import { Section, SegmentedLine } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { CASE_STUDIES, type CaseStudy } from "@/content/case-studies";

function CornerDownRight({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <polyline points="15 10 20 15 15 20" />
      <path d="M4 4v7a4 4 0 0 0 4 4h12" />
    </svg>
  );
}

function PlaybookTagIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 8h8" />
      <path d="M8 12h5" />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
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

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.04-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function VolumeOnIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

function VolumeOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="m22 9-6 6" />
      <path d="m16 9 6 6" />
    </svg>
  );
}

function MaximizeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M16 3h3a2 2 0 0 1 2 2v3" />
      <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

const PRIMARY_PILL =
  "inline-flex h-[38px] items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#262626]";
const SECONDARY_PILL =
  "inline-flex h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#F3F3F5] px-4 text-[13px] font-medium text-[#0A0A0A] transition-colors duration-150 hover:bg-[#E7E7EB]";

function CaseStudyVideo({
  src,
  poster,
  title,
}: {
  src: string;
  poster: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const isHoveringRef = useRef(false);
  const isLockedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hasPaintedFrame, setHasPaintedFrame] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(false);

  const setLocked = (value: boolean) => {
    isLockedRef.current = value;
    setIsLocked(value);
  };

  // Pre-buffer when within 300px of viewport so hover playback is instant
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const markFramePainted = (video: HTMLVideoElement) => {
    if (video.readyState >= 2 && (video.currentTime > 0 || !video.paused)) {
      setHasPaintedFrame(true);
    }
  };

  const safePlay = (video: HTMLVideoElement) => {
    try {
      const p = video.play();
      if (p && typeof p.then === "function") {
        playPromiseRef.current = p;
        p.catch(() => {})
          .finally(() => {
            if (playPromiseRef.current === p) playPromiseRef.current = null;
            // Guard against play resolving after hover-off/unlock.
            if (!isHoveringRef.current && !isLockedRef.current && !video.paused) {
              video.pause();
            }
          });
      }
    } catch {
      // Ignore play interruptions (AbortError etc.)
    }
  };

  const safePause = (video: HTMLVideoElement) => {
    const p = playPromiseRef.current;
    if (p && typeof p.then === "function") {
      p.catch(() => {}).finally(() => {
        if (playPromiseRef.current === p) {
          video.pause();
          playPromiseRef.current = null;
        } else {
          video.pause();
        }
      });
      return;
    }
    video.pause();
  };

  const handleMouseEnter = () => {
    isHoveringRef.current = true;
    const video = videoRef.current;
    if (!video || isLockedRef.current) return;
    const p = video.play();
    if (p && typeof p.then === "function") {
      p.catch(() => {}).finally(() => {
        if (!isHoveringRef.current && !isLockedRef.current && !video.paused) {
          video.pause();
        }
      });
    }
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    const video = videoRef.current;
    if (!video || isLockedRef.current) return;
    video.pause();
  };

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!isLockedRef.current) {
      video.muted = false;
      setIsMuted(false);
      setLocked(true);
      if (video.paused) {
        safePlay(video);
      }
    } else {
      if (video.paused) {
        safePlay(video);
      } else {
        safePause(video);
        setLocked(false);
      }
    }
  };

  const togglePlayButton = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setLocked(true);
      safePlay(video);
    } else {
      safePause(video);
      setLocked(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (e: React.SyntheticEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const next = Number(e.currentTarget.value);
    video.currentTime = (next / 100) * video.duration;
    setProgress(next);
    markFramePainted(video);
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = containerRef.current;
    const video = videoRef.current as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    };
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el?.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (video?.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleVideoClick}
      className="group relative isolate block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-[16px] bg-[#0B0B0C] shadow-[0_4px_16px_rgba(0,0,0,0.07)] transform-gpu [mask-image:radial-gradient(white,black)]"
    >
      <video
        ref={videoRef}
        src={src}
        muted={isMuted}
        loop
        playsInline
        preload={shouldPreload ? "auto" : "metadata"}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onPlaying={(e) => markFramePainted(e.currentTarget)}
        onLoadedData={(e) => {
          const v = e.currentTarget as HTMLVideoElement & {
            requestVideoFrameCallback?: (cb: () => void) => number;
          };
          if (typeof v.requestVideoFrameCallback === "function") {
            v.requestVideoFrameCallback(() => markFramePainted(v));
          }
        }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress((v.currentTime / v.duration) * 100);
          markFramePainted(v);
        }}
        className="block h-full w-full object-cover [transform:translateZ(0)]"
      />
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-200 ease-out ${
          hasPaintedFrame ? "opacity-0" : "opacity-100"
        }`}
      />

      <div
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 z-30 flex items-center gap-3.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100"
      >
        <button
          type="button"
          onClick={togglePlayButton}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          className="flex h-6 w-6 shrink-0 items-center justify-center text-white/95 transition-opacity hover:opacity-80"
        >
          {isPlaying ? <PauseIcon /> : <span className="translate-x-[1px]"><PlayIcon /></span>}
        </button>

        <div className="relative flex min-w-0 flex-1 items-center">
          <div className="pointer-events-none relative h-[3px] w-full rounded-full bg-white/30">
            <div
              className="h-full rounded-full bg-white"
              style={{ width: `${progress}%` }}
            />
            <span
              className="pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm"
              style={{ left: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progress}
            onChange={handleSeek}
            onInput={handleSeek}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Seek ${title}`}
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
          className="flex h-6 w-6 shrink-0 items-center justify-center text-white/95 transition-opacity hover:opacity-80"
        >
          {isMuted ? <VolumeOffIcon /> : <VolumeOnIcon />}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={`Fullscreen ${title}`}
          className="flex h-6 w-6 shrink-0 items-center justify-center text-white/95 transition-opacity hover:opacity-80"
        >
          <MaximizeIcon />
        </button>
      </div>
    </div>
  );
}

function CaseStudyMedia({ item }: { item: CaseStudy }) {
  if (item.videoUrl) {
    return <CaseStudyVideo src={item.videoUrl} poster={item.mediaUrl} title={`${item.company} launch video`} />;
  }

  return (
    <div className="relative isolate block aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#EFEFEF] shadow-[0_4px_16px_rgba(0,0,0,0.07)] transform-gpu [mask-image:radial-gradient(white,black)]">
      <img
        src={item.mediaUrl}
        alt={`${item.company} launch`}
        loading="lazy"
        onError={(e) => {
          if (item.fallbackMediaUrl && e.currentTarget.src !== item.fallbackMediaUrl) {
            e.currentTarget.src = item.fallbackMediaUrl;
          }
        }}
        className="block h-full w-full object-cover"
      />
    </div>
  );
}

export default function CaseStudies() {
  return (
    <Section
      id="case-studies"
      theme="light"
      labelledBy="case-studies-heading"
      withTopDivider
    >
      <div style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
        <Reveal>
          <div className="flex flex-col gap-5 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-normal tracking-[-0.01em] text-[#737373]">
                Distribution breakdowns
              </p>
              <h2
                id="case-studies-heading"
                className="mt-2 text-[34px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.08] text-[#0A0A0A]"
                style={{ fontSize: "clamp(2.125rem, 3.2vw, 2.5rem)" }}
              >
                Case studies
              </h2>
              <p className="mt-2.5 text-[15px] font-normal leading-[1.5] text-[#666666]">
                The launches, why they broke the feed, and how we engineer the same lift.
              </p>
            </div>

            <a
              href="#book-call"
              className={`${SECONDARY_PILL} self-start sm:self-end`}
            >
              <span>All breakdowns</span>
              <ChevronRight className="h-3.5 w-3.5 text-[#737373]" />
            </a>
          </div>
        </Reveal>

        <div>
          {CASE_STUDIES.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            const isLast = idx === CASE_STUDIES.length - 1;

            return (
              <Reveal key={item.id} delay={idx * 60}>
                <article className="grid grid-cols-1 items-start gap-10 py-14 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-5 lg:pt-3 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="max-w-[400px]">
                      <div className="flex items-center gap-2 text-[13px]">
                        <img
                          src={item.companyIcon}
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 shrink-0 rounded-[4px] object-cover"
                        />
                        <span className="font-semibold text-[#0A0A0A]">
                          {item.company}
                        </span>
                        <span className="font-normal text-[#737373]">{item.date}</span>
                      </div>

                      <h3 className="mt-3 text-[22px] sm:text-[26px] font-medium tracking-[-0.025em] leading-[1.2] text-[#0A0A0A]">
                        {item.headline}
                      </h3>

                      <ul className="mt-5 space-y-3.5 text-[13px] font-normal leading-[1.55] tracking-[-0.005em] text-[#666666]">
                        <li className="flex items-start gap-2.5">
                          <CornerDownRight className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#8A8A8E]" />
                          <span className="inline-flex items-center gap-2 font-normal text-[#525252]">
                            <PlaybookTagIcon className="h-[13.5px] w-[13.5px] shrink-0 text-[#525252]" />
                            {item.playbookTag}
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CornerDownRight className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#8A8A8E]" />
                          <span>{item.resultMetric}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CornerDownRight className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#8A8A8E]" />
                          <span>{item.ourPlaybook}</span>
                        </li>
                      </ul>

                      <div className="mt-7 flex flex-wrap items-center gap-2.5">
                        <a href={item.breakdownHref} className={PRIMARY_PILL}>
                          <span>Read breakdown</span>
                          <ChevronRight className="h-3.5 w-3.5 text-white/75" />
                        </a>
                        <a
                          href={item.launchUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={SECONDARY_PILL}
                        >
                          <span>View launch</span>
                          {item.platform === "youtube" ? (
                            <YouTubeIcon className="h-[13px] w-[13px] text-[#0A0A0A]" />
                          ) : (
                            <XIcon className="h-3 w-3 text-[#0A0A0A]" />
                          )}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <CaseStudyMedia item={item} />

                    <div className="mt-3.5 flex items-center justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#F3F3F5]">
                          <img
                            src={item.founderAvatar}
                            alt={item.founderName}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold leading-snug text-[#0A0A0A]">
                            {item.founderName}
                          </p>
                          <p className="truncate text-[12.5px] font-normal leading-snug text-[#737373]">
                            {item.founderRole}
                          </p>
                        </div>
                      </div>

                      <a href={item.breakdownHref} className={SECONDARY_PILL}>
                        <span>See our playbook</span>
                        <ChevronRight className="h-3.5 w-3.5 text-[#737373]" />
                      </a>
                    </div>
                  </div>
                </article>
                {!isLast && <SegmentedLine theme="light" />}
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
