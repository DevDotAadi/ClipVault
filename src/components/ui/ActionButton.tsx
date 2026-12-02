import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ActionButtonVariant =
  | "primary-light"
  | "secondary-light"
  | "primary-dark"
  | "secondary-dark"
  | "secondary-dark-glass";

const BASE_CLASSES =
  "group/btn inline-flex h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[13px] font-medium tracking-[-0.01em] transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none";

const VARIANT_CLASSES: Record<ActionButtonVariant, string> = {
  "primary-light":
    "bg-[#0A0A0A] text-white hover:bg-[#262626] focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-white",
  "secondary-light":
    "bg-[#F3F3F5] text-[#0A0A0A] hover:bg-[#E7E7EB] focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-white",
  "primary-dark":
    "bg-white text-[#0A0A0A] hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-black",
  "secondary-dark":
    "border border-white/[0.12] bg-white/[0.08] text-white backdrop-blur-[3px] hover:bg-white/[0.16] focus-visible:ring-white focus-visible:ring-offset-black",
  "secondary-dark-glass":
    "bg-white/[0.14] text-white backdrop-blur-md transition-colors hover:bg-white/[0.22]",
};

const CHEVRON_CLASSES: Record<ActionButtonVariant, string> = {
  "primary-light": "text-white/75 group-hover/btn:text-white",
  "secondary-light": "text-[#737373] group-hover/btn:text-[#0A0A0A]",
  "primary-dark": "text-[#0A0A0A]/70 group-hover/btn:text-[#0A0A0A]",
  "secondary-dark": "text-white/75 group-hover/btn:text-white",
  "secondary-dark-glass": "text-white/75 group-hover/btn:text-white",
};

function ActionChevron({ className }: { className?: string }) {
  return (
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
      className={`h-3.5 w-3.5 shrink-0 transition-colors duration-150 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] motion-reduce:transition-none ${className ?? ""}`}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

type CommonProps = {
  variant?: ActionButtonVariant;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
};

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
    external?: boolean;
  };

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
    external?: never;
  };

export type ActionButtonProps = LinkProps | ButtonProps;

export function ActionButton({
  variant = "primary-light",
  children,
  icon,
  className = "",
  ...props
}: ActionButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;
  const trailingIcon = icon ?? (
    <ActionChevron className={CHEVRON_CLASSES[variant]} />
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorProps } = props;
    const isExternal = external ?? /^https?:\/\//.test(href);
    const isHash = href.startsWith("#");

    if (isExternal || isHash) {
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className={classes}
          {...anchorProps}
        >
          <span>{children}</span>
          {trailingIcon}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        <span>{children}</span>
        {trailingIcon}
      </Link>
    );
  }

  const buttonProps = props as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof CommonProps
  >;

  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      <span>{children}</span>
      {trailingIcon}
    </button>
  );
}
