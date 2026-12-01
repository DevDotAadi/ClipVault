import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
  onClick?: () => void;
  showChevron?: boolean;
};

export function Button({
  href,
  children,
  variant = "light",
  size = "md",
  external = false,
  className = "",
  onClick,
  showChevron = true,
}: ButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2";

  const sizeStyles =
    size === "sm"
      ? "h-9 px-4 text-[13px]"
      : size === "lg"
        ? "h-11 px-6 text-[14px]"
        : "h-10 px-5 text-[14px]";

  const variantStyles =
    variant === "light"
      ? "bg-white text-[#111111] hover:brightness-95 focus-visible:ring-offset-black"
      : "bg-black text-white hover:bg-[#1a1a1a] focus-visible:ring-offset-[#FAFAFA]";

  const chevron = showChevron ? (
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
      className="transition-transform duration-150 group-hover:translate-x-[2px]"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  ) : null;

  if (href) {
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={onClick}
        className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      >
        {children}
        {chevron}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
    >
      {children}
      {chevron}
    </button>
  );
}
