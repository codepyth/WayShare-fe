"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export interface SubNavItem {
  href: string;
  label: string;
}

export interface SubNavProps {
  /** Names the navigation for screen readers, e.g. "Drive". */
  label: string;
  items: readonly SubNavItem[];
  className?: string;
}

/**
 * Tabs between the pages of one section (e.g. Drive: My trips, Post a trip,
 * My vehicle). Each tab is a link; the current page is marked.
 */
export function SubNav({ label, items, className }: SubNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={cn("border-b border-line", className)}>
      <ul className="-mb-px flex flex-wrap gap-1">
        {items.map((item) => {
          const isCurrent = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "block border-b-2 px-3.5 py-[9px] text-sm font-medium transition-colors",
                  isCurrent
                    ? "border-link text-link"
                    : "border-transparent text-muted hover:text-ink",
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
