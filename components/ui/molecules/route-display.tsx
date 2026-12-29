import { cn } from "@/lib/cn";

export interface RouteStop {
  /** "London" */
  city: string;
  /** The pickup or drop-off point, e.g. "Victoria Coach Station". */
  point?: string;
  /** Already formatted, e.g. "Departs 08:30 · Sat 12 Sep". */
  detail?: string;
}

export interface RouteDisplayProps {
  from: RouteStop;
  to: RouteStop;
  /** Smaller type and spacing, for side panels and cards. */
  compact?: boolean;
  className?: string;
}

/**
 * A journey as two stops joined by a dashed line, from the prototype's route
 * motif. Screen readers hear "From: London … To: Manchester …".
 */
export function RouteDisplay({
  from,
  to,
  compact = false,
  className,
}: RouteDisplayProps) {
  return (
    <ol
      className={cn("flex flex-col", compact ? "gap-[15px]" : "gap-[22px]", className)}
    >
      <RouteLeg stop={from} end="from" compact={compact} />
      <RouteLeg stop={to} end="to" compact={compact} />
    </ol>
  );
}

function RouteLeg({
  stop,
  end,
  compact,
}: {
  stop: RouteStop;
  end: "from" | "to";
  compact: boolean;
}) {
  return (
    <li className="relative flex min-w-0 gap-3.5">
      {end === "from" && (
        <span
          aria-hidden
          className={cn(
            "absolute top-[21px] left-1 w-0.5",
            compact ? "-bottom-[23px]" : "-bottom-[30px]",
          )}
          style={{
            backgroundImage:
              "repeating-linear-gradient(var(--faint) 0 3px, transparent 3px 7px)",
          }}
        />
      )}
      <span aria-hidden className="flex w-2.5 flex-none justify-center pt-[7px]">
        <span
          className={cn(
            "size-2.5 flex-none rounded-full",
            end === "from"
              ? "bg-bar-active shadow-[0_0_0_3px_var(--hold-fill)]"
              : "border-[2.5px] border-link bg-surface",
          )}
        />
      </span>
      <div className="min-w-0">
        <div
          className={cn(
            "leading-tight font-semibold tracking-[-0.015em] text-ink",
            compact ? "text-[15px]" : "text-[17px]",
          )}
        >
          <span className="sr-only">{end === "from" ? "From: " : "To: "}</span>
          {stop.city}
        </div>
        {stop.point && (
          <div className="mt-px text-[13.5px] text-muted">{stop.point}</div>
        )}
        {stop.detail && (
          <div className="mt-[3px] font-mono text-[13px] text-ink-2">{stop.detail}</div>
        )}
      </div>
    </li>
  );
}
