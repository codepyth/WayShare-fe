import type { ComponentProps } from "react";
import { FIELD_CONTROL_CLASS } from "@/components/ui/atoms/text-field";
import { cn } from "@/lib/cn";

/** Includes `ref`, which React 19 passes as a regular prop. */
export type TextAreaProps = ComponentProps<"textarea">;

/** Multi-line form input, e.g. a message to the driver. Grows vertically only. */
export function TextArea({ className, rows = 3, ...props }: TextAreaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(
        FIELD_CONTROL_CLASS,
        "min-h-[74px] resize-y leading-normal",
        className,
      )}
      {...props}
    />
  );
}
