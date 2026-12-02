"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FaXTwitter, FaLinkedin } from "react-icons/fa6";
import { Maximize2 } from "lucide-react";
import {
  getWeeklyRadar,
  type RadarPlatform,
  type WeeklyVideoEntry,
} from "@/content/weekly-radar";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ActionButton } from "@/components/ui/ActionButton";

const DEFAULT_DATE = new Date("2026-12-01T12:00:00Z");

const PLATFORM_ICON: Record<
  RadarPlatform,
  React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>
> = {
  X: FaXTwitter,
  LinkedIn: FaLinkedin,
};

function ViewsBarIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <rect x="2" y="8" width="2.2" height="6" rx="0.6" />
      <rect x="6.9" y="3" width="2.2" height="11" rx="0.6" />
      <rect x="11.8" y="6" width="2.2" height="8" rx="0.6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function StatIcon({ type }: { type: "replies" | "reposts" | "likes" | "bookmarks" }) {
  const common = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, className: "text-[#8A8A8A]" };
  if (type === "replies") return <svg {...common}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>;
  if (type === "reposts") return <svg {...common}><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>;
  if (type === "likes") return <svg {...common}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
  return <svg {...common}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>;
}

function MetricRow({ entry }: { entry: WeeklyVideoEntry }) {
  return (
    <div className="flex items-center justify-between px-0.5 text-[13px] font-normal leading-none text-[#6B6B6B] tabular-nums">
      {entry.replies && <span className="inline-flex items-center gap-1.5"><StatIcon type="replies" />{entry.replies}</span>}
      {entry.reposts && <span className="inline-flex items-center gap-1.5"><StatIcon type="reposts" />{entry.reposts}</span>}
      {entry.likes && <span className="inline-flex items-center gap-1.5"><StatIcon type="likes" />{entry.likes}</span>}
      {entry.bookmarks && <span className="inline-flex items-center gap-1.5"><StatIcon type="bookmarks" />{entry.bookmarks}</span>}
    </div>
  );
}

