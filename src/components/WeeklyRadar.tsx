"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaXTwitter, FaLinkedin } from "react-icons/fa6";
import {
  getWeeklyRadar,
  type RadarPlatform,
  type WeeklyVideoEntry,
} from "@/content/weekly-radar";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const DEFAULT_DATE = new Date("2026-12-01T12:00:00Z");

const PLATFORM_ICON: Record<
  RadarPlatform,
  React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>
> = {
  X: FaXTwitter,
  LinkedIn: FaLinkedin,
};

function ViewsBarIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="2" y="8" width="2.2" height="6" rx="0.6" />
      <rect x="6.9" y="3" width="2.2" height="11" rx="0.6" />
      <rect x="11.8" y="6" width="2.2" height="8" rx="0.6" />
    </svg>
  );
}

export default function WeeklyRadar() {
  const [radar, setRadar] = useState(() => getWeeklyRadar(DEFAULT_DATE));
  const [expanded, setExpanded] = useState(false);
  const [expandedTags, setExpandedTags] = useState<Record<string, boolean>>({});
  const [activeVideo, setActiveVideo] = useState<WeeklyVideoEntry | null>(null);

  useEffect(() => {
    const id = setTimeout(() => setRadar(getWeeklyRadar(new Date())), 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  const visibleItems = expanded ? radar.items : radar.items.slice(0, 3);

  const handleCardAction = (entry: WeeklyVideoEntry) => {
    if (entry.mp4Url) {
      setActiveVideo(entry);
      return;
    }
    window.open(entry.platformUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Section
      id="weekly-radar"
      theme="light"
      labelledBy="weekly-radar-heading"
      withTopDivider
    >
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

      <div className="mt-6 -mx-3 sm:-mx-4 grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((entry) => {
          const Icon = PLATFORM_ICON[entry.platform];
          return (
            <article
              key={entry.id}
              className="group/card relative isolate flex w-full cursor-pointer flex-col rounded-[8px] p-3 sm:p-4 text-left outline-none transition-colors duration-150 ease-[ease] hover:bg-[#F5F5F5] has-[.card-trigger:focus-visible]:bg-[#F5F5F5] motion-reduce:transition-none"
            >
              {/* Header row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {entry.avatarUrl ? (
                    <Image
                      src={entry.avatarUrl}
                      alt={entry.authorName}
                      width={36}
                      height={36}
                      unoptimized
                      className="h-9 w-9 shrink-0 rounded-full object-cover bg-[#EFEFEF]"
                    />
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[13px] font-medium text-white">
                      {entry.authorName.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => handleCardAction(entry)}
                        aria-label={`Play ${entry.authorName} launch video`}
                        className="card-trigger cursor-pointer truncate text-left text-[14px] font-medium text-[#171717] outline-none after:absolute after:inset-0 after:z-[1] after:rounded-[8px] focus-visible:after:ring-2 focus-visible:after:ring-black/20"
                      >
                        {entry.authorName}
                      </button>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="#1D9BF0"
                        aria-hidden="true"
                        className="shrink-0"
                      >
                        <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" />
                      </svg>
                      <span className="shrink-0 truncate text-[12px] text-[#7d7d7d]">
                        {entry.dateLabel}
                      </span>
                    </div>
                    <p className="truncate text-[12px] text-[#7d7d7d]">
                      {entry.handle}
                      {entry.followers ? ` · ${entry.followers}` : ""}
                    </p>
                  </div>
                </div>

                {/* Top-right platform -> expand icon morph (1:1 launchvideo.com) */}
                <span
                  aria-hidden="true"
                  className="relative mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-[#7d7d7d] opacity-70 transition-[opacity,filter,transform] duration-150 ease-[ease] group-hover/card:scale-95 group-hover/card:blur-[1px] group-hover/card:opacity-0 group-has-[.card-trigger:focus-visible]/card:scale-95 group-has-[.card-trigger:focus-visible]/card:blur-[1px] group-has-[.card-trigger:focus-visible]/card:opacity-0 motion-reduce:transition-none">
                    <Icon size={14} aria-hidden />
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 18 18"
                    aria-hidden="true"
                    className="absolute inset-0 h-3.5 w-3.5 scale-95 text-[#666666] opacity-0 blur-[1px] transition-[opacity,filter,transform] duration-150 ease-[ease] group-hover/card:scale-100 group-hover/card:opacity-100 group-hover/card:blur-none group-has-[.card-trigger:focus-visible]/card:scale-100 group-has-[.card-trigger:focus-visible]/card:opacity-100 group-has-[.card-trigger:focus-visible]/card:blur-none motion-reduce:transition-none"
                  >
                    <path
                      fill="currentColor"
                      d="M15.25 2h-4.5a.75.75 0 0 0 0 1.5h2.69l-3.22 3.22a.75.75 0 0 0 1.06 1.061l3.22-3.22V7.25a.75.75 0 0 0 1.5 0v-4.5a.75.75 0 0 0-.75-.75M7.781 10.22a.75.75 0 0 0-1.061 0L3.5 13.44v-2.689a.75.75 0 0 0-1.5 0v4.5c0 .414.336.75.75.75h4.501a.75.75 0 0 0 0-1.5H4.562l3.22-3.22a.75.75 0 0 0-.001-1.06"
                    />
                  </svg>
                </span>
              </div>

              {/* Clean 2-line copy */}
              <p className="mt-3 min-h-[40px] text-[14px] font-normal leading-[1.45] text-[#444444] line-clamp-2">
                {entry.postCopy}
              </p>

              {/* Clean curved thumbnail (no zoom on hover, no dark outline, Safari-safe clipping) */}
              <div className="relative isolate mt-4 block aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#EFEFEF] shadow-[0_4px_16px_rgba(0,0,0,0.07)]">
                <Image
                  src={entry.thumbnailUrl}
                  alt={entry.postCopy}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />

                {entry.views && (
                  <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold leading-none tabular-nums text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
                    <ViewsBarIcon />
                    {entry.views}
                  </span>
                )}
              </div>

              {/* Engagement stats row (1:1 with launchvideo.com) */}
              <div className="mt-4 flex items-center justify-between px-0.5 text-[13px] font-normal leading-none text-[#6B6B6B] tabular-nums">
                {entry.replies && (
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="text-[#8A8A8A]"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    {entry.replies}
                  </span>
                )}
                {entry.reposts && (
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="text-[#8A8A8A]"
                    >
                      <polyline points="17 1 21 5 17 9" />
                      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                      <polyline points="7 23 3 19 7 15" />
                      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                    </svg>
                    {entry.reposts}
                  </span>
                )}
                {entry.likes && (
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="text-[#8A8A8A]"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    {entry.likes}
                  </span>
                )}
                {entry.bookmarks ? (
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="text-[#8A8A8A]"
                    >
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                    {entry.bookmarks}
                  </span>
                ) : (
                  <a
                    href={entry.platformUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] hover:text-[#171717] transition-colors"
                  >
                    View post ↗
                  </a>
                )}
              </div>

              {/* Tags (2 + overflow pill) */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {(expandedTags[entry.id]
                  ? entry.tags
                  : entry.tags.slice(0, 2)
                ).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex h-[21px] items-center rounded-[6px] bg-black/[0.06] px-2 text-[11px] font-medium text-[#666666]"
                  >
                    {tag}
                  </span>
                ))}
                {entry.tags.length > 2 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedTags((prev) => ({
                        ...prev,
                        [entry.id]: !prev[entry.id],
                      }))
                    }
                    className="relative z-10 inline-flex h-[21px] cursor-pointer items-center rounded-[6px] bg-black/[0.06] px-2 text-[11px] font-medium text-[#666666] outline-none transition-colors duration-150 ease-[ease] hover:bg-black/[0.12] hover:text-[#171717] focus-visible:ring-2 focus-visible:ring-black/25 motion-reduce:transition-none"
                  >
                    {expandedTags[entry.id]
                      ? "Less"
                      : `+${entry.tags.length - 2}`}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {radar.items.length > 3 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-[40px] bg-[#F2F2F2] px-4 text-[13px] leading-none font-medium text-[#171717] outline-none transition-colors duration-150 ease-[ease] hover:bg-[#EBEBEB] focus-visible:ring-[3px] focus-visible:ring-black/20 motion-reduce:transition-none"
          >
            {expanded ? "Show less" : "View more"}
          </button>
        </div>
      )}

      {/* Clean Video Player Modal */}
      {activeVideo && activeVideo.mp4Url && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.authorName} launch video player`}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[880px] rounded-[20px] border border-white/20 bg-white/10 p-2.5 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between gap-4 px-2.5 pb-2.5 pt-1 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <span className="truncate text-[13px] font-medium">
                  {activeVideo.authorName}
                </span>
                <span className="text-[12px] text-white/65">
                  {activeVideo.handle}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeVideo.platformUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-7 items-center gap-1 rounded-full border border-white/25 bg-white/15 px-3 text-[12px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  Open on {activeVideo.platform}
                </a>
                <button
                  type="button"
                  aria-label="Close video player"
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 cursor-pointer"
                >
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
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-black">
              <video
                src={activeVideo.mp4Url}
                poster={activeVideo.thumbnailUrl}
                controls
                autoPlay
                playsInline
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
