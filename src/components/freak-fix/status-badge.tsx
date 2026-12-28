import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type StatusTone = "neutral" | "accent" | "success" | "danger";

const toneClasses: Record<StatusTone, string> = {
  neutral: "border-border bg-secondary/60 text-muted-foreground",
  accent: "border-primary/25 bg-primary/10 text-primary",
  success: "border-foreground/15 bg-secondary text-foreground",
  danger: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function StatusBadge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: StatusTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]",
        toneClasses[tone],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}
