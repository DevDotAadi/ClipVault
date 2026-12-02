"use client";

import { useState } from "react";
import AskAISummary from "@/components/AskAISummary";
import { CONTACT_EMAIL } from "@/config/site";
import {
  CONTAINER_CLASS,
  HorizontalDivider,
  VerticalGuides,
} from "@/components/Section";

interface FAQItemData {
  id: string;
  q: string;
  a: string;
}

const FAQS: FAQItemData[] = [
  {
    id: "what-we-do",
    q: "What does Clip Vault do?",
    a: "We turn product launches, demos, and founder footage into native distribution across every major feed. We run three core programs: Launch Sprints for major releases, Clipping & UGC for daily volume, and Founder Media to build executive reach.",
  },
  {
    id: "new-footage",
    q: "Do we need to shoot new footage?",
    a: "No. Most teams start by sending existing product demos, keynotes, podcasts, or quick founder Looms. If you want fresh footage for a launch or founder series, we handle the brief and framing so recording takes minutes.",
  },
  {
    id: "platforms",
    q: "Which platforms do you distribute on?",
    a: "X, Instagram Reels, TikTok, YouTube Shorts, and LinkedIn. Every cut is edited, paced, and formatted natively for each feed rather than reposted blindly.",
  },
  {
    id: "turnaround",
    q: "How fast is the turnaround?",
    a: "48 hours from raw footage to final cuts. For Launch Sprints, we map hooks ahead of release day so every clip is queued and ready before your announcement goes live.",
  },
  {
    id: "approval",
    q: "Do we approve clips before they go live?",
    a: "Yes. Every clip lands in a simple review queue where you can approve or leave timestamped notes in seconds. Once you sign off, we handle scheduling, publishing, and ongoing hook testing.",
  },
  {
    id: "get-started",
    q: "How do we get started?",
    a: "Book a call with our team. We audit your upcoming launch or existing footage, map the right sprint or monthly cadence, and start shipping within your first week.",
  },
];

function PlusMinusIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-black/45"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <line
        x1="12"
        y1="5"
        x2="12"
        y2="19"
        className="origin-center transition-[transform,opacity] duration-[420ms,300ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: open ? "rotate(90deg)" : "rotate(0deg)",
          opacity: open ? 0 : 1,
        }}
      />
    </svg>
  );
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<string>("");

  return (
    <section
      id="faq"
      data-theme="light"
      className="relative overflow-hidden bg-[var(--color-paper)] text-[#111111] font-sans scroll-mt-24"
      aria-labelledby="faq-heading"
    >
      <HorizontalDivider theme="light" className="absolute top-0" />
      <VerticalGuides theme="light" />

      <div className={`${CONTAINER_CLASS} relative z-10 py-[88px] lg:py-[120px]`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2
              id="faq-heading"
              className="text-[36px] sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-black"
            >
              Frequently asked
              <br />
              questions
            </h2>

            <p className="mt-5 text-[14px] leading-[1.5] text-black/55">
              Anything else? Reach out at
              <br />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-black/80 hover:text-black underline underline-offset-4 transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>

            <div className="mt-8">
              <AskAISummary />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-col gap-2">
              {FAQS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-[12px] bg-black/[0.035] transition-colors hover:bg-black/[0.055]"
                  >
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${item.id}`}
                      id={`faq-q-${item.id}`}
                      onClick={() => setOpenId((prev) => (prev === item.id ? "" : item.id))}
                    >
                      <span className="text-[15px] font-medium tracking-[-0.01em] text-black">
                        {item.q}
                      </span>
                      <PlusMinusIcon open={isOpen} />
                    </button>

                    <div
                      id={`faq-a-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-q-${item.id}`}
                      className="grid transition-[grid-template-rows] duration-[580ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <div
                          className="px-5 pb-4"
                          style={{
                            opacity: isOpen ? 1 : 0,
                            filter: isOpen ? "blur(0px)" : "blur(8px)",
                            transform: isOpen ? "translateY(0)" : "translateY(-6px)",
                            transition: isOpen
                              ? "opacity 550ms cubic-bezier(0.16,1,0.3,1) 70ms, filter 550ms cubic-bezier(0.16,1,0.3,1) 70ms, transform 550ms cubic-bezier(0.16,1,0.3,1) 70ms"
                              : "opacity 340ms cubic-bezier(0.16,1,0.3,1), filter 340ms cubic-bezier(0.16,1,0.3,1), transform 340ms cubic-bezier(0.16,1,0.3,1)",
                          }}
                        >
                          <p className="text-[14px] leading-[1.6] text-black/60">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
