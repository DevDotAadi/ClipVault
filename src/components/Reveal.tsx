import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
};

export function Reveal({ children, className }: RevealProps) {
  if (className) {
    return <div className={className}>{children}</div>;
  }
  return <>{children}</>;
}

export function RevealGroup({
  children,
  className = "",
}: {
  children: ReactNode[];
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