function PreviewModal({
  entry,
  onClose,
}: {
  entry: WeeklyVideoEntry;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hasPlayableVideo = Boolean(entry.mp4Url) && !videoError;
  const poster = entry.thumbnailUrl;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyOverflow: body.style.overflow,
    };

    html.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop?.();

    const preventScroll = (e: Event) => {
      if (panelRef.current?.contains(e.target as Node)) return;
      e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      const blocked = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", " "];
      if (!blocked.includes(e.key)) return;
      const target = e.target as HTMLElement | null;
      const isInteractive = !!target?.closest(
        'button, a, input, textarea, select, [role="button"]'
      );
      if (e.key === " " && isInteractive) return;
      e.preventDefault();
    };

    const backdrop = backdropRef.current;
    backdrop?.addEventListener("wheel", preventScroll, { passive: false });
    backdrop?.addEventListener("touchmove", preventScroll, { passive: false });
    document.addEventListener("keydown", onKeyDown);

    return () => {
      backdrop?.removeEventListener("wheel", preventScroll);
      backdrop?.removeEventListener("touchmove", preventScroll);
      document.removeEventListener("keydown", onKeyDown);

      html.style.overflow = prev.htmlOverflow;
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.left = prev.bodyLeft;
      body.style.right = prev.bodyRight;
      body.style.width = prev.bodyWidth;
      body.style.overflow = prev.bodyOverflow;

      lenis?.start?.();
      window.scrollTo({ top: scrollY, behavior: "instant" as ScrollBehavior });
    };
  }, [onClose]);

  if (!mounted) return null;

  const modal = (
    <motion.div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${entry.authorName} launch preview`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xl sm:p-6 overscroll-contain"
    >
      <motion.div
        ref={panelRef}
        initial={{ opacity: 0, scale: 0.965, y: 10, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 0.985, y: 6, filter: "blur(6px)" }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[560px] max-h-[92vh] overflow-hidden max-sm:overflow-y-auto sm:overflow-visible rounded-[22px] bg-white/95 backdrop-blur-2xl shadow-[0_32px_80px_rgba(0,0,0,0.28)] ring-1 ring-black/[0.08]"
        style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
      >
        <div className="flex items-center justify-between gap-4 border-b border-dashed border-black/[0.08] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            {entry.avatarUrl ? (
              <Image src={entry.avatarUrl} alt={entry.authorName} width={32} height={32} unoptimized className="h-8 w-8 shrink-0 rounded-full bg-[#EFEFEF] object-cover" />
            ) : (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[12px] font-medium text-white">{entry.authorName.charAt(0).toUpperCase()}</div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-[14px] font-medium text-[#171717]">{entry.authorName}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#1D9BF0" aria-hidden="true" className="shrink-0"><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" /></svg>
              </div>
              <p className="truncate text-[12.5px] text-black/45">{entry.handle} · {entry.dateLabel}{entry.followers ? ` · ${entry.followers}` : ""}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close preview" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-black/60 transition-colors hover:bg-black/[0.10] hover:text-black cursor-pointer">
            <CloseIcon />
          </button>
        </div>

        <div className="flex flex-col gap-3 px-5 py-3.5">
          <p className="text-[14px] leading-[1.45] tracking-[-0.01em] text-black/90">{entry.postCopy}</p>

          <div className="relative aspect-video max-h-[38vh] w-full overflow-hidden rounded-[14px] bg-black">
            {hasPlayableVideo ? (
              <video
                src={entry.mp4Url}
                poster={poster}
                muted
                autoPlay
                loop
                playsInline
                controls={false}
                onError={() => setVideoError(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <>
                <Image src={poster} alt={entry.postCopy} fill unoptimized className="object-cover" />
                {entry.views && (
                  <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold leading-none tabular-nums text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.12)] backdrop-blur-sm">
                    <ViewsBarIcon />
                    {entry.views}
                  </span>
                )}
              </>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-0.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 text-[12.5px] text-black/45 tabular-nums">
              {entry.replies && <span className="inline-flex items-center gap-1.5"><StatIcon type="replies" />{entry.replies}</span>}
              {entry.reposts && <span className="inline-flex items-center gap-1.5"><StatIcon type="reposts" />{entry.reposts}</span>}
              {entry.likes && <span className="inline-flex items-center gap-1.5"><StatIcon type="likes" />{entry.likes}</span>}
              {entry.bookmarks && <span className="inline-flex items-center gap-1.5"><StatIcon type="bookmarks" />{entry.bookmarks}</span>}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {entry.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="inline-flex h-[21px] items-center rounded-[6px] bg-black/[0.06] px-2 text-[11px] font-medium text-[#666666]">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-dashed border-black/[0.08] px-5 py-3">
          <p className="mb-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-black/50">WHY IT WORKED</p>
          <p className="font-sans text-[14px] font-normal leading-[1.55] tracking-[-0.01em] text-black/80">{entry.summary}</p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-dashed border-black/[0.08] px-5 py-3.5">
          <a
            href={entry.platformUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-normal tracking-[-0.01em] text-[#525252] transition-colors hover:text-[#111111] sm:text-[14px]"
          >
            View original post
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
          <ActionButton href={`/radar/${entry.slug}`} variant="primary-light" onClick={onClose}>
            Read full breakdown
          </ActionButton>
        </div>
      </motion.div>
    </motion.div>
  );

  return createPortal(modal, document.body);
}

export default function WeeklyRadar({
  variant = "home",
  hideHeading = false,
}: {
  variant?: "home" | "page";
  hideHeading?: boolean;
}) {
  const [radar, setRadar] = useState(() => getWeeklyRadar(DEFAULT_DATE));
  const [expanded, setExpanded] = useState(false);
  const [expandedTags, setExpandedTags] = useState<Record<string, boolean>>({});
  const [activeVideo, setActiveVideo] = useState<WeeklyVideoEntry | null>(null);

  useEffect(() => {
    const id = setTimeout(() => setRadar(getWeeklyRadar(new Date())), 0);
    return () => clearTimeout(id);
  }, []);

  const isHome = variant === "home";
  const visibleItems = isHome && !expanded ? radar.items.slice(0, 3) : radar.items;

  return (
    <Section
      id="weekly-radar"
      theme="light"
      labelledBy="weekly-radar-heading"
      withTopDivider
    >
      {!hideHeading && (
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="weekly-radar-heading"
              className="text-[clamp(22px,2vw,26px)] font-medium tracking-[-0.03em] leading-[1.15] text-[#171717]"
            >
              Launches on our radar
            </h2>
            <p className="text-[12px] font-normal text-[#7d7d7d]">
              {radar.weekLabel}
            </p>
          </div>
        </Reveal>
      )}

      <div className="mt-6 -mx-3 sm:-mx-4 grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((entry) => {
          const Icon = PLATFORM_ICON[entry.platform];
          return (
            <article
              key={entry.id}
              onClick={() => setActiveVideo(entry)}
              className="group/card relative isolate flex w-full cursor-pointer flex-col rounded-[8px] p-3 sm:p-4 text-left outline-none transition-colors duration-150 ease-[ease] hover:bg-[#F5F5F5] has-[.card-trigger:focus-visible]:bg-[#F5F5F5] focus-visible:ring-2 focus-visible:ring-black/20 motion-reduce:transition-none"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveVideo(entry); } }}
              aria-label={`Open ${entry.authorName} launch preview`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {entry.avatarUrl ? (
                    <Image src={entry.avatarUrl} alt={entry.authorName} width={36} height={36} unoptimized className="h-9 w-9 shrink-0 rounded-full object-cover bg-[#EFEFEF]" />
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[13px] font-medium text-white">{entry.authorName.charAt(0).toUpperCase()}</div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="truncate text-left text-[14px] font-medium text-[#171717]">{entry.authorName}</span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="#1D9BF0" aria-hidden="true" className="shrink-0"><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" /></svg>
                      <span className="shrink-0 truncate text-[12px] text-[#7d7d7d]">{entry.dateLabel}</span>
                    </div>
                    <p className="truncate text-[12px] text-[#7d7d7d]">{entry.handle}{entry.followers ? ` · ${entry.followers}` : ""}</p>
                  </div>
                </div>
                <span aria-hidden="true" className="relative mt-1 h-4 w-4 shrink-0 text-[#7d7d7d]">
                  <span className="absolute inset-0 flex items-center justify-center opacity-100 scale-100 transition-all duration-200 group-hover/card:opacity-0 group-hover/card:scale-75">
                    <Icon size={14} aria-hidden />
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center opacity-0 scale-75 text-black/60 transition-all duration-200 group-hover/card:opacity-100 group-hover/card:scale-100">
                    <Maximize2 className="h-3.5 w-3.5 stroke-[2]" aria-hidden />
                  </span>
                </span>
              </div>

              <p className="mt-3 min-h-[40px] text-[14px] font-normal leading-[1.45] text-[#444444] line-clamp-2">
                {entry.postCopy}
              </p>

              <div className="relative isolate mt-4 block aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#EFEFEF] shadow-[0_4px_16px_rgba(0,0,0,0.07)]">
                <Image src={entry.thumbnailUrl} alt={entry.postCopy} fill unoptimized sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                {entry.views && (
                  <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold leading-none tabular-nums text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
                    <ViewsBarIcon />
                    {entry.views}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <MetricRow entry={entry} />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(expandedTags[entry.id] ? entry.tags : entry.tags.slice(0, 2)).map((tag) => (
                  <span key={tag} className="inline-flex h-[21px] items-center rounded-[6px] bg-black/[0.06] px-2 text-[11px] font-medium text-[#666666]">{tag}</span>
                ))}
                {entry.tags.length > 2 && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setExpandedTags((prev) => ({ ...prev, [entry.id]: !prev[entry.id] })); }}
                    className="relative z-10 inline-flex h-[21px] cursor-pointer items-center rounded-[6px] bg-black/[0.06] px-2 text-[11px] font-medium text-[#666666] outline-none transition-colors duration-150 ease-[ease] hover:bg-black/[0.12] hover:text-[#171717] focus-visible:ring-2 focus-visible:ring-black/25 motion-reduce:transition-none"
                  >
                    {expandedTags[entry.id] ? "Less" : `+${entry.tags.length - 2}`}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {isHome && (
        <div className="mt-8 flex justify-center">
          <ActionButton href="/radar" variant="secondary-light">
            View more
          </ActionButton>
        </div>
      )}

      <AnimatePresence>
        {activeVideo && <PreviewModal entry={activeVideo} onClose={() => setActiveVideo(null)} />}
      </AnimatePresence>
    </Section>
  );
}
