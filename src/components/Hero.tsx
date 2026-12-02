"use client";

import Image from "next/image";
import { BOOKING_URL } from "@/lib/config";
import { ActionButton } from "@/components/ui/ActionButton";

const PLATFORMS = ["YouTube Shorts", "Instagram Reels", "TikTok", "LinkedIn", "X"];

export default function Hero() {
  return (
    <section
      className="relative h-[100svh] w-full overflow-hidden bg-black"
      data-theme="dark"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          quality={100}
          unoptimized
          className="h-full w-full object-cover object-center md:origin-center md:scale-[1.35] md:-translate-x-[16%]"
        />
      </div>

      {/* Contrast scrims */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.52)_42%,rgba(0,0,0,0.14)_68%,transparent_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />
      </div>

      {/* Foreground content */}
      <div className="relative z-20 flex h-full flex-col justify-between">
        <div className="h-24 shrink-0" />

        <div className="flex flex-1 items-center pb-12 sm:pb-16">
          <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
            <div className="max-w-[600px] pt-10 md:pt-14">
              <h1 className="font-sans text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] sm:text-[58px] lg:text-[68px]">
                <span className="block">We clip your launch.</span>
                <span className="block">And make it spread.</span>
              </h1>

              <p className="mt-5 max-w-[44ch] font-sans text-[15.5px] font-normal leading-[1.5] tracking-[-0.01em] text-white/85 sm:text-[17px]">
                Short form distribution for startups and builders across YouTube Shorts, Instagram Reels, TikTok, LinkedIn, and X.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ActionButton href={BOOKING_URL} variant="primary-dark" external>
                  Book a call
                </ActionButton>
                <ActionButton href="#how-it-works" variant="secondary-dark-glass">
                  How it works
                </ActionButton>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom platform strip */}
        <div className="w-full pb-8 pt-4">
          <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                Distributed on
              </span>
              <div className="relative w-full overflow-hidden mask-gradient">
                <div className="flex animate-scroll-left items-center gap-10 whitespace-nowrap">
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
      </div>
    </section>
  );
}
