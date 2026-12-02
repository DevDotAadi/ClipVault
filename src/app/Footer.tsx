import Link from "next/link";
import {
  BEYOND_SEARCH_URL,
  CONTACT_EMAIL,
  SOCIAL,
} from "@/config/site";
import {
  CONTAINER_CLASS,
  HorizontalDivider,
  VerticalGuides,
} from "@/components/Section";

export default function Footer() {
  return (
    <footer
      data-theme="dark"
      className="relative w-full overflow-hidden bg-[var(--color-black)] text-white"
    >
      <HorizontalDivider theme="dark" className="absolute top-0" />
      <VerticalGuides theme="dark" />

      <div className={`relative z-10 ${CONTAINER_CLASS} pt-16 pb-10`}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Left brand block */}
          <div className="md:col-span-5">
            <div className="flex flex-col">
              <span className="text-[16px] font-medium tracking-[-0.02em] text-white">
                Clip Vault
              </span>
              <a
                href={BEYOND_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 w-fit text-[12px] text-white/50 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
              >
                by Beyond Search
              </a>
            </div>
            <p className="mt-5 max-w-[26ch] text-[14px] leading-[1.6] text-[var(--color-muted-dark)]">
              Short-form distribution for startups and builders.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 inline-block text-[14px] text-white/70 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          {/* Right 3 link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7 md:justify-items-end">
            <div>
              <h3 className="text-[13px] font-medium text-white">Explore</h3>
              <ul className="mt-4 flex flex-col gap-3 text-[14px] text-white/60">
                <li>
                  <Link
                    href="/services/launch-sprints"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Launch Week Sprints
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ugc"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    UGC &amp; Always-On
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/distribution"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Distribution &amp; Clip Network
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/founder-content"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Founder Content Engine
                  </Link>
                </li>
                <li>
                  <Link
                    href="/radar"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Radar
                  </Link>
                </li>
                <li>
                  <Link
                    href="/case-studies"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <a
                    href={BEYOND_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Beyond Search
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-white">Connect</h3>
              <ul className="mt-4 flex flex-col gap-3 text-[14px] text-white/60">
                <li>
                  <a
                    href={SOCIAL.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    TikTok
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    X
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-white">Legal</h3>
              <ul className="mt-4 flex flex-col gap-3 text-[14px] text-white/60">
                <li>
                  <Link
                    href="/privacy"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom area with giant SVG wordmark cropped at bottom */}
        <div className="relative mt-20 pt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none -mx-2 -mb-14 overflow-hidden"
          >
            <svg
              viewBox="0 0 1120 210"
              className="w-full h-auto block translate-y-[18%]"
              role="presentation"
            >
              <text
                x="50%"
                y="175"
                textAnchor="middle"
                fill="rgba(255, 255, 255, 0.02)"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                style={{
                  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
                  fontWeight: 500,
                  fontSize: "212px",
                  letterSpacing: "-0.045em",
                }}
              >
                Clip Vault
              </text>
            </svg>
          </div>

          <p className="relative z-10 text-[13px] text-white/50">
            © 2026 Clip Vault. A product of{" "}
            <a
              href={BEYOND_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-sm"
            >
              Beyond Search
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
