import type { CSSProperties, ReactNode } from "react";

export const CONTAINER_CLASS =
  "mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-14";

export function VerticalGuides({ theme }: { theme: "light" | "dark" }) {
  const railClass = theme === "light" ? "rail-v--light" : "rail-v--dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden sm:block"
    >
      <div className="mx-auto h-full w-full max-w-[1240px] px-2 sm:px-4">
        <div className="relative h-full w-full">
          <div className={`rail-v ${railClass} absolute top-0 bottom-0 left-0`} />
          <div className={`rail-v ${railClass} absolute top-0 bottom-0 right-0`} />
        </div>
      </div>
    </div>
  );
}

type SegmentedLineProps = {
  orientation?: "horizontal" | "vertical";
  theme?: "light" | "dark";
  className?: string;
  style?: CSSProperties;
};

export function SegmentedLine({
  orientation = "horizontal",
  theme = "light",
  className = "",
  style,
}: SegmentedLineProps) {
  const base =
    orientation === "horizontal" ? "segmented-line-x" : "segmented-line-y";
  const tone =
    theme === "light" ? "segmented-line-light" : "segmented-line-dark";

  return (
    <div
      aria-hidden="true"
      className={`${base} ${tone} ${className}`}
      style={style}
    />
  );
}

export function HorizontalDivider({
  theme,
  contained = true,
  className = "",
}: {
  theme: "light" | "dark";
  contained?: boolean;
  className?: string;
}) {
  const railClass = theme === "light" ? "rail-h--light" : "rail-h--dark";

  if (!contained) {
    return <div aria-hidden="true" className={`rail-h ${railClass} ${className}`} />;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inset-x-0 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1240px] px-2 sm:px-4">
        <div className={`rail-h ${railClass}`} />
      </div>
    </div>
  );
}

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  theme?: "light" | "dark";
  labelledBy?: string;
  withScrollMargin?: boolean;
  withTopDivider?: boolean;
};

export function Section({
  children,
  className = "",
  id,
  theme = "light",
  labelledBy,
  withScrollMargin = false,
  withTopDivider = false,
}: SectionProps) {
  const bg =
    theme === "light" ? "bg-[var(--color-paper)]" : "bg-[var(--color-black)]";
  const text = theme === "light" ? "text-neutral-950" : "text-white";

  return (
    <section
      id={id}
      data-theme={theme}
      aria-labelledby={labelledBy}
      className={`relative w-full py-20 sm:py-24 lg:py-28 ${bg} ${text} ${
        withScrollMargin ? "scroll-mt-[96px]" : ""
      } ${className}`}
    >
      {withTopDivider && (
        <HorizontalDivider theme={theme} className="absolute top-0" />
      )}
      <VerticalGuides theme={theme} />
      <div className={`relative z-10 ${CONTAINER_CLASS}`}>{children}</div>
    </section>
  );
}
