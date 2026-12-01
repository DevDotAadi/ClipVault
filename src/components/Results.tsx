import { SHOW_RESULTS } from "@/config/site";
import { RESULTS } from "@/content/results";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export default function Results() {
  if (!SHOW_RESULTS || RESULTS.length === 0) return null;

  return (
    <Section
      id="results"
      theme="dark"
      labelledBy="results-heading"
      withTopDivider
      className="overflow-hidden"
    >
      {/* Code-drawn orbital vector horizon (no raster photo) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] w-full sm:h-[340px]"
        fill="none"
      >
        <ellipse
          cx="600"
          cy="480"
          rx="680"
          ry="260"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="600"
          cy="480"
          rx="520"
          ry="190"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="887" cy="244" r="4" fill="#FF5A1F" />
      </svg>

      {/* Soft bottom vignette so dashed horizon emerges cleanly from #0A0A0A */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0A0A] to-transparent"
      />

      <div className="relative z-10 py-10 sm:py-16">
        <Reveal>
          <h2
            id="results-heading"
            className="mx-auto max-w-[16ch] text-center text-[clamp(30px,4vw,46px)] font-normal tracking-[-0.03em] leading-[1.08] text-white"
          >
            Distribution, by the numbers
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:mt-16 md:grid-cols-3">
          {RESULTS.map((item, index) => {
            const hasNext = index < RESULTS.length - 1;
            return (
              <Reveal key={item.number} delay={index * 60}>
                <div className="relative flex flex-col items-center px-6 py-8 text-center md:py-4">
                  {hasNext && (
                    <>
                      <div
                        aria-hidden="true"
                        className="rail-v rail-v--dark pointer-events-none absolute top-2 bottom-2 right-0 hidden md:block"
                      />
                      <div
                        aria-hidden="true"
                        className="rail-h rail-h--dark pointer-events-none absolute right-8 bottom-0 left-8 md:hidden"
                      />
                    </>
                  )}

                  <p className="text-[clamp(44px,5.5vw,64px)] font-normal leading-none tracking-[-0.03em] text-white tabular-nums">
                    {item.number}
                  </p>
                  <p className="mt-3 max-w-[24ch] text-[14px] font-normal leading-[1.5] text-white/60 sm:text-[15px]">
                    <span className="block">{item.captionLine1}</span>
                    <span className="block">{item.captionLine2}</span>
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
