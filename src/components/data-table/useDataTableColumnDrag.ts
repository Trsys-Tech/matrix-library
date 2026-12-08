import * as React from "react";
import { flushSync } from "react-dom";
import { DragDropProvider } from "@dnd-kit/react";
import { moveDataTableColumn } from "./dataTableModel";
import type { DataTableRuntime } from "./useDataTableApi";

type DataTableColumnDragOptions<T extends object> = {
  loading: boolean;
  runtime: React.MutableRefObject<DataTableRuntime<T>>;
  viewportRef: React.RefObject<HTMLDivElement>;
  contentRef: React.RefObject<HTMLDivElement>;
  setColumnDrag: React.Dispatch<React.SetStateAction<{ sourceId: string; targetId: string } | null>>;
  onAlignedPointerDrop?: () => void;
};

type DataTableColumnDragHandlers = Pick<
  React.ComponentProps<typeof DragDropProvider>,
  "onBeforeDragStart" | "onDragStart" | "onDragMove" | "onDragEnd"
>;

export function useDataTableColumnDrag<T extends object>({
  loading,
  runtime,
  viewportRef,
  contentRef,
  setColumnDrag,
  onAlignedPointerDrop,
}: DataTableColumnDragOptions<T>) {
  const [pointerDropCount, setPointerDropCount] = React.useState(0);
  const cancelDrag = React.useRef<(() => void) | null>(null);
  React.useLayoutEffect(() => {
    if (loading) cancelDrag.current?.();
  }, [loading]);

  const columnDragRef = React.useRef<{
    sourceId: string;
    targetId: string;
    scrollLeft: number;
    columns: { id: string; left: number; right: number }[];
  } | null>(null);
  const handlers: DataTableColumnDragHandlers = {
    onBeforeDragStart: event => {
      if (runtime.current.loading) event.preventDefault();
    },
    onDragStart: (event, manager) => {
      cancelDrag.current = () => manager.actions.stop({ canceled: true });
      const sourceId = event.operation.source?.data.columnId;
      if (typeof sourceId !== "string" || !event.nativeEvent?.type.startsWith("pointer")) return;
      const region = runtime.current.table.getColumn(sourceId)?.getIsPinned();
      columnDragRef.current = {
        sourceId,
        targetId: sourceId,
        scrollLeft: viewportRef.current?.scrollLeft ?? 0,
        columns: Array.from(contentRef.current?.querySelectorAll<HTMLElement>('[role="columnheader"][data-column-id]') ?? [])
          .filter(element => runtime.current.table.getColumn(element.dataset.columnId!)?.getIsPinned() === region)
          .map(element => {
            const rect = element.getBoundingClientRect();
            return { id: element.dataset.columnId!, left: rect.left, right: rect.right };
          }),
      };
      setColumnDrag({ sourceId, targetId: sourceId });
    },
    onDragMove: event => {
      const drag = columnDragRef.current;
      if (!drag || !event.to) return;
      const pinned = runtime.current.table.getColumn(drag.sourceId)?.getIsPinned();
      const x = event.to.x + (pinned ? 0 : (viewportRef.current?.scrollLeft ?? 0) - drag.scrollLeft);
      // Initial slots remain stable while the rendered columns move underneath the pointer.
      const target = drag.columns.find(column => x >= column.left && x <= column.right);
      if (!target || target.id === drag.targetId) return;
      drag.targetId = target.id;
      setColumnDrag({ sourceId: drag.sourceId, targetId: target.id });
    },
    onDragEnd: event => {
      cancelDrag.current = null;
      const { source, target } = event.operation;
      const drag = columnDragRef.current;
      const targetId = drag?.targetId ?? target?.data.columnId;
      const sourceId = source?.data.columnId;
      columnDragRef.current = null;
      if (!runtime.current.loading && !event.canceled && typeof sourceId === "string" && typeof targetId === "string") {
        if (drag) {
          // dnd-kit defers React updates, but TanStack's store can render the new order immediately.
          // Clear the preview in the same commit so it cannot move the column a second time.
          flushSync(() => {
            setColumnDrag(null);
            const moved = moveDataTableColumn(runtime.current.table, sourceId, targetId);
            if (moved && onAlignedPointerDrop) onAlignedPointerDrop();
            else setPointerDropCount(count => count + 1);
          });
          return;
        }
        moveDataTableColumn(runtime.current.table, sourceId, targetId);
      }
      setColumnDrag(null);
    },
  };
  return { handlers, pointerDropCount };
}
