import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Colour meaning, from the prototype: `info` in progress or published, `hold`
 * waiting on someone, `go` done, `stop` cancelled, `grey` neutral or closed.
 */
export type BadgeTone = "info" | "hold" | "go" | "stop" | "grey";

export interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  info: "border-info-line bg-info-fill text-link",
  hold: "border-hold-line bg-hold-fill text-hold",
  go: "border-go-line bg-go-fill text-go",
  stop: "border-stop-line bg-stop-fill text-stop",
  grey: "border-line bg-surface-3 text-muted",
};

/**
 * A short status label, e.g. "Requested" or "Full". The words carry the
 * meaning; the colour only reinforces it.
 */
export function Badge({ tone = "grey", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[5px] border px-[9px] py-[3px] text-xs font-semibold whitespace-nowrap",
        toneClasses[tone],
        className,
      )}
    >
      <span aria-hidden className="size-1.5 flex-none rounded-full bg-current" />
      {children}
    </span>
  );
}
