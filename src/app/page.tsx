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

          <div className="relative z-20 flex h-full w-full flex-col">
            <div className="h-24 shrink-0" />

            <div className="flex flex-1 items-center pb-12">
              <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-14">
                <div className="max-w-[720px] text-left">
                  <h1 className="-ml-[0.04em] text-[44px] sm:text-[52px] lg:text-[60px] font-normal tracking-[-0.03em] leading-[1.05] text-white">
                    <span className="block">We clip your launch.</span>
                    <span className="block">And make it spread.</span>
                  </h1>

                  <p className="mt-7 max-w-[34rem] text-balance text-[16px] sm:text-[17px] lg:text-[18px] font-normal tracking-[-0.005em] leading-[1.55] text-white/80">
                    Short-form distribution for startups and builders across{" "}
                    {PLATFORMS_LIST_TEXT}.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <ActionButton href={BOOKING_URL} variant="primary-dark" external>
                      Book a call
                    </ActionButton>

                    <ActionButton href="#how-it-works" variant="secondary-dark">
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

      <Footer />
    </>
  );
}
