import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CaseStudies from "@/components/CaseStudies";
import ClosingCta from "@/components/ClosingCta";
import Footer from "@/app/Footer";
import {
  CONTAINER_CLASS,
  VerticalGuides,
} from "@/components/Section";

export const metadata: Metadata = {
  title: "Case Studies | Clip Vault",
  description:
    "Distribution breakdowns and measurable launch outcomes across AI, SaaS, and consumer products.",
};

export default function CaseStudiesPage() {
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
              Case Studies
            </p>
            <h1 className="mt-4 max-w-[680px] text-[36px] sm:text-[50px] font-medium tracking-[-0.035em] leading-[1.08] text-[#111111]">
              Distribution breakdowns.
            </h1>
            <p className="mt-4 max-w-[520px] text-[15.5px] sm:text-[17px] leading-[1.55] text-black/60">
              How software, AI, and consumer teams turn launches and raw demos
              into compounding short-form reach.
            </p>
          </div>
        </section>

        <CaseStudies />
        <ClosingCta />
      </main>

      <Footer withTopDivider={false} />
    </div>
  );
}
