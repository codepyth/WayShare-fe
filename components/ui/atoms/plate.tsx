import { cn } from "@/lib/cn";

export interface PlateProps {
  /** The registration as it should read, e.g. "LM19 XKR". */
  children: string;
  className?: string;
}

/**
 * A vehicle registration in the number-plate style (mono, yellow tint).
 *
 * Shows the text it is given. The backend stores plates without the space
 * (`LM19XKR`); who adds it for display is still to be decided with the backend,
 * before the vehicle screens (step E).
 */
export function Plate({ children, className }: PlateProps) {
  return (
    <span
      className={cn(
        "inline-block rounded border border-hold-line bg-hold-fill px-2 py-0.5 font-mono text-sm font-medium tracking-[0.06em] whitespace-nowrap text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
