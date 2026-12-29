import Link, { type LinkProps } from "next/link";
import type { ComponentProps } from "react";
import { buttonClasses, type ButtonVariant } from "@/components/ui/atoms/button";
import { cn } from "@/lib/cn";

export type ButtonLinkProps = LinkProps &
  Omit<ComponentProps<"a">, keyof LinkProps> & {
    variant?: ButtonVariant;
    fullWidth?: boolean;
  };

/** A link that looks like a button: for actions that go to another page. */
export function ButtonLink({
  variant,
  fullWidth,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonClasses({ variant, fullWidth }),
        "no-underline hover:no-underline",
        className,
      )}
      {...props}
    />
  );
}
