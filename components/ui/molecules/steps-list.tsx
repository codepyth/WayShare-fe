import { CheckIcon } from "@/components/assets/svgs/components";
import { cn } from "@/lib/cn";

export interface StepsListProps {
  /** In order, e.g. "Request a seat", "Driver accepts …". */
  steps: readonly string[];
  /** Index of the step happening now; earlier steps are done. `steps.length` = all done. */
  current: number;
  className?: string;
}

type StepState = "done" | "now" | "todo";

const markerClasses: Record<StepState, string> = {
  done: "bg-go text-go-fg",
  now: "bg-btn text-btn-fg",
  todo: "bg-surface-3 text-muted",
};

const textClasses: Record<StepState, string> = {
  done: "text-muted",
  now: "font-semibold text-ink",
  todo: "text-ink-2",
};

/** Where a booking or trip has got to: done, now, and still to come. */
export function StepsList({ steps, current, className }: StepsListProps) {
  return (
    <ol className={cn("flex flex-col", className)}>
      {steps.map((step, index) => {
        const state: StepState =
          index < current ? "done" : index === current ? "now" : "todo";
        return (
          <li
            key={step}
            aria-current={state === "now" ? "step" : undefined}
            className={cn(
              "flex gap-[13px] border-b border-line-2 py-2.5 text-sm last:border-b-0 last:pb-0",
              textClasses[state],
            )}
          >
            <span
              aria-hidden
              className={cn(
                "mt-0.5 flex size-[22px] flex-none items-center justify-center rounded-full font-mono text-[11.5px]",
                markerClasses[state],
              )}
            >
              {state === "done" ? <CheckIcon size={13} /> : index + 1}
            </span>
            <span>
              {state === "done" && <span className="sr-only">Done: </span>}
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
