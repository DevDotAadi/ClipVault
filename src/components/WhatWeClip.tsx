"use client";

import { HorizontalDivider, VerticalGuides } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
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
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="3 3 18 18"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const PLATFORMS = [
  {
    name: "X",
    format: "16:9 Native",
    Icon: XIcon,
    iconSize: "h-[18px] w-[18px]",
  },
  {
    name: "YouTube Shorts",
    format: "9:16 Vertical",
    Icon: YouTubeIcon,
    iconSize: "h-[22px] w-[22px]",
  },
  {
    name: "Instagram Reels",
    format: "9:16 Vertical",
    Icon: InstagramIcon,
    iconSize: "h-[19px] w-[19px]",
  },
  {
    name: "TikTok",
    format: "9:16 Vertical",
    Icon: TikTokIcon,
    iconSize: "h-[20px] w-[20px]",
  },
  {
    name: "LinkedIn",
    format: "4:5 & 16:9",
    Icon: LinkedInIcon,
    iconSize: "h-[21px] w-[21px]",
  },
] as const;

export default function WhatWeClip() {
  return (
    <section
      data-theme="light"
      aria-labelledby="what-we-clip-heading"
      className="relative w-full bg-[var(--color-paper)] text-neutral-950"
    >
      <VerticalGuides theme="light" />
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-2 sm:px-4">
        <Reveal>
          <p
            id="what-we-clip-heading"
            className="pt-10 pb-5 text-center text-[13px] font-medium tracking-[-0.01em] text-black/45"
          >
            Native distribution across
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="relative">
            <HorizontalDivider theme="light" contained={false} />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {PLATFORMS.map(({ name, format, Icon, iconSize }, index) => {
                const isLastDesktop = index === PLATFORMS.length - 1;
                const isLastMobileCol = index % 2 === 1 || isLastDesktop;
                const isLastMobileRow = index >= 4;

                return (
                  <div
                    key={name}
                    aria-label={`${name} — ${format}`}
                    className={`group relative flex flex-col items-center justify-center gap-2.5 px-4 py-7 transition-colors duration-200 hover:bg-black/[0.02] ${
                      isLastDesktop ? "col-span-2 sm:col-span-1" : ""
                    }`}
                  >
                    <span className="flex h-6 w-6 items-center justify-center">
                      <Icon
                        className={`${iconSize} text-black/80 transition-colors duration-200 group-hover:text-black`}
                      />
                    </span>
                    <span className="text-[12px] font-medium tracking-[-0.01em] text-black/45">
                      {format}
                    </span>

                    {!isLastMobileCol && (
                      <div
                        aria-hidden="true"
                        className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 right-0 sm:hidden"
                      />
                    )}
                    {!isLastDesktop && (
                      <div
                        aria-hidden="true"
                        className="rail-v rail-v--light pointer-events-none absolute top-0 bottom-0 right-0 hidden lg:block"
                      />
                    )}
                    {!isLastMobileRow && (
                      <div
                        aria-hidden="true"
                        className="rail-h rail-h--light pointer-events-none absolute right-0 bottom-0 left-0 sm:hidden"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
