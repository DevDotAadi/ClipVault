"use client";

import { BOOKING_URL } from "@/config/site";
import { HorizontalDivider } from "@/components/Section";

const STARFIELD_STYLE: React.CSSProperties = {
  backgroundImage: [
    "radial-gradient(1px 1px at 24px 38px, rgba(255,255,255,0.35), transparent)",
    "radial-gradient(1px 1px at 96px 84px, rgba(255,255,255,0.18), transparent)",
    "radial-gradient(1px 1px at 168px 52px, rgba(255,255,255,0.28), transparent)",
    "radial-gradient(1px 1px at 244px 118px, rgba(255,255,255,0.2), transparent)",
    "radial-gradient(1px 1px at 312px 28px, rgba(255,255,255,0.16), transparent)",
    "radial-gradient(1px 1px at 58px 146px, rgba(255,255,255,0.24), transparent)",
    "radial-gradient(1px 1px at 204px 164px, rgba(255,255,255,0.26), transparent)",
    "radial-gradient(1px 1px at 286px 76px, rgba(255,255,255,0.2), transparent)",
  ].join(","),
  backgroundSize:
    "340px 340px, 520px 520px, 710px 710px, 460px 460px, 620px 620px, 580px 580px, 760px 760px, 680px 680px",
  backgroundPosition:
    "0 0, 40px 60px, 120px 20px, 80px 100px, 200px 40px, 30px 180px, 160px 140px, 260px 80px",
};

export default function ClosingCta() {
  return (
    <section
      id="footer-cta"
      data-theme="dark"
      aria-labelledby="closing-cta-heading"
      className="relative w-full h-[500px] overflow-hidden bg-black sm:h-[540px] lg:h-[580px]"
    >
      <HorizontalDivider theme="dark" className="absolute top-0 z-20" />

      {/* Full-bleed starfield + moon behind rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-60"
        style={STARFIELD_STYLE}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center"
      >
        <div
          className="relative w-full max-w-[1480px] translate-y-[14%] sm:translate-y-[16%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          }}
        >
          <img
            src="/horizon.webp"
            alt=""
            loading="eager"
            decoding="async"
            className="block h-auto w-full select-none"
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-24 bg-gradient-to-b from-black via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-black via-black/75 to-transparent"
      />

      {/* Rails overlay (same alignment as FAQ/Footer) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
        <div className="mx-auto h-full w-full max-w-[1240px] px-2 sm:px-4">
          <div className="relative h-full w-full">
            <div className="rail-v rail-v--dark absolute bottom-0 left-0 top-0" />
            <div className="rail-v rail-v--dark absolute bottom-0 right-0 top-0" />
          </div>
        </div>
      </div>

      {/* Content + subtle overlay */}
      <div className="relative z-10 mx-auto h-full max-w-[1240px]">
        {/* Subtle grid + rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, #000 0%, rgba(0,0,0,0.65) 44%, transparent 74%)",
            maskImage:
              "radial-gradient(circle at 50% 50%, #000 0%, rgba(0,0,0,0.65) 44%, transparent 74%)",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.075) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
              backgroundPosition: "center center",
            }}
          />
          <svg className="absolute inset-0 h-full w-full" overflow="visible">
            <circle cx="50%" cy="50%" r="110" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none" />
            <circle cx="50%" cy="50%" r="210" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none" />
            <circle cx="50%" cy="50%" r="320" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none" />
          </svg>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[6] bg-[radial-gradient(ellipse_52%_44%_at_50%_54%,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.3)_58%,transparent_100%)]"
        />

        <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 text-center">
          <h2
            id="closing-cta-heading"
            className="font-sans text-[40px] font-medium leading-[1.05] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[52px]"
          >
            Work With Us
          </h2>

          <p className="mt-3.5 max-w-[38ch] font-sans text-[16px] font-normal leading-[1.45] tracking-[-0.015em] text-white/75 sm:text-[18px]">
            Book an intro call to map your launch
            <br className="hidden sm:block" />
            and distribution. Spots are limited.
          </p>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 font-sans text-[13.5px] font-medium tracking-[-0.01em] text-black shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-all duration-150 hover:bg-white/90"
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
              aria-hidden="true"
              className="h-3.5 w-3.5"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
