import { TextField, type TextFieldProps } from "@/components/ui/atoms/text-field";
import { cn } from "@/lib/cn";

export type MoneyInputProps = Omit<TextFieldProps, "type" | "inputMode">;

/**
 * An amount in pounds, with a "£" prefix and the decimal keypad on phones.
 *
 * The form value stays the text as typed ("14.50"), so `register()` works as for
 * any input; convert it with `poundsToPence` from `lib/money.ts` in the form
 * schema. The label should say what the amount is ("Cost share per seat"). Limits
 * such as the cost-share cap are the server's to enforce; show them, don't decide.
 */
export function MoneyInput({ className, ...props }: MoneyInputProps) {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono text-[15px] text-muted"
      >
        £
      </span>
      <TextField
        type="text"
        inputMode="decimal"
        autoComplete="off"
        className={cn("pl-[29px] font-mono tabular-nums", className)}
        {...props}
      />
    </div>
  );
}
