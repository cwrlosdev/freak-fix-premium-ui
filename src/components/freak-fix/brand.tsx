import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("shrink-0 text-primary", className)}
      viewBox="0 0 40 40"
      fill="none"
    >
      <rect width="40" height="40" rx="11" fill="currentColor" />
      <path
        d="M13 11.5h15.5v5H18.4v4.1h8.2v4.8h-8.2v6.1H13V11.5Z"
        fill="var(--primary-foreground)"
      />
      <path d="M28.5 27.5 31 30l-2.5 2.5L26 30l2.5-2.5Z" fill="var(--primary-foreground)" />
    </svg>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <BrandMark className="size-10" />
      {!compact && (
        <div className="min-w-0">
          <div className="font-display text-lg font-bold tracking-[0.08em] text-foreground">
            FREAK <span className="text-primary">FIX</span>
          </div>
          <div className="mt-0.5 font-mono text-[9px] font-medium tracking-[0.22em] text-muted-foreground">
            WINDOWS EDITION
          </div>
        </div>
      )}
    </div>
  );
}
