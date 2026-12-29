import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/atoms/skeleton";
import { cn } from "@/lib/cn";

export interface DataTableColumn<Row> {
  key: string;
  header: string;
  cell: (row: Row) => ReactNode;
  /** Right-align, e.g. money. */
  align?: "left" | "right";
  /** Mono, tabular figures: references, dates, miles, money. */
  numeric?: boolean;
  /** Keep the header for screen readers only, e.g. a "View" link column. */
  hideHeader?: boolean;
}

export interface DataTableProps<Row> {
  /** Names the table for screen readers, e.g. "Your bookings". */
  caption: string;
  columns: readonly DataTableColumn<Row>[];
  rows: readonly Row[] | undefined;
  rowKey: (row: Row) => string;
  isLoading?: boolean;
  /** Shown instead of the table when there are no rows: usually an `EmptyState`. */
  empty: ReactNode;
  /** Placeholder rows while loading. */
  loadingRows?: number;
  className?: string;
}

const cellPadding = "px-[18px]";

/**
 * A list as a table, with its loading and empty states built in. Scrolls
 * sideways on narrow screens; the scroll area can be reached by keyboard.
 * Put it in a `Panel` with `flush` so it runs edge to edge.
 */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  isLoading = false,
  empty,
  loadingRows = 3,
  className,
}: DataTableProps<Row>) {
  if (!isLoading && (!rows || rows.length === 0)) return <>{empty}</>;

  return (
    <div
      role="region"
      aria-label={caption}
      aria-busy={isLoading || undefined}
      tabIndex={0}
      className={cn("overflow-x-auto", className)}
    >
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <caption className="sr-only">
          {caption}
          {isLoading && " (loading)"}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  cellPadding,
                  "border-b border-line bg-surface-2 py-2.5 text-left text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap text-muted uppercase",
                  column.align === "right" && "text-right",
                )}
              >
                {column.hideHeader ? (
                  <span className="sr-only">{column.header}</span>
                ) : (
                  column.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr:last-child>td]:border-b-0">
          {isLoading
            ? Array.from({ length: loadingRows }, (_, index) => (
                <tr key={index}>
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(cellPadding, "border-b border-line-2 py-[13px]")}
                    >
                      <Skeleton className="w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            : rows?.map((row) => (
                <tr key={rowKey(row)} className="hover:bg-surface-2">
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        cellPadding,
                        "border-b border-line-2 py-[13px] align-middle",
                        column.numeric && "font-mono whitespace-nowrap tabular-nums",
                        column.align === "right" && "text-right",
                      )}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
