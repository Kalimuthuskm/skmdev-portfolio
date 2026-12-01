import type { ReactNode } from "react";

type ChipVariant = "blue" | "green" | "violet" | "default";

interface ChipProps {
  variant?: ChipVariant;
  children: ReactNode;
}

export function Chip({ variant = "default", children }: ChipProps) {
  return (
    <span className={variant === "default" ? "chip" : `chip ${variant}`}>
      {children}
    </span>
  );
}
