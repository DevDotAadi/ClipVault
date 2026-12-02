import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import WeeklyRadar from "@/components/WeeklyRadar";
import ClosingCta from "@/components/ClosingCta";
import Footer from "@/app/Footer";
import {
  CONTAINER_CLASS,
  VerticalGuides,
} from "@/components/Section";

export const metadata: Metadata = {
  title: "Weekly Radar | Clip Vault",
  description:
    "Launches on our radar: the sharpest product launches, founder demos, and distribution plays tracked weekly by Clip Vault.",
};

export default function RadarPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-paper)] text-[#111111]">
      <Navbar />

      <main id="main-content" className="relative flex-1">
        <section
          data-theme="light"
          className="relative overflow-hidden bg-[var(--color-paper)] text-[#111111] pt-10 pb-14 sm:pt-14 sm:pb-16"
        >
          <VerticalGuides theme="light" />
          <div className={`relative z-10 ${CONTAINER_CLASS}`}>
            <p className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-black/45">
              Weekly Radar
            </p>
            <h1 className="mt-4 max-w-[680px] text-[36px] sm:text-[50px] font-medium tracking-[-0.035em] leading-[1.08] text-[#111111]">
              Launches on our radar.
            </h1>
            <p className="mt-4 max-w-[520px] text-[15.5px] sm:text-[17px] leading-[1.55] text-black/60">
              Every week we dissect the product drops, founder clips, and hooks
              breaking out across X, Reels, Shorts, and TikTok.
            </p>
          </div>
        </section>

        <WeeklyRadar variant="page" hideHeading />
        <ClosingCta />
      </main>

      <Footer withTopDivider={false} />
    </div>
  );
}
