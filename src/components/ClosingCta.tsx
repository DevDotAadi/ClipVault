"use client";

import { BOOKING_URL } from "@/config/site";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export default function ClosingCta() {
  const ticks = Array.from({ length: 72 });

  return (
    <section
      data-theme="dark"
      aria-labelledby="closing-cta-heading"
      className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-[var(--color-black)] py-[clamp(80px,10vw,136px)]"
    >
      <VerticalGuides theme="dark" />

      {/* Soft low accent glow at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 100%, rgba(255, 90, 31, 0.14), transparent 70%)",
        }}
      />

      {/* Faint vault-dial SVG behind text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: 0.34,
          WebkitMaskImage:
            "radial-gradient(circle at center, black 35%, transparent 72%)",
          maskImage:
            "radial-gradient(circle at center, black 35%, transparent 72%)",
        }}
      >
        <svg
          viewBox="0 0 600 600"
          className="h-[540px] w-[540px] max-w-[92vw] max-h-[92vw]"
          fill="none"
        >
          {/* Outer ring with 72 tick marks + 1 accent marker, rotating clockwise */}
          <g className="origin-center animate-spin-slow">
            <circle
              cx="300"
              cy="300"
              r="260"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
            {ticks.map((_, i) => {
              const angle = (i * 360) / 72;
              const isMajor = i % 6 === 0;
              return (
                <line
                  key={i}
                  x1="300"
                  y1={isMajor ? "32" : "36"}
                  x2="300"
                  y2="46"
                  stroke={
                    i === 0
                      ? "#FF5A1F"
                      : isMajor
                        ? "rgba(255,255,255,0.45)"
                        : "rgba(255,255,255,0.2)"
                  }
                  strokeWidth={i === 0 ? "2.5" : "1"}
                  transform={`rotate(${angle} 300 300)`}
                />
              );
            })}
            <circle cx="300" cy="40" r="4" fill="#FF5A1F" />
          </g>

          {/* Dashed middle ring */}
          <circle
            cx="300"
            cy="300"
            r="205"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />

          {/* Solid inner ring, rotating counter-clockwise */}
          <g className="origin-center animate-spin-reverse-slow">
            <circle
              cx="300"
              cy="300"
              r="148"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
            />
            <circle cx="300" cy="152" r="2.5" fill="rgba(255,255,255,0.4)" />
          </g>
        </svg>
      </div>

      <div className={`relative z-10 ${CONTAINER_CLASS} text-center`}>
        <Reveal>
          <h2
            id="closing-cta-heading"
            className="mx-auto max-w-[16ch] text-[clamp(36px,5.5vw,64px)] font-normal tracking-[-0.03em] leading-[1.04] text-white"
          >
            Let&apos;s clip your launch.
          </h2>
          <p className="mx-auto mt-5 max-w-[34rem] text-[18px] font-normal leading-[1.6] text-[var(--color-muted-dark)]">
            Book a call and we&apos;ll tell you what&apos;s worth clipping and
            where to post it.
          </p>
          <div className="mt-9 flex justify-center">
            <Button href={BOOKING_URL} variant="light" size="lg" external>
              Book a call
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
