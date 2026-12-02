"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { FaInstagram, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { BEYOND_SEARCH_URL, BOOKING_URL, CONTACT_EMAIL, SOCIAL } from "@/config/site";
import { VerticalGuides } from "@/components/Section";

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
  { id: "chatgpt", name: "ChatGPT", icon: "/icons/openai.svg", href: (q: string) => `https://chatgpt.com/?q=${q}` },
  { id: "claude", name: "Claude", icon: "/icons/claude.svg", href: (q: string) => `https://claude.ai/new?q=${q}` },
  { id: "gemini", name: "Gemini", icon: "/icons/gemini.svg", href: (q: string) => `https://gemini.google.com/app?q=${q}` },
  { id: "grok", name: "Grok", icon: "/icons/grok.svg", href: (q: string) => `https://grok.com/?q=${q}` },
  { id: "perplexity", name: "Perplexity", icon: "/icons/perplexity.svg", href: (q: string) => `https://www.perplexity.ai/search/new?q=${q}` },
] as const;

export default function Footer({
  withTopDivider = true,
}: {
  withTopDivider?: boolean;
} = {}) {
  const origin = useSyncExternalStore(EMPTY_SUBSCRIBE, getOrigin, getServerOrigin);
  const encodedPrompt = encodeURIComponent(buildPrompt(origin));

  return (
    <footer
      data-theme="dark"
      className="relative w-full overflow-hidden bg-black text-white"
    >
      {withTopDivider && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10">
          <div className="mx-auto w-full max-w-[1240px] px-2 sm:px-4">
            <div className="border-t border-dashed border-white/[0.12]" />
          </div>
        </div>
      )}
      <VerticalGuides theme="dark" />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-7 pt-12 sm:px-10 sm:pb-8 sm:pt-14 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column */}
          <div className="flex flex-col items-start lg:col-span-5">
            <span className="font-sans text-[15px] font-semibold tracking-[-0.015em] text-white">
              Clip Vault
            </span>
            <span className="mt-0.5 font-sans text-[13px] text-white/45">
              by The Beyond Search
            </span>

            <div className="mt-6 flex flex-col gap-1.5 font-sans text-[14px] leading-[1.5] text-white/50">
              <p>Launch clipping &amp; native distribution.</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors hover:text-white/80"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="mt-7">
              <div className="flex items-center gap-2">
                {AI_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href(encodedPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask ${item.name} about Clip Vault`}
                    className="group flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/[0.08] transition-colors duration-150 hover:bg-white/[0.15]"
                  >
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className="h-[18px] w-[18px] object-contain brightness-0 invert opacity-75 transition-opacity duration-150 group-hover:opacity-100"
                    />
                  </a>
                ))}
              </div>
              <p className="mt-3 font-sans text-[13.5px] font-medium tracking-[-0.01em] text-white/90">
                Still deciding? Ask your AI about us.
              </p>
            </div>
          </div>

          {/* Right columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            <div>
              <h3 className="mb-4 font-sans text-[14px] font-semibold tracking-[-0.01em] text-white">
                Explore
              </h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  { label: "Radar", href: "/radar" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "About", href: "/about" },
                  { label: "The Beyond Search", href: BEYOND_SEARCH_URL, external: true },
                ].map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-[14px] text-white/45 transition-colors duration-150 hover:text-white"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="font-sans text-[14px] text-white/45 transition-colors duration-150 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-sans text-[14px] font-semibold tracking-[-0.01em] text-white">
                Work with us
              </h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  { label: "Launch Sprints", href: "/services/launch-sprints" },
                  { label: "Clipping & UGC", href: "/services/clipping-ugc" },
                  { label: "Founder Media", href: "/services/founder-media" },
                  { label: "Book a call", href: BOOKING_URL, external: true },
                ].map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-[14px] text-white/45 transition-colors duration-150 hover:text-white"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="font-sans text-[14px] text-white/45 transition-colors duration-150 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-sans text-[14px] font-semibold tracking-[-0.01em] text-white">
                Legal
              </h3>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link href="/privacy" className="font-sans text-[14px] text-white/45 transition-colors duration-150 hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="font-sans text-[14px] text-white/45 transition-colors duration-150 hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Watermark + bottom bar */}
        <div className="relative mt-8 pt-0 sm:mt-10 lg:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden"
          >
            <p
              className="w-full whitespace-nowrap bg-gradient-to-b from-white/[0.16] via-white/[0.08] to-white/[0.03] bg-clip-text text-center font-sans text-[clamp(62px,15.2vw,216px)] font-bold leading-[0.86] tracking-[-0.05em] text-transparent"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, #000 55%, rgba(0, 0, 0, 0.4) 88%, rgba(0, 0, 0, 0.17) 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 0%, #000 55%, rgba(0, 0, 0, 0.4) 88%, rgba(0, 0, 0, 0.17) 100%)",
              }}
            >
              Clip Vault
            </p>
          </div>

          <div className="relative z-10 -mt-4 flex flex-col items-start justify-between gap-4 sm:-mt-6 sm:flex-row sm:items-center">
            <p className="font-sans text-[12.5px] text-white/55">
              © 2026 Clip Vault by{" "}
              <a
                href={BEYOND_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white/75"
              >
                The Beyond Search
              </a>
              .
            </p>

            <div className="flex items-center gap-4">
              <a href={SOCIAL.x} target="_blank" rel="noopener noreferrer" aria-label="X" className="text-white/80 transition-colors duration-150 hover:text-white">
                <FaXTwitter className="h-[17px] w-[17px]" />
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/80 transition-colors duration-150 hover:text-white">
                <FaInstagram className="h-[17px] w-[17px]" />
              </a>
              <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-white/80 transition-colors duration-150 hover:text-white">
                <FaYoutube className="h-[17px] w-[17px]" />
              </a>
              <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/80 transition-colors duration-150 hover:text-white">
                <FaLinkedin className="h-[17px] w-[17px]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
