import * as s from "react";
import { flushSync as D } from "react-dom";
import { moveDataTableColumn as I } from "./datatablemodel.es.js";
function R({
  loading: f,
  runtime: c,
  viewportRef: i,
  contentRef: p,
  setColumnDrag: u,
  onAlignedPointerDrop: g
}) {
  const [m, h] = s.useState(0), d = s.useRef(null);
  s.useLayoutEffect(() => {
    f && d.current?.();
  }, [f]);
  const l = s.useRef(null);
  return { handlers: {
    onBeforeDragStart: (e) => {
      c.current.loading && e.preventDefault();
    },
    onDragStart: (e, r) => {
      d.current = () => r.actions.stop({ canceled: !0 });
      const n = e.operation.source?.data.columnId;
      if (typeof n != "string" || !e.nativeEvent?.type.startsWith("pointer")) return;
      const a = c.current.table.getColumn(n)?.getIsPinned();
      l.current = {
        sourceId: n,
        targetId: n,
        scrollLeft: i.current?.scrollLeft ?? 0,
        columns: Array.from(p.current?.querySelectorAll('[role="columnheader"][data-column-id]') ?? []).filter((t) => c.current.table.getColumn(t.dataset.columnId)?.getIsPinned() === a).map((t) => {
          const o = t.getBoundingClientRect();
          return { id: t.dataset.columnId, left: o.left, right: o.right };
        })
      }, u({ sourceId: n, targetId: n });
    },
    onDragMove: (e) => {
      const r = l.current;
      if (!r || !e.to) return;
      const n = c.current.table.getColumn(r.sourceId)?.getIsPinned(), a = e.to.x + (n ? 0 : (i.current?.scrollLeft ?? 0) - r.scrollLeft), t = r.columns.find((o) => a >= o.left && a <= o.right);
      !t || t.id === r.targetId || (r.targetId = t.id, u({ sourceId: r.sourceId, targetId: t.id }));
    },
    onDragEnd: (e) => {
      d.current = null;
      const { source: r, target: n } = e.operation, a = l.current, t = a?.targetId ?? n?.data.columnId, o = r?.data.columnId;
      if (l.current = null, !c.current.loading && !e.canceled && typeof o == "string" && typeof t == "string") {
        if (a) {
          D(() => {
            u(null), I(c.current.table, o, t) && g ? g() : h((y) => y + 1);
          });
          return;
        }
        I(c.current.table, o, t);
      }
      u(null);
    }
  }, pointerDropCount: m };
}
export {
  R as useDataTableColumnDrag
};
//# sourceMappingURL=usedatatablecolumndrag.es.js.map
