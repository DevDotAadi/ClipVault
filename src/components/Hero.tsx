"use client";

import Image from "next/image";
import Link from "next/link";
import { SiYoutube, SiInstagram, SiTiktok, SiX } from "react-icons/si";
import { BOOKING_URL } from "@/lib/config";

const PLATFORMS = ["YouTube Shorts", "Instagram Reels", "TikTok", "X"];

export default function Hero() {
  return (
    <section
      className="relative h-[100svh] w-full overflow-hidden bg-black"
      data-theme="dark"
    >
      {/* Background image layer */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          quality={95}
          unoptimized
          className="object-cover object-center h-full w-full md:origin-center md:scale-[1.35] md:-translate-x-[16%]"
        />
      </div>

      {/* Dark readability scrim */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-black/[48] bg-gradient-to-b from-black/[52] via-black/[40] to-black/[52]" />

      {/* Foreground content */}
      <div className="relative z-20 flex h-full flex-col justify-between">
        {/* Navbar (will be overlaid by fixed navbar) */}
        <div className="h-24 shrink-0" />

        {/* Centered content */}
        <div className="flex flex-1 items-center px-6 py-24 text-center">
          <div className="mx-auto max-w-[580px] text-left pt-10 md:pt-14">
            <h1
              className="text-[44px] sm:text-[52px] lg:text-[64px] font-normal tracking-[-0.03em] leading-[1.08] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]"
              style={{ fontSize: "clamp(44px, 5vw, 84px)" }}
            >
              <span className="block">We clip your launch.</span>
              <span className="block">And make it spread.</span>
            </h1>

            <p
              className="mt-5 max-w-[40rem] text-[20px] font-normal leading-relaxed text-white/80"
            >
              Short-form distribution for startups and builders. We cut your demo
              or launch video into clips and post them across YouTube Shorts,
              Reels, TikTok and X.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black shadow-lg hover:bg-white/90 transition-colors"
              >
                Book a call
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-black"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom platform strip */}
        <div className="w-full px-6 pb-8 pt-4">
          <div className="mx-auto max-w-[1200px] flex flex-col items-center gap-3 text-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
              Distributed on
            </span>
            <div className="relative w-full overflow-hidden mask-gradient">
              <div className="flex items-center gap-10 whitespace-nowrap animate-scroll-left">
                {PLATFORMS.map((p) => (
                  <span key={p} className="text-base font-medium text-white/[0.65]">
                    {p}
                  </span>
                ))}
                {PLATFORMS.map((p) => (
                  <span key={`dup-${p}`} className="text-base font-medium text-white/[0.65]">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
