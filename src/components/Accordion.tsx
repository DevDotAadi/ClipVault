"use client";

import { useState } from "react";

type AccordionItem = {
  q: string;
  a: string;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className={`accordion space-y-1 ${className || ""}`}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="border-b border-white/10 dark:border-white/8 dark:border-black/[0.10]">
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={`faq-a-${i}`}
              id={`faq-q-${i}`}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
              style={{
                fontSize: "16px",
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: "#0A0A0A",
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
            >
              <span className="text-[#0A0A0A]">{item.q}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  color: "#0A0A0A",
                  transition: "transform 250ms ease, color 150ms ease",
                  transform: isOpen ? "rotate(45deg)" : "none",
                }}
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
            <div
              style={{
                maxHeight: isOpen ? 1000 : 0,
                overflow: "hidden",
                transition: "max-height 300ms ease-out",
              }}
            >
              <p
                className="pb-4 text-[15px] font-normal text-[#0A0A0A]/[0.65] leading-[1.6]"
                style={{ paddingBottom: "22px", paddingRight: "32px" }}
              >
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
