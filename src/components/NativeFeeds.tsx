"use client";

import { useState } from "react";
import {
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { PLATFORMS, type Platform } from "@/config/site";
import { NATIVE_PREVIEWS } from "@/content/playbooks";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

const PLATFORM_ICONS: Record<
  Platform,
  React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>
> = {
  "YouTube Shorts": FaYoutube,
  "Instagram Reels": FaInstagram,
  TikTok: FaTiktok,
  LinkedIn: FaLinkedin,
  X: FaXTwitter,
};

export default function NativeFeeds() {
  const [selected, setSelected] = useState<"All" | Platform>("All");

  const items =
    selected === "All"
      ? NATIVE_PREVIEWS
      : NATIVE_PREVIEWS.filter((item) => item.platform === selected);

  return (
    <Section
      id="feeds"
      theme="light"
      labelledBy="native-feeds-heading"
      withTopDivider
    >
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="native-feeds-heading"
              className="text-[clamp(32px,4.5vw,56px)] font-normal tracking-[-0.03em] leading-[1.06] text-[var(--color-dark-text)]"
            >
              Native to every feed
            </h2>
            <p className="mt-3 max-w-[34rem] text-[18px] font-normal leading-[1.6] text-[var(--color-muted-light)]">
              Illustrative format previews showing how each clip is framed per
              platform.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter by platform"
            className="flex flex-wrap items-center gap-1.5 rounded-[20px] sm:rounded-full border border-black/10 bg-white p-1.5 sm:p-1"
          >
            {(["All", ...PLATFORMS] as const).map((tab) => {
              const isActive = selected === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] ${
                    isActive
                      ? "bg-[#111111] text-white"
                      : "text-[var(--color-muted-light)] hover:text-[var(--color-dark-text)]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = PLATFORM_ICONS[item.platform];
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-[20px] border border-[var(--color-line-light)] bg-white p-5 transition-colors duration-150 hover:border-black/25"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F3] text-[#111111]">
                      <Icon size={15} aria-hidden />
                    </span>
                    <div>
                      <p className="text-[14px] font-medium text-[var(--color-dark-text)]">
                        {item.platform}
                      </p>
                      <p className="text-[12px] text-[var(--color-muted-light)]">
                        {item.formatLabel}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#F3F3F3] px-2.5 py-1 text-[11px] font-medium text-[var(--color-muted-light)]">
                    Preview
                  </span>
                </div>

                {/* Caption & Hook */}
                <p className="mt-4 text-[15px] font-medium leading-[1.45] text-[var(--color-dark-text)]">
                  &ldquo;{item.hook}&rdquo;
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--color-muted-light)]">
                  {item.caption}
                </p>
              </div>

              {/* Illustrative frame */}
              <div className="mt-5 flex h-[160px] items-center justify-center rounded-[14px] border border-black/8 bg-[#F3F3F3] p-4">
                <div
                  className={`flex items-center justify-center rounded-[10px] border border-black/10 bg-white ${
                    item.aspect === "9:16"
                      ? "h-[124px] w-[72px]"
                      : "h-[96px] w-[170px]"
                  }`}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-white">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M3 2.25L9.75 6L3 9.75V2.25Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
