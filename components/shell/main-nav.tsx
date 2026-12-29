"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export interface MainNavItem {
  href: string;
  label: string;
}

/**
 * The signed-in sections, in the prototype's order. Add each one only when its
 * page exists, so the bar never links to a missing page:
 *
 *   { href: "/trips", label: "Find a trip" }      step G
 *   { href: "/bookings", label: "My bookings" }   step G
 *   { href: "/drive", label: "Drive" }            steps E–F
 *   { href: "/all-trips", label: "All trips" }    step G
 *
 * Parcels are phase 4: no link before then.
 */
export const MAIN_NAV_ITEMS: readonly MainNavItem[] = [{ href: "/", label: "Home" }];

/** Home matches only itself; a section also matches its sub-pages. */
const isCurrentSection = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);

/** Top-bar links to the main sections. */
export function MainNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className={cn("flex", className)}>
      <ul className="flex gap-[22px] max-md:gap-4 max-md:overflow-x-auto">
        {MAIN_NAV_ITEMS.map((item) => {
          const isCurrent = isCurrentSection(pathname, item.href);
          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex items-center border-b-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-bar-fg max-md:pb-1.5",
                  isCurrent
                    ? "border-bar-active text-bar-fg"
                    : "border-transparent text-bar-muted hover:text-bar-fg",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
