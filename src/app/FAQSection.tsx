"use client";

import { useState } from "react";
import { AskAiRow } from "@/components/AskAiRow";
import { CONTACT_EMAIL, PLATFORMS_LIST_TEXT } from "@/config/site";
import {
  CONTAINER_CLASS,
  HorizontalDivider,
  VerticalGuides,
} from "@/components/Section";
import "./faq.css";

interface FAQItemData {
  id: string;
  q: string;
  a: string;
}

const FAQS: FAQItemData[] = [
  {
    id: "what-we-do",
    q: "What does Clip Vault do?",
    a: `Clip Vault turns your startup's launch video, product demo, or founder interview into high-retention short-form clips and distributes them natively across ${PLATFORMS_LIST_TEXT}.`,
  },
  {
    id: "new-footage",
    q: "Do I need to shoot new footage?",
    a: "No. Send us your existing launch video, Loom demo, podcast episode, or raw screen recording. We handle clipping, pacing, captions, hooks, and platform-native formatting end to end.",
  },
  {
    id: "platforms",
    q: "Which platforms do you distribute on?",
    a: `We tailor and publish every clip natively for ${PLATFORMS_LIST_TEXT}, each formatted for that platform's aspect ratio, pacing, and algorithm.`,
  },
  {
    id: "turnaround",
    q: "How fast is the turnaround?",
    a: "Your first batch of launch-ready clips is delivered within 48 to 72 hours of receiving your source footage, timed to hit peak momentum around your launch window.",
  },
  {
    id: "approval",
    q: "Do we approve clips before they go live?",
    a: "Yes. Every clip goes through a clean review queue where you can approve, request tweaks, or swap hooks before anything is published.",
  },
  {
    id: "get-started",
    q: "How do I get started with Clip Vault?",
    a: "Book a quick intro call. We'll review your upcoming launch or existing video assets, map out your clip volume and distribution cadence, and get your first batch rolling.",
  },
];

function PlusMinusIcon() {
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
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <line className="faq-icon-vertical" x1="12" y1="5" x2="12" y2="19" />
    </svg>
  );
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<string>("");

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      data-theme="light"
      className="faq"
      aria-labelledby="faq-heading"
    >
      <HorizontalDivider theme="light" className="absolute top-0" />
      <VerticalGuides theme="light" />

      <div className={CONTAINER_CLASS}>
        <div className="faq__frame">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16 items-start">
            <div>
              <h2 id="faq-heading" className="faq__headline">
                Frequently
                <br />
                asked questions
              </h2>

              <p className="mt-10 text-[14px] font-normal leading-[1.4] text-[#666666]">
                Anything else? Reach out at
              </p>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-4 inline-flex h-[32px] items-center rounded-full bg-[#F2F2F2] px-4 text-[13px] font-medium text-[#171717] transition-colors duration-150 hover:bg-[#E8E8E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
              >
                {CONTACT_EMAIL}
              </a>

              <div className="mt-10">
                <AskAiRow theme="light" />
              </div>
            </div>

            <div>
              <div className="faq__accordion">
                {FAQS.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`faq-row${isOpen ? " is-open" : ""}`}
                    >
                      <button
                        type="button"
                        className="faq-question"
                        aria-expanded={isOpen}
                        aria-controls={`faq-a-${item.id}`}
                        id={`faq-q-${item.id}`}
                        onClick={() => handleToggle(item.id)}
                      >
                        <span>{item.q}</span>
                        <span className="faq-icon" aria-hidden="true">
                          <PlusMinusIcon />
                        </span>
                      </button>

                      <div
                        id={`faq-a-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-q-${item.id}`}
                        className="faq-answer-wrap"
                      >
                        <div className="faq-answer-inner">
                          <div className="faq-answer">
                            <p>{item.a}</p>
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
      </div>
    </section>
  );
}
