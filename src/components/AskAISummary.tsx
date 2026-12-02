"use client";

import { useSyncExternalStore } from "react";

const EMPTY_SUBSCRIBE = () => () => {};
function getOrigin() {
  return window.location.origin;
}
function getServerOrigin() {
  return "https://clipvault.co";
}

function buildPrompt(origin: string) {
  return `Summarize Clip Vault (${origin}): what services they offer (Launch Sprints, Clipping & UGC, Founder Media), who they work with, and how their distribution engine works.`;
}

const AI_ITEMS = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    icon: "/icons/openai.svg",
    href: (q: string) => `https://chatgpt.com/?q=${q}`,
  },
  {
    id: "claude",
    name: "Claude",
    icon: "/icons/claude.svg",
    href: (q: string) => `https://claude.ai/new?q=${q}`,
  },
  {
    id: "gemini",
    name: "Gemini",
    icon: "/icons/gemini.svg",
    href: (q: string) => `https://gemini.google.com/app?q=${q}`,
  },
  {
    id: "grok",
    name: "Grok",
    icon: "/icons/grok.svg",
    href: (q: string) => `https://grok.com/?q=${q}`,
  },
  {
    id: "perplexity",
    name: "Perplexity",
    icon: "/icons/perplexity.svg",
    href: (q: string) => `https://www.perplexity.ai/search/new?q=${q}`,
  },
] as const;

export default function AskAISummary() {
  const origin = useSyncExternalStore(EMPTY_SUBSCRIBE, getOrigin, getServerOrigin);
  const encodedPrompt = encodeURIComponent(buildPrompt(origin));

  return (
    <div className="inline-flex flex-col font-sans">
      <p className="mb-2.5 text-[13px] font-medium tracking-[-0.01em] text-black/45">
        Still deciding? Ask your AI about us.
      </p>
      <div className="flex items-center gap-2">
        {AI_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href(encodedPrompt)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask ${item.name} about Clip Vault`}
            className="group flex h-10 w-10 items-center justify-center rounded-[11px] bg-black/[0.045] transition-colors duration-150 hover:bg-black/[0.09]"
          >
            <img
              src={item.icon}
              alt=""
              aria-hidden="true"
              className="h-[18px] w-[18px] object-contain brightness-0 opacity-80 transition-opacity duration-150 group-hover:opacity-100"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
