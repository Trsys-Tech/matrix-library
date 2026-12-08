import * as React from "react";

export function useDetailReveal(viewportRef: React.RefObject<HTMLDivElement>, headerHeight: number, enabled: boolean) {
  const request = React.useRef<{ rowId: string; time: number }>();
  const frame = React.useRef<number>();

  const requestReveal = React.useCallback((rowId: string) => {
    request.current = { rowId, time: performance.now() };
  }, []);

  const reveal = React.useCallback(
    (rowId: string, detail: HTMLElement) => {
      const pending = request.current;
      if (!pending || pending.rowId !== rowId || performance.now() - pending.time > 1000) return;
      request.current = undefined;
      const viewport = viewportRef.current;
      const row = detail.previousElementSibling;
      if (!enabled || !viewport || !row) return;
      if (frame.current !== undefined) cancelAnimationFrame(frame.current);
      const start = performance.now();
      const update = () => {
        if (!detail.isConnected || detail.inert) return;
        const bounds = viewport.getBoundingClientRect();
        const viewportTop = bounds.top + viewport.clientTop;
        const viewportBottom = viewportTop + viewport.clientHeight;
        const topGroup = viewport.querySelector(':scope > [data-pinned-row-group="top"]');
        const bottomGroup = viewport.querySelector(':scope > [data-pinned-row-group="bottom"]');
        const top = Math.max(viewportTop + headerHeight, topGroup?.getBoundingClientRect().bottom ?? viewportTop);
        const bottom = Math.min(viewportBottom, bottomGroup?.getBoundingClientRect().top ?? viewportBottom);
        const rowTop = row.getBoundingClientRect().top;
        const detailBottom = detail.getBoundingClientRect().bottom;
        // Keep the parent row below the sticky header and pinned rows for oversized details.
        const delta = Math.min(Math.max(0, detailBottom - bottom), Math.max(0, rowTop - top));
        if (delta > 0) viewport.scrollTop += delta;
        if (performance.now() - start < 360) frame.current = requestAnimationFrame(update);
      };
      frame.current = requestAnimationFrame(update);
    },
    [viewportRef, headerHeight, enabled],
  );

  React.useEffect(() => {
    const viewport = viewportRef.current;
    const cancel = () => {
      if (frame.current !== undefined) cancelAnimationFrame(frame.current);
      frame.current = undefined;
    };
    viewport?.addEventListener("wheel", cancel, { passive: true });
    viewport?.addEventListener("touchmove", cancel, { passive: true });
    return () => {
      cancel();
      viewport?.removeEventListener("wheel", cancel);
      viewport?.removeEventListener("touchmove", cancel);
    };
  }, [viewportRef]);

  return { requestReveal, reveal };
}
