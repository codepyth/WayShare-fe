import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  /** What is missing, e.g. "No bookings yet". */
  title: string;
  /** What happens next, or how to fill it. */
  description?: string;
  /** Usually one `ButtonLink` that fixes it, e.g. "Find a trip". */
  action?: ReactNode;
  /** `h2` on its own under the page `h1`; `h3` inside a titled panel. */
  headingLevel?: 2 | 3;
  className?: string;
}

/** What a list shows when it has nothing in it. Every list needs one. */
export function EmptyState({
  title,
  description,
  action,
  headingLevel = 2,
  className,
}: EmptyStateProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <div
      className={cn("flex flex-col items-center px-6 py-[42px] text-center", className)}
    >
      <Heading className="text-base font-semibold text-ink">{title}</Heading>
      {description && (
        <p className="mt-1.5 max-w-[52ch] text-sm text-muted">{description}</p>
      )}
      {action && <div className="mt-[18px]">{action}</div>}
    </div>
  );
}
