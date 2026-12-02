import Image from "next/image";
import Navbar from "@/components/Navbar";
import { ActionButton } from "@/components/ui/ActionButton";
import WhatWeClip from "@/components/WhatWeClip";
import WhatWeDo from "@/components/WhatWeDo";
import MultiFormatShowcase from "@/components/MultiFormatShowcase";
import HowItWorks from "@/components/HowItWorks";

import WeeklyRadar from "@/components/WeeklyRadar";
import Results from "@/components/Results";
import CaseStudies from "@/components/CaseStudies";
import FAQSection from "./FAQSection";
import ClosingCta from "@/components/ClosingCta";
import Footer from "./Footer";
import {
  BEYOND_SEARCH_URL,
  BOOKING_URL,
  CONTACT_EMAIL,
  PLATFORMS_LIST_TEXT,
  SITE_NAME,
  SITE_URL,
} from "@/config/site";
import { FAQS } from "@/content/faq";

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    parentOrganization: {
      "@type": "Organization",
      name: "The Beyond Search",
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
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Contrast scrims */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.52)_42%,rgba(0,0,0,0.14)_68%,transparent_100%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-28 bg-gradient-to-b from-black/45 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden sm:block"
          >
            <div className="mx-auto h-full w-full max-w-[1240px] px-2 sm:px-4">
              <div className="relative h-full w-full">
                <div
                  className="rail-v absolute bottom-0 left-0 top-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(to bottom, rgba(255,255,255,0.24) 50%, transparent 50%)",
                  }}
                />
                <div
                  className="rail-v absolute bottom-0 right-0 top-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(to bottom, rgba(255,255,255,0.24) 50%, transparent 50%)",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="relative z-20 flex h-full w-full flex-col">
            <div className="h-24 shrink-0" />

            <div className="flex flex-1 items-center pb-12 sm:pb-16">
              <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
                <div className="max-w-[600px] text-left">
                  <h1 className="font-sans text-[38px] font-medium leading-[1.06] tracking-[-0.032em] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.3)] sm:text-[48px] lg:text-[54px]">
                    <span className="block">We clip your launch.</span>
                    <span className="block">And make it spread.</span>
                  </h1>

                  <p className="mt-4 max-w-[52ch] font-sans text-[15px] font-normal leading-[1.52] tracking-[-0.01em] text-white/80 sm:text-[16px]">
                    Short form distribution for startups and builders across
                    <br className="hidden sm:block" />
                    YouTube Shorts, Instagram Reels, TikTok, LinkedIn, and X.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <ActionButton href={BOOKING_URL} variant="primary-dark" external>
                      Book a call
                    </ActionButton>

                    <ActionButton href="#how-it-works" variant="secondary-dark-glass" icon={false}>
                      How it works
                    </ActionButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <WhatWeClip />
        <WhatWeDo />
        <MultiFormatShowcase />
        <CaseStudies />
        <HowItWorks />
        <Results />
        <WeeklyRadar />
        <FAQSection />
        <ClosingCta />
      </main>

      <Footer withTopDivider={false} />
    </>
  );
}
