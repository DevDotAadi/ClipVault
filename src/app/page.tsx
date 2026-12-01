import Image from "next/image";
import {
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import Navbar from "@/components/Navbar";
import { VerticalGuides } from "@/components/Section";
import WhatWeClip from "@/components/WhatWeClip";
import WhatWeDo from "@/components/WhatWeDo";
import HowItWorks from "@/components/HowItWorks";
import Playbooks from "@/components/Playbooks";
import WeeklyRadar from "@/components/WeeklyRadar";
import Results from "@/components/Results";
import CaseStudies from "@/components/CaseStudies";
import Comparison from "@/components/Comparison";
import FAQSection from "./FAQSection";
import ClosingCta from "@/components/ClosingCta";
import Footer from "./Footer";
import {
  BEYOND_SEARCH_URL,
  BOOKING_URL,
  CONTACT_EMAIL,
  PLATFORMS,
  PLATFORMS_LIST_TEXT,
  SITE_NAME,
  SITE_URL,
  type Platform,
} from "@/config/site";
import { FAQS } from "@/content/faq";

const PLATFORM_ICON_MAP: Record<
  Platform,
  React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>
> = {
  "YouTube Shorts": FaYoutube,
  "Instagram Reels": FaInstagram,
  TikTok: FaTiktok,
  LinkedIn: FaLinkedin,
  X: FaXTwitter,
};

function HeroChevron() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    parentOrganization: {
      "@type": "Organization",
      name: "Beyond Search",
      url: BEYOND_SEARCH_URL,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />

      <Navbar />

      <main>
        {/* HERO - Dark */}
        <section
          data-theme="dark"
          className="relative h-dvh min-h-[640px] w-full overflow-hidden bg-black"
        >
          <div className="absolute inset-0 z-0 h-full w-full">
            <Image
              src="/hero-bg.png"
              alt=""
              fill
              sizes="100vw"
              priority
              quality={100}
              unoptimized
              className="object-cover object-center h-full w-full"
            />
          </div>

          {/* Top overlay for navbar contrast */}
          <div className="absolute inset-x-0 top-0 z-10 h-[240px] pointer-events-none bg-gradient-to-b from-black/55 to-transparent" />
          {/* Existing left and bottom overlays */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-28 pointer-events-none bg-gradient-to-t from-black/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-24 pointer-events-none bg-gradient-to-t from-[#0A0A0A] to-transparent" />

          <VerticalGuides theme="dark" />

          <div className="relative z-20 flex h-full w-full flex-col justify-between">
            <div className="h-24 shrink-0" />

            <div className="flex flex-1 items-center">
              <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-14">
                <div className="hero-fade-in max-w-[720px] text-left">
                  <h1 className="-ml-[0.04em] text-[44px] sm:text-[52px] lg:text-[60px] font-normal tracking-[-0.03em] leading-[1.05] text-white">
                    <span className="block">We clip your launch.</span>
                    <span className="block">And make it spread.</span>
                  </h1>

                  <p className="mt-7 max-w-[34rem] text-balance text-[16px] sm:text-[17px] lg:text-[18px] font-normal tracking-[-0.005em] leading-[1.55] text-white/80">
                    Short-form distribution for startups and builders across{" "}
                    {PLATFORMS_LIST_TEXT}.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-5 text-[14px] font-medium text-[#0A0A0A] transition-[color,background-color,opacity] duration-150 ease-out hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      Book a call
                      <HeroChevron />
                    </a>

                    <a
                      href="#how-it-works"
                      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-white/35 bg-transparent px-5 text-[14px] font-medium text-white transition-[color,background-color,border-color,opacity] duration-150 ease-out hover:border-white/60 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      How it works
                      <HeroChevron />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full pb-8 md:pb-12 pt-2">
              <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center px-6 sm:px-10 lg:px-14">
                <p className="text-[14px] font-normal tracking-normal text-white/60">
                  Distributed on
                </p>
                <ul className="mt-4 flex items-center gap-6 sm:gap-8">
                  {PLATFORMS.map((platform) => {
                    const Icon = PLATFORM_ICON_MAP[platform];
                    return (
                      <li key={platform}>
                        <span
                          aria-label={platform}
                          className="inline-flex h-6 w-6 items-center justify-center text-white/[0.72] transition-colors duration-150 ease-out hover:text-white"
                        >
                          <Icon size={20} aria-hidden />
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <WhatWeClip />
        <WhatWeDo />
        <HowItWorks />
        <Playbooks />
        <WeeklyRadar />
        <Results />
        <CaseStudies />
        <Comparison />
        <FAQSection />
        <ClosingCta />
      </main>

      <Footer />
    </>
  );
}
