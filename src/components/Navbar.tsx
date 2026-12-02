"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { BEYOND_SEARCH_URL, BOOKING_URL } from "@/config/site";
import "./navbar.css";

const SERVICE_LINKS = [
  { href: "/services/launch-sprints", label: "Launch Sprints" },
  { href: "/services/clipping-ugc", label: "Clipping & UGC" },
  { href: "/services/founder-media", label: "Founder Media" },
] as const;

const NAV_LINKS = [
  { href: "/radar", label: "Radar" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
] as const;

const LV_EASE: [number, number, number, number] = [0.215, 0.61, 0.355, 1];
const MOBILE_LINK_CLASS =
  "flex h-[45px] shrink-0 items-center rounded-xl text-[18px] leading-6 font-medium text-black outline-none transition-colors duration-150 ease-[ease] hover:bg-black/5 focus-visible:bg-black/5 motion-reduce:transition-none";

const floatingVariants = {
  hidden: {
    opacity: 0,
    y: -12,
    scale: 0.95,
    filter: "blur(4px)",
    transition: { duration: 0.18, ease: LV_EASE },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.24, ease: LV_EASE },
  },
};

function useIsClient() {
  return useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );
}

function DropdownChevron({ open }: { open: boolean }) {
  return (
    <span
      data-slot="dropdown-menu-chevron"
      data-open={open || undefined}
      aria-hidden="true"
      className={`flex size-3 shrink-0 items-center justify-center text-[current] transition-transform duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none translate-y-px ${open ? "rotate-180" : ""
        }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="6.945"
        height="3.994"
        viewBox="0 0 6.945 3.994"
        fill="none"
        overflow="visible"
        preserveAspectRatio="none"
        className="block h-[4px] w-[7px]"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M3.472 3.994a.52.52 0 0 1-.368-.153L.153.889A.521.521 0 1 1 .889.153l2.584 2.583L6.056.153a.521.521 0 1 1 .737.736L3.84 3.841a.52.52 0 0 1-.368.153z"
        />
      </svg>
    </span>
  );
}

function ButtonChevronRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="8"
      height="8"
      fill="none"
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="currentColor"
        transform="rotate(-90 6 6)"
        d="M.996 4.248a.75.75 0 0 1 1.281-.53l3.72 3.72 3.72-3.72a.75.75 0 1 1 1.061 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0l-4.25-4.25a.75.75 0 0 1-.22-.53z"
      />
    </svg>
  );
}

function HamburgerLines({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" className="relative block size-6">
      <span
        className="absolute top-1/2 left-1/2 h-[1.5px] w-[15px] -translate-x-1/2 bg-current transition-transform duration-150 ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none"
        style={{
          transform: `translate(-50%, -50%) translateY(${isOpen ? 0 : -3}px) rotate(${isOpen ? 45 : 0}deg)`,
        }}
      />
      <span
        className="absolute top-1/2 left-1/2 h-[1.5px] w-[15px] -translate-x-1/2 bg-current transition-transform duration-150 ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none"
        style={{
          transform: `translate(-50%, -50%) translateY(${isOpen ? 0 : 3}px) rotate(${isOpen ? -45 : 0}deg)`,
        }}
      />
    </span>
  );
}

function TopLogo({
  lightText,
  onHomeClick,
}: {
  lightText: boolean;
  onHomeClick?: () => void;
}) {
  return (
    <div className="flex w-fit shrink-0 flex-col items-start gap-1.5">
      <Link
        href="/"
        onClick={onHomeClick}
        className={`text-sm sm:text-[16px] leading-[1.05] font-bold tracking-[0.01em] transition-opacity duration-150 ease-[ease] hover:opacity-65 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none whitespace-nowrap ${lightText
          ? "text-white focus-visible:outline-white"
          : "text-black focus-visible:outline-black"
          }`}
      >
        Clip Vault
      </Link>
      <a
        href={BEYOND_SEARCH_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`text-xs leading-none font-medium transition-colors duration-150 ease-[ease] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none whitespace-nowrap ${lightText
          ? "text-white/60 hover:text-white focus-visible:text-white focus-visible:outline-white"
          : "text-black/60 hover:text-black focus-visible:text-black focus-visible:outline-black"
          }`}
      >
        by The Beyond Search
      </a>
    </div>
  );
}

function ServicesDropdown({
  tone = "light",
  pathname,
  hoverClass = "hover:opacity-65",
}: {
  tone?: "dark" | "light";
  pathname: string;
  hoverClass?: string;
}) {
  const isDark = tone === "dark";
  const prefersReducedMotion = useReducedMotion();
  const isClient = useIsClient();
  const [open, setOpen] = useState(false);
  const [openedByHover, setOpenedByHover] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  const updateCoords = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pill = el.closest(".cv-floating-pill, .cv-top-inner") as HTMLElement | null;
    const barBottom = pill ? pill.getBoundingClientRect().bottom : rect.bottom;
    const maxLeft = Math.max(24, window.innerWidth - 232);
    setCoords({
      top: isDark ? rect.bottom : barBottom,
      left: Math.min(rect.left, maxLeft),
    });
  }, [isDark]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (viaHover: boolean) => {
      clearCloseTimer();
      updateCoords();
      setOpenedByHover(viaHover);
      setOpen(true);
    },
    [clearCloseTimer, updateCoords]
  );

  const scheduleHoverClose = useCallback(() => {
    clearCloseTimer();
    if (openedByHover) {
      closeTimeoutRef.current = setTimeout(() => {
        setOpen(false);
        setOpenedByHover(false);
      }, 150);
    }
  }, [clearCloseTimer, openedByHover]);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  useEffect(() => {
    if (!open) return;

    const onReposition = () => updateCoords();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        clearCloseTimer();
        setOpen(false);
        setOpenedByHover(false);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      clearCloseTimer();
      setOpen(false);
      setOpenedByHover(false);
    };

    window.addEventListener("scroll", onReposition, { passive: true });
    window.addEventListener("resize", onReposition, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", onReposition);
      window.removeEventListener("resize", onReposition);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open, clearCloseTimer, updateCoords]);

  const handleTriggerKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
      if (!open) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
        }
        openMenu(false);
      } else if (openedByHover) {
        setOpenedByHover(false);
      }

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        window.requestAnimationFrame(() => {
          const items = menuRef.current?.querySelectorAll<HTMLElement>(
            '[role="menuitem"]'
          );
          if (!items?.length) return;
          const target =
            e.key === "ArrowUp" ? items[items.length - 1] : items[0];
          target?.focus();
        });
      }
    }
  };

  const handleMenuKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []
    );
    if (!items.length) return;
    e.preventDefault();
    const activeIdx = items.indexOf(document.activeElement as HTMLElement);
    const nextIdx =
      e.key === "ArrowDown"
        ? (activeIdx + 1) % items.length
        : (activeIdx - 1 + items.length) % items.length;
    items[nextIdx]?.focus();
  };

  const menuPortal = (
    <AnimatePresence>
      {open && (
        <motion.div
          id={menuId}
          ref={menuRef}
          role="menu"
          aria-label="Services"
          onKeyDown={handleMenuKeyDown}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleHoverClose}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -4, scale: 0.97, filter: "blur(3px)" }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.12 } }
              : {
                  opacity: 0,
                  y: -4,
                  scale: 0.97,
                  filter: "blur(3px)",
                  transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
                }
          }
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            top: coords.top,
            left: coords.left,
            zIndex: isDark ? 50 : 999,
            transformOrigin: "top",
          }}
          className="pt-2 before:absolute before:inset-x-0 before:top-0 before:h-2 before:content-['']"
        >
          <div
            className={
              isDark
                ? "min-w-[208px] rounded-2xl bg-[#0d1017]/78 p-1.5 shadow-[0_18px_44px_rgba(0,0,0,0.5)] backdrop-blur-2xl backdrop-saturate-150"
                : "min-w-[208px] rounded-2xl border border-black/[0.09] bg-white/88 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_44px_rgba(0,0,0,0.14)] backdrop-blur-2xl backdrop-saturate-150"
            }
          >
            <div className="flex flex-col gap-0.5">
              {SERVICE_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      clearCloseTimer();
                      setOpen(false);
                      setOpenedByHover(false);
                    }}
                    className={`group flex items-center justify-between rounded-xl px-3.5 py-2 font-sans text-[14px] font-medium tracking-[-0.01em] transition-colors duration-150 ${
                      isDark
                        ? isActive
                          ? "bg-white/[0.08] text-white"
                          : "text-white/85 hover:bg-white/[0.08] hover:text-white"
                        : isActive
                          ? "bg-black/[0.05] text-black"
                          : "text-black/85 hover:bg-black/[0.05] hover:text-black"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 ${
                        isDark ? "text-white/40" : "text-black/40"
                      }`}
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onMouseEnter={() => openMenu(true)}
        onMouseLeave={scheduleHoverClose}
        onClick={() => {
          if (open && !openedByHover) {
            clearCloseTimer();
            setOpen(false);
          } else {
            openMenu(false);
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-sm bg-transparent font-sans text-[14px] font-medium outline-none transition-colors ${isDark ? "" : hoverClass} focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none ${
          isDark
            ? "text-white/85 hover:text-white focus-visible:outline-white"
            : open
              ? "text-black focus-visible:outline-black"
              : "text-[#171717] focus-visible:outline-black"
        }`}
      >
        <span>Services</span>
        <DropdownChevron open={open} />
      </button>
      {isClient ? createPortal(menuPortal, document.body) : null}
    </>
  );
}

function MobileNavigation({
  darkTone,
  pathname,
}: {
  darkTone: boolean;
  pathname: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useIsClient();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogId = useId();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    const prevFocused = document.activeElement as HTMLElement | null;
    const triggerEl = triggerRef.current;
    document.body.style.overflow = "hidden";

    const mq = window.matchMedia("(min-width: 1024px)");
    const onMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onMqChange);

    const rafId = window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (document.activeElement === dialogRef.current) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      mq.removeEventListener("change", onMqChange);
      document.removeEventListener("keydown", onKeyDown);
      (prevFocused ?? triggerEl)?.focus();
    };
  }, [open]);

  const portalContent = (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          ref={dialogRef}
          id={dialogId}
          role="dialog"
          aria-modal="true"
          aria-label="Primary navigation"
          tabIndex={-1}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: LV_EASE }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="fixed inset-0 z-[100] flex min-h-svh flex-col gap-2 overflow-y-auto bg-[linear-gradient(180deg,#fff_0%,rgba(255,255,255,0.6)_100%)] px-6 text-black outline-none backdrop-blur-[6px] lg:hidden"
        >
          <div className="flex h-[92px] shrink-0 items-center justify-between py-6">
            <TopLogo lightText={false} onHomeClick={() => setOpen(false)} />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              className="-mr-2.5 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-black outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <HamburgerLines isOpen />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <div
              role="group"
              aria-labelledby={`${dialogId}-services`}
              className="mb-2 border-b border-black/10 pb-4"
            >
              <p
                id={`${dialogId}-services`}
                className="mb-2 text-[13px] font-medium text-[#666666]"
              >
                Services
              </p>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={MOBILE_LINK_CLASS}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={MOBILE_LINK_CLASS}
              >
                {link.label}
              </Link>
            ))}

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={MOBILE_LINK_CLASS}
            >
              Book a call
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={() => setOpen(true)}
        className={`-mr-2.5 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-offset-2 lg:hidden ${darkTone
          ? "text-white focus-visible:ring-white focus-visible:ring-offset-black"
          : "text-black focus-visible:ring-black focus-visible:ring-offset-[#FAFAFA]"
          }`}
      >
        <HamburgerLines isOpen={false} />
      </button>
      {isClient ? createPortal(portalContent, document.body) : null}
    </>
  );
}

