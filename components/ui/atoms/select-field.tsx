import type { ComponentProps } from "react";
import { ChevronDownIcon } from "@/components/assets/svgs/components";
import { FIELD_CONTROL_CLASS } from "@/components/ui/atoms/text-field";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectFieldProps extends Omit<ComponentProps<"select">, "children"> {
  options: readonly SelectOption[];
  /** First, unselectable option shown while nothing is chosen (value `""`). */
  placeholder?: string;
}

/**
 * Native drop-down, so keyboard, mobile pickers and screen readers work as
 * people expect. Use inside `FormField`; `register()` props pass straight through.
 */
export function SelectField({
  className,
  options,
  placeholder,
  ...props
}: SelectFieldProps) {
  return (
    <div className="relative">
      <select
        className={cn(
          FIELD_CONTROL_CLASS,
          "cursor-pointer appearance-none pr-9",
          className,
        )}
        {...props}
      >
        {placeholder !== undefined && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        size={16}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted"
      />
    </div>
  );
}
