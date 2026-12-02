"use client";

import { PLATFORMS_LIST_TEXT, SITE_NAME } from "@/config/site";

const PROMPT = encodeURIComponent(
  `Tell me about ${SITE_NAME} by The Beyond Search, how they clip startup launch videos and distribute them across ${PLATFORMS_LIST_TEXT}.`
);

const items = [
  {
    id: "chatgpt",
    label: `Ask ChatGPT about ${SITE_NAME}`,
    href: "https://chatgpt.com/?q=" + PROMPT,
    src: "/icons/openai.svg",
  },
  {
    id: "claude",
    label: `Ask Claude about ${SITE_NAME}`,
    href: "https://claude.ai/new?q=" + PROMPT,
    src: "/icons/claude.svg",
  },
  {
    id: "perplexity",
    label: `Ask Perplexity about ${SITE_NAME}`,
    href: "https://www.perplexity.ai/search?q=" + PROMPT,
    src: "/icons/perplexity.svg",
  },
  {
    id: "gemini",
    label: `Ask Gemini about ${SITE_NAME}`,
    href: "https://gemini.google.com/app?q=" + PROMPT,
    src: "/icons/gemini.svg",
  },
];

export function AskAiRow({
  theme = "light",
  showLabel = true,
}: {
  theme?: "light" | "dark";
  showLabel?: boolean;
}) {
  const isLight = theme === "light";

  return (
    <div>
      <div className="flex items-center gap-2">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={`flex h-10 w-10 items-center justify-center rounded-[10px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] ${
              isLight
                ? "bg-black/[0.045] text-black/80 hover:-translate-y-0.5 hover:bg-black/[0.09] hover:text-black active:scale-[0.97]"
                : "border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]"
            }`}
          >
            <img
              src={item.src}
              alt=""
              aria-hidden="true"
              className={`h-[18px] w-[18px] object-contain ${
                isLight ? "brightness-0 opacity-85" : "brightness-0 invert opacity-90"
              }`}
            />
          </a>
        ))}
      </div>

      {showLabel && (
        <p
          className={`mt-3 text-[13px] font-medium tracking-[-0.01em] ${
            isLight ? "text-black/85" : "text-white"
          }`}
        >
          Ask AI about {SITE_NAME}
        </p>
      )}
    </div>
  );
}
