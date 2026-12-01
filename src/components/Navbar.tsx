"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BEYOND_SEARCH_URL, BOOKING_URL } from "@/config/site";

const NAV_LINKS = [
  { href: "#what-we-do", label: "What we do", external: false },
  { href: "#how-it-works", label: "How it works", external: false },
  { href: BEYOND_SEARCH_URL, label: "Beyond Search", external: true },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

function ArrowUpRight() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function ChevronRight() {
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [navTheme, setNavTheme] = useState<"dark" | "light">("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-theme]")
    );
    if (sections.length === 0) return;

    const updateThemeFromSections = () => {
      const probeY = 48;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const t = sec.getAttribute("data-theme");
          if (t === "light" || t === "dark") {
            setNavTheme(t);
          }
          return;
        }
      }
    };

    const observer = new IntersectionObserver(
      () => {
        updateThemeFromSections();
      },
      {
        rootMargin: "-40px 0px -85% 0px",
        threshold: [0, 0.1, 0.5, 1],
      }
    );

    sections.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", updateThemeFromSections, { passive: true });
    updateThemeFromSections();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateThemeFromSections);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const onPointerDown = (e: MouseEvent) => {
      if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileOpen]);

  const isLightUnderneath = scrolled && navTheme === "light";

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div
        className={`mx-auto w-full transition-[max-width,margin,padding] duration-250 ease-out ${
          scrolled
            ? "mt-5 max-w-[1040px] px-4 sm:px-6"
            : "mt-0 max-w-[1240px] px-6 sm:px-10 lg:px-14"
        }`}
      >
        <div
          className={`pointer-events-auto flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:items-center transition-[background-color,border-color,color,padding,border-radius] duration-250 ease-out ${
            scrolled
              ? `rounded-full border px-5 py-2 backdrop-blur-md ${
                  isLightUnderneath
                    ? "border-black/10 bg-white/80 text-[#111111]"
                    : "border-white/15 bg-black/70 text-white"
                }`
              : "border border-transparent bg-transparent py-5 text-white"
          }`}
        >
          {/* Left: Wordmark */}
          <div className="flex flex-col justify-self-start">
            <Link
              href="/"
              className={`w-fit rounded-sm text-[15px] font-medium tracking-[-0.02em] leading-tight ${FOCUS_RING}`}
            >
              Clip Vault
            </Link>
            <a
              href={BEYOND_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-fit overflow-hidden rounded-sm text-[11px] font-normal tracking-[-0.005em] leading-tight text-white/65 transition-[color,opacity,max-height,margin] duration-150 ease-out hover:text-white ${FOCUS_RING} ${
                scrolled
                  ? "mt-0 max-h-0 opacity-0 pointer-events-none"
                  : "mt-0.5 max-h-5 opacity-100"
              }`}
            >
              by Beyond Search
            </a>
          </div>

          {/* Center: Desktop links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center justify-self-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`inline-flex items-center gap-1 rounded-sm text-[14px] font-medium tracking-[-0.01em] transition-colors duration-150 ease-out ${FOCUS_RING} ${
                  isLightUnderneath
                    ? "text-[#111111]/85 hover:text-[#111111]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                <span>{link.label}</span>
                {link.external && <ArrowUpRight />}
              </a>
            ))}
          </nav>

          {/* Right: Desktop CTA + Mobile menu toggle */}
          <div className="flex items-center justify-self-end gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-[color,background-color,opacity] duration-150 ease-out ${FOCUS_RING} ${
                isLightUnderneath
                  ? "bg-black text-white hover:bg-black/85"
                  : "bg-white text-[#0A0A0A] hover:bg-white/90"
              }`}
            >
              Book a call
              <ChevronRight />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-[color,background-color,border-color] duration-150 ease-out ${FOCUS_RING} ${
                isLightUnderneath
                  ? "border-black/15 text-[#111111] hover:bg-black/5"
                  : "border-white/25 text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <line x1="4" y1="16" x2="20" y2="16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile full-width sheet */}
      {mobileOpen && (
        <div
          id="mobile-nav-sheet"
          ref={sheetRef}
          className="pointer-events-auto md:hidden mx-4 mt-2 rounded-[20px] border border-white/15 bg-black/95 p-6 text-white backdrop-blur-xl"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between py-2 text-[18px] font-medium text-white/85 hover:text-white border-b border-white/10 transition-colors duration-150 ease-out rounded-sm ${FOCUS_RING}`}
              >
                <span>{link.label}</span>
                {link.external && <ArrowUpRight />}
              </a>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className={`mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#0A0A0A] hover:bg-white/90 transition-[color,background-color] duration-150 ease-out ${FOCUS_RING}`}
            >
              Book a call
              <ChevronRight />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
