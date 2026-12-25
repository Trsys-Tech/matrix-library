"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, ChevronLeftEnd, ChevronRightEnd } from "@trsys-tech/matrix-icons";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/Select";
import { Button } from "../button/Button";
import { cn } from "../../lib/utils";
import type { DataTableInstance } from "./DataTable.types";

type DataTablePaginationProps<T extends object> = {
  table: DataTableInstance<T>;
  paginationPageSizeSelector: readonly number[];
  disabled: boolean;
  label?: string;
};

export function DataTablePagination<T extends object>({
  table,
  paginationPageSizeSelector,
  disabled,
  label = "Rows per page:",
}: DataTablePaginationProps<T>) {
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const [pageSizeMenuOpen, setPageSizeMenuOpen] = React.useState(false);
  const [menuLayout, setMenuLayout] = React.useState<{
    portalContainer: Element | null;
    collisionBoundary?: Element;
    direction: "ltr" | "rtl";
  }>();
  const { pageIndex, pageSize } = table.state.pagination;
  const rowCount = table.options.manualPagination ? table.options.rowCount : table.getRowCount();
  const pageCount = table.getPageCount();
  const start = pageIndex === 0 ? 0 : pageIndex * pageSize;
  const hasRowsInRange = rowCount !== undefined && start < rowCount;

  if (disabled && pageSizeMenuOpen) setPageSizeMenuOpen(false);

  const handlePageSizeMenuOpenChange = (open: boolean) => {
    if (open) {
      const trigger = triggerRef.current;
      if (disabled || !trigger) return;
      const portalContainer = trigger.closest('dialog:modal, [role="dialog"], [role="alertdialog"]');
      setMenuLayout({
        portalContainer,
        collisionBoundary: portalContainer && getComputedStyle(portalContainer).overflow !== "visible" ? portalContainer : undefined,
        direction: getComputedStyle(trigger).direction === "rtl" ? "rtl" : "ltr",
      });
    }
    setPageSizeMenuOpen(open);
  };

  const handlePageSizeChange = (value: string) => {
    if (!disabled) table.setPageSize(Number(value));
  };

  return (
    <div
      data-print-hidden=""
      className={cn(
        "mtx-flex mtx-shrink-0 mtx-flex-wrap mtx-items-center mtx-gap-x-3 mtx-gap-y-2 mtx-border-t mtx-border-gray-200 mtx-p-2",
        disabled && "mtx-opacity-60",
      )}
    >
      <div className="mtx-flex mtx-items-center mtx-gap-2">
        <span dir="auto">{label}</span>
        <Select
          value={String(pageSize)}
          onValueChange={handlePageSizeChange}
          open={pageSizeMenuOpen}
          onOpenChange={handlePageSizeMenuOpenChange}
          disabled={disabled}
          dir={menuLayout?.direction}
        >
          <SelectTrigger ref={triggerRef} aria-label={label} className="mtx-w-auto mtx-min-w-16 mtx-gap-2" style={{ direction: "inherit" }}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            portalContainer={menuLayout?.portalContainer}
            collisionBoundary={menuLayout?.collisionBoundary}
            collisionPadding={menuLayout?.collisionBoundary ? 8 : undefined}
          >
            {Array.from(new Set([...paginationPageSizeSelector, pageSize]))
              .sort((a, b) => a - b)
              .map(size => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>
      {rowCount !== undefined && (
        <span dir="auto">
          {hasRowsInRange ? start + 1 : 0} to {hasRowsInRange ? Math.min(start + pageSize, rowCount) : 0} of {rowCount}
        </span>
      )}
      <div className="mtx-flex mtx-flex-wrap mtx-items-center mtx-gap-2">
        <Button
          type="button"
          variant="text"
          size="sm"
          aria-label="First page"
          disabled={disabled || !table.getCanPreviousPage()}
          onClick={() => table.setPageIndex(0)}
        >
          <ChevronLeftEnd aria-hidden="true" className="rtl:mtx-rotate-180" />
        </Button>
        <Button
          type="button"
          variant="text"
          size="sm"
          aria-label="Previous page"
          disabled={disabled || !table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          <ChevronLeft aria-hidden="true" className="rtl:mtx-rotate-180" />
        </Button>
        <span className="mtx-whitespace-nowrap">
          Page {pageIndex + 1}
          {Number.isFinite(pageCount) && pageCount >= 0 ? ` of ${Math.max(1, pageCount)}` : null}
        </span>
        <Button
          type="button"
          variant="text"
          size="sm"
          aria-label="Next page"
          disabled={disabled || !table.getCanNextPage()}
          onClick={() => table.nextPage()}
        >
          <ChevronRight aria-hidden="true" className="rtl:mtx-rotate-180" />
        </Button>
        <Button
          type="button"
          variant="text"
          size="sm"
          aria-label="Last page"
          disabled={disabled || !table.getCanLastPage()}
          onClick={() => table.lastPage()}
        >
          <ChevronRightEnd aria-hidden="true" className="rtl:mtx-rotate-180" />
        </Button>
      </div>
    </div>
  );
}