function FloatingPillNav({ pathname }: { pathname: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hiddenByFooter, setHiddenByFooter] = useState(false);
  const { scrollY } = useScroll();

  const updateScrollTrigger = useCallback((y: number) => {
    const next = y >= 0.6 * window.innerHeight;
    setVisible((prev) => (prev === next ? prev : next));
  }, []);

  useMotionValueEvent(scrollY, "change", updateScrollTrigger);

  useEffect(() => {
    const sync = () => updateScrollTrigger(window.scrollY);
    const rafId = window.requestAnimationFrame(sync);
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", sync);
    };
  }, [pathname, updateScrollTrigger]);

  useEffect(() => {
    const footerCta = document.getElementById("footer-cta");
    if (!footerCta) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setHiddenByFooter(
          entry.intersectionRatio >= 0.8 || entry.boundingClientRect.top < 0
        );
      },
      { threshold: 0.8 }
    );
    observer.observe(footerCta);
    return () => observer.disconnect();
  }, [pathname]);

  const showPill = visible && !hiddenByFooter;

  return (
    <div className="cv-floating-wrap">
      <AnimatePresence initial={false}>
        {showPill ? (
          <motion.nav
            key="floating-navigation"
            aria-label="Floating primary navigation"
            variants={floatingVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            exit={prefersReducedMotion ? undefined : "hidden"}
            style={{
              willChange: prefersReducedMotion
                ? "auto"
                : "transform, opacity, filter",
            }}
            className="cv-floating-pill"
          >
            <Link
              href="/"
              className="shrink-0 rounded-sm text-center text-[15px] leading-[0.89] font-medium tracking-[0.005em] transition-opacity duration-150 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
            >
              Clip Vault
            </Link>

            <div className="cv-floating-links">
              <ServicesDropdown
                key={`floating-${pathname}`}
                tone="light"
                pathname={pathname}
                hoverClass="hover:opacity-60"
              />
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="rounded-sm transition-opacity duration-150 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-floating-cta outline-none focus-visible:ring-[3px] focus-visible:ring-black/15 motion-reduce:transition-none"
            >
              <span>Book a call</span>
              <ButtonChevronRight />
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const isDarkHeroRoute =
    pathname === "/" ||
    pathname === "/about" ||
    SERVICE_LINKS.some(({ href }) => href === pathname);

  return (
    <>
      <header
        className={
          isDarkHeroRoute
            ? "absolute inset-x-0 top-0 z-50 text-white"
            : "relative z-50 bg-[#FAFAFA] text-black"
        }
      >
        <div className="cv-top-shell">
          <div className="cv-top-inner">
            {!isDarkHeroRoute && (
              <>
                <div
                  aria-hidden="true"
                  className="rail-v rail-v--light pointer-events-none absolute inset-y-0 left-0 hidden sm:block"
                />
                <div
                  aria-hidden="true"
                  className="rail-v rail-v--light pointer-events-none absolute inset-y-0 right-0 hidden sm:block"
                />
              </>
            )}

            <nav aria-label="Primary navigation" className="cv-top-nav relative">
              <TopLogo lightText={isDarkHeroRoute} />

              <div className="cv-top-links">
                <ServicesDropdown
                  key={`top-${pathname}`}
                  tone={isDarkHeroRoute ? "dark" : "light"}
                  pathname={pathname}
                  hoverClass="hover:opacity-65"
                />
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={`rounded-sm font-sans text-[14px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none ${
                      isDarkHeroRoute
                        ? "text-white/85 hover:text-white focus-visible:outline-white"
                        : "text-black hover:opacity-65 focus-visible:outline-black"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="cv-top-actions">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cv-top-cta cursor-pointer transition-all outline-none focus-visible:ring-[3px] ${isDarkHeroRoute
                    ? "bg-[#F2F2F2] text-black hover:bg-white focus-visible:ring-white/30"
                    : "bg-[#171717] text-white hover:bg-black focus-visible:ring-black/15"
                    }`}
                >
                  <span>Book a call</span>
                  <ButtonChevronRight />
                </a>

                <MobileNavigation
                  key={pathname}
                  darkTone={isDarkHeroRoute}
                  pathname={pathname}
                />
              </div>
            </nav>
          </div>
        </div>
      </header>

      <FloatingPillNav key={`pill-${pathname}`} pathname={pathname} />
    </>
  );
}
