import { jsxs as N, jsx as m } from "react/jsx-runtime";
import * as n from "react";
import { DragDropProvider as Le, DragOverlay as Me } from "@dnd-kit/react";
import { useVirtualizer as Ve } from "@tanstack/react-virtual";
import { cn as Nt } from "./utils.es.js";
import { Button as Tt } from "./button.es.js";
import { useDataTable as Oe, DataTableAlignmentContext as We } from "./datatablecontext.es.js";
import { dataTableColumnSensors as Fe } from "./datatablecolumndrag.es.js";
import { getActiveDataTableCell as $e } from "./datatablemodel.es.js";
import { useDataTableInstance as Xe } from "./usedatatableinstance.es.js";
import { DataTableHeader as Je } from "./datatableheader.es.js";
import { DataTablePagination as Ke } from "./datatablepagination.es.js";
import { DataTableRowView as Ue } from "./datatablerowview.es.js";
import { useDetailPresence as Ge } from "./usedetailpresence.es.js";
import { useDetailReveal as He } from "./usedetailreveal.es.js";
import { useDataTableColumnDrag as Ye } from "./usedatatablecolumndrag.es.js";
import { useDataTableMotion as qe } from "./usedatatablemotion.es.js";
import { useDataTableApi as Be } from "./usedatatableapi.es.js";
const jt = [], Qe = {};
function Ze({
  rowData: Lt,
  columnDefs: U,
  defaultColDef: Mt = Qe,
  getRowId: Vt,
  onReady: ot,
  rowSelection: y,
  renderSubComponent: L,
  getRowCanExpand: Ot,
  onSelectionChanged: it,
  quickFilterText: Wt,
  onQuickFilterTextChange: Ft,
  externalFilter: $t,
  loading: l = !1,
  emptyContent: Xt = "No rows to display",
  loadingContent: lt = "Loading…",
  rowHeight: M = 40,
  headerHeight: I = 40,
  getRowClass: Jt,
  rowClassRules: Kt,
  pinnedTopRowData: S = jt,
  pinnedBottomRowData: C = jt,
  pagination: G = !1,
  paginationPageSize: Ut = 25,
  paginationPageSizeSelector: Gt = [10, 25, 50, 100],
  virtualize: Ht = !0,
  overscan: Yt = 8,
  domLayout: at = "normal",
  suppressHorizontalScroll: qt = !1,
  editType: ct = "cell",
  suppressClickEdit: Bt = !1,
  readOnlyEdit: dt = !1,
  validateRow: mt,
  onEditCommit: ut,
  onEditRequest: ft,
  onEditCancel: gt,
  onRowClick: Qt,
  tableOptions: H,
  containerStyle: Y,
  className: Zt,
  style: te,
  ...pt
}, ee) {
  "use no memo";
  const { setApi: q, search: se, hasSearch: ne, setSearch: re, setCounts: xt } = Oe(), f = n.useContext(We), oe = n.useId(), w = n.useRef(null), B = n.useRef(null), [ie, le] = n.useState(0), [ae, ce] = n.useState(0), [de, me] = n.useState(!1), [V, ue] = n.useState(null), [fe, ge] = n.useState(null), [pe, ht] = n.useState({}), [T, xe] = n.useState(null), [he] = n.useState(() => H?.initialState?.globalFilter ?? ""), k = n.useRef(T), bt = n.useRef({ columnDefs: U, validateRow: mt, readOnlyEdit: dt, onEditCommit: ut, onEditRequest: ft, onEditCancel: gt });
  bt.current = { columnDefs: U, validateRow: mt, readOnlyEdit: dt, onEditCommit: ut, onEditRequest: ft, onEditCancel: gt };
  const yt = n.useCallback((t) => {
    k.current = t, xe(t);
  }, []), a = de || at === "print", E = a || at === "autoHeight", be = E ? "visible" : Y?.overflow ?? "auto", ye = a ? "visible" : qt ? "hidden" : Y?.overflowX, we = Wt ?? H?.state?.globalFilter ?? (ne ? se : he), O = !!G, wt = typeof G == "object" ? G : void 0, vt = !!wt, W = !!y && y.checkboxes !== !1 && !a, F = !!L && !a, Q = F ? 44 : 0, Z = (W ? 44 : 0) + Q, { table: i, definitionsById: P, sourcesById: b, data: ve, rowIndices: $, resolveId: It } = Xe({
    rowData: Lt,
    columnDefs: U,
    defaultColDef: Mt,
    getRowId: Vt,
    paginationPageSize: Ut,
    tableOptions: H,
    externalFilter: $t,
    rowSelection: y,
    pagination: O,
    serverPagination: wt,
    renderSubComponent: L,
    getRowCanExpand: Ot,
    onQuickFilterTextChange: Ft,
    patches: pe,
    alignment: f,
    isPrinting: a,
    viewportWidth: ie,
    selectionWidth: Z,
    searchText: we,
    setSearch: re
  }), c = [...i.getStartVisibleLeafColumns(), ...i.getCenterVisibleLeafColumns(), ...i.getEndVisibleLeafColumns()].filter(
    (t) => t.id !== "__external" && (!a || !P.get(t.id)?.hideInPrint)
  );
  if (V) {
    const t = c.findIndex((s) => s.id === V.sourceId), e = c.findIndex((s) => s.id === V.targetId);
    t >= 0 && e >= 0 && c.splice(e, 0, c.splice(t, 1)[0]);
  }
  const j = new Map(c.map((t) => [t.id, t.getSize()])), tt = Z + c.reduce((t, e) => t + j.get(e.id), 0), g = i.getTopRows(), p = i.getBottomRows(), Rt = new Set([...g, ...p].map((t) => t.id)), u = (a ? i.getPrePaginatedRowModel().rows : i.getRowModel().rows).filter((t) => !Rt.has(t.id)), Ie = u.length + g.length + p.length + S.length + C.length > 0, et = l && (!E || Ie), { pageIndex: St, pageSize: Ct } = i.state.pagination, st = n.useCallback(
    (t) => {
      t && (t.inert = l);
    },
    [l]
  ), kt = (t) => !!L && t.getCanExpand() && t.getIsExpanded(), Re = [...g, ...u, ...p].some(kt), Se = Ge(Re), D = Ht && !E && !Se, Ce = (g.length + S.length) * M, Et = (p.length + C.length) * M, X = I + Ce, { requestReveal: ke, reveal: Ee } = He(w, I, !E), J = Ve({
    count: u.length,
    getScrollElement: () => w.current,
    estimateSize: () => M,
    getItemKey: (t) => u[t].id,
    overscan: Yt,
    scrollMargin: X,
    scrollPaddingStart: X,
    scrollPaddingEnd: Et,
    enabled: D,
    useFlushSync: !1
  }), _ = n.useRef({
    table: i,
    definitionsById: P,
    centerRows: u,
    virtualizer: J,
    resolveId: It,
    rowIndices: $,
    sourcesById: b,
    useVirtualRows: D,
    loading: l,
    pagination: O
  });
  _.current = {
    table: i,
    definitionsById: P,
    centerRows: u,
    virtualizer: J,
    resolveId: It,
    rowIndices: $,
    sourcesById: b,
    useVirtualRows: D,
    loading: l,
    pagination: O
  };
  const { handlers: Pe, pointerDropCount: De } = Ye({
    loading: l,
    runtime: _,
    viewportRef: w,
    contentRef: B,
    setColumnDrag: ue,
    onAlignedPointerDrop: f?.notifyPointerDrop
  }), o = Be({ runtime: _, editRef: k, configRef: bt, updateEdit: yt, setPatches: ht, contentRef: B, viewportRef: w, setPrinting: me });
  n.useImperativeHandle(ee, () => o, [o]), n.useEffect(() => (q(o), () => q((t) => t === o ? null : t)), [o, q]);
  const Pt = n.useRef(ot);
  Pt.current = ot, n.useEffect(() => {
    Pt.current?.(o);
  }, [o]);
  const Dt = n.useRef(it);
  Dt.current = it, n.useEffect(() => {
    const t = _.current.table, e = t.getSelectedRowModel().rows.map((s) => s.original);
    Dt.current?.(e, t.getSelectedRowIds());
  }, [i.state.rowSelection, ve]), n.useEffect(() => {
    const t = _.current.table, e = t.getSelectedRowIds().length, s = (t.state.rowPinning.top?.length ?? 0) + (t.state.rowPinning.bottom?.length ?? 0);
    xt(
      (r) => r.selectedCount === e && r.pinnedCount === s ? r : { selectedCount: e, pinnedCount: s }
    );
  }, [i.state.rowSelection, i.state.rowPinning, xt]), n.useEffect(() => {
    const t = w.current;
    if (!t) return;
    const e = () => {
      le(t.clientWidth), ce(t.clientHeight);
    };
    e();
    const s = new ResizeObserver(e);
    return s.observe(t), () => s.disconnect();
  }, []), n.useEffect(() => {
    const t = w.current, e = f?.viewports.current;
    if (!(!t || !e))
      return e.add(t), () => {
        e.delete(t);
      };
  }, [f?.viewports]), n.useLayoutEffect(() => {
    const t = k.current;
    t && (l || St !== t.pageIndex || Ct !== t.pageSize || b.get(t.rowId) !== t.source) && o.stopEditing(!0);
  }, [o, l, St, Ct, b]), n.useEffect(() => {
    ht((e) => {
      const s = Object.entries(e).filter(([r, d]) => b.get(r) === d.source);
      return s.length === Object.keys(e).length ? e : Object.fromEntries(s);
    });
    const t = _.current.table;
    if (!vt) {
      const e = t.atoms.rowSelection.get(), s = Object.entries(e).filter(([x]) => b.has(x));
      s.length !== Object.keys(e).length && t.setRowSelection(Object.fromEntries(s));
      const r = t.atoms.rowPinning.get(), d = r.top?.filter((x) => b.has(x)), v = r.bottom?.filter((x) => b.has(x));
      (d?.length !== r.top?.length || v?.length !== r.bottom?.length) && t.setRowPinning({ top: d, bottom: v });
    }
  }, [b, o, vt]);
  const K = [...g, ...u, ...p], nt = [
    ...S.map((t, e) => `__summary_top_${e}`),
    ...g.map((t) => t.id),
    ...u.map((t) => t.id),
    ...p.map((t) => t.id),
    ...C.map((t, e) => `__summary_bottom_${e}`)
  ], _e = new Set(K.filter(kt).map((t) => t.id));
  let rt = 0;
  const ze = new Map(
    nt.map((t) => {
      const e = rt;
      return rt += _e.has(t) ? 2 : 1, [t, e];
    })
  ), _t = D ? J.getVirtualItems() : [], Ae = D ? [
    ...nt.slice(0, S.length + g.length),
    ..._t.map((t) => u[t.index].id),
    ...p.map((t) => t.id),
    ...C.map((t, e) => `__summary_bottom_${e}`)
  ] : nt, Ne = $e(
    fe,
    Ae,
    c.map((t) => t.id)
  );
  qe(
    w,
    JSON.stringify(u.map((t) => t.id)),
    JSON.stringify(c.map((t) => t.id)),
    a,
    De + (f?.pointerDropCount ?? 0),
    V !== null
  );
  const zt = (t, e = !1) => {
    const s = a ? !1 : t.getIsPinned(), r = c.filter((h) => h.getIsPinned() === s), d = r.findIndex((h) => h.id === t.id), v = r.slice(0, d).reduce((h, A) => h + j.get(A.id), Z), x = r.slice(d + 1).reduce((h, A) => h + j.get(A.id), 0);
    return {
      width: j.get(t.id),
      flexShrink: 0,
      position: s ? "sticky" : "relative",
      insetInlineStart: s === "start" ? v : void 0,
      insetInlineEnd: s === "end" ? x : void 0,
      borderInlineEnd: s === "start" && d === r.length - 1 ? "1px solid oklch(var(--mtx-gray-300))" : void 0,
      borderInlineStart: s === "end" && d === 0 ? "1px solid oklch(var(--mtx-gray-300))" : void 0,
      zIndex: s ? 2 : void 0,
      background: s ? e ? "oklch(var(--mtx-primary-50))" : "inherit" : void 0
    };
  }, Te = (t, e, s) => {
    if (t.defaultPrevented) return;
    if (t.key === "Escape" && k.current) {
      t.preventDefault(), o.stopEditing(!0);
      return;
    }
    if (t.key === "Enter" && k.current) {
      if (t.target.closest("button,select,textarea,[contenteditable=true],[role=combobox],[role=listbox]")) return;
      t.preventDefault(), o.stopEditing();
      return;
    }
    if (t.target.closest("input,select,textarea,button,[contenteditable=true]")) return;
    if (t.key === "Enter" || t.key === "F2") {
      t.preventDefault(), ct === "fullRow" ? o.startEditingRow(e.id) : o.startEditingCell({ rowId: e.id, columnId: s.id });
      return;
    }
    const d = K.findIndex((R) => R.id === e.id), v = c.findIndex((R) => R.id === s.id), x = t.key === "ArrowDown" ? d + 1 : t.key === "ArrowUp" ? d - 1 : d, h = getComputedStyle(t.currentTarget).direction === "rtl" ? -1 : 1, A = t.key === "ArrowRight" ? v + h : t.key === "ArrowLeft" ? v - h : v;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(t.key) && K[x] && c[A]) {
      t.preventDefault();
      const R = K[x];
      Rt.has(R.id) || o.scrollToRow(R.id), o.focusCell(R.id, c[A].id);
    }
  }, z = (t, e, s, r, d) => /* @__PURE__ */ m(
    Ue,
    {
      data: t,
      rowId: e,
      index: s,
      row: r,
      pinned: d,
      edit: T,
      editRef: k,
      updateEdit: yt,
      api: o,
      table: i,
      detailId: oe,
      displayedIndices: ze,
      rowSelection: y,
      rowHeight: M,
      totalWidth: tt,
      getRowClass: Jt,
      rowClassRules: Kt,
      onRowClick: Qt,
      showExpanders: F,
      expanderWidth: Q,
      showCheckboxes: W,
      visibleColumns: c,
      definitionsById: P,
      activeCell: Ne,
      setFocusedCell: ge,
      columnStyle: zt,
      handleCellKeyDown: Te,
      suppressClickEdit: Bt,
      editType: ct,
      renderSubComponent: L,
      requestReveal: ke,
      reveal: Ee
    },
    e
  ), At = (y?.selectAll === "all" ? i.getCoreRowModel() : y?.selectAll === "currentPage" ? i.getRowModel() : i.getFilteredRowModel()).rows.filter((t) => t.getCanSelect()), je = At.filter((t) => t.getIsSelected()).length;
  return /* @__PURE__ */ N(Le, { sensors: l ? [] : Fe, ...Pe, children: [
    /* @__PURE__ */ m(Me, { dropAnimation: null, style: { position: "fixed", pointerEvents: "none" }, children: (t) => {
      const e = P.get(t.data.columnId);
      return /* @__PURE__ */ m("div", { className: "mtx-rounded-sm mtx-border mtx-border-gray-200 mtx-bg-primary-50 mtx-px-3 mtx-py-2 mtx-text-xs mtx-font-bold mtx-shadow-md", children: e?.headerName ?? t.data.columnId });
    } }),
    /* @__PURE__ */ N(
      "div",
      {
        ref: B,
        "data-data-table-content": "",
        "data-print-layout": a || void 0,
        className: Nt("mtx-relative mtx-flex mtx-min-h-0 mtx-flex-1 mtx-flex-col mtx-rounded-b-lg", Zt),
        style: te,
        ...pt,
        children: [
          T && /* @__PURE__ */ N("div", { "data-print-hidden": "", className: "mtx-flex mtx-shrink-0 mtx-items-center mtx-gap-2 mtx-border-b mtx-border-gray-200 mtx-p-2", children: [
            /* @__PURE__ */ m(Tt, { type: "button", size: "sm", onClick: () => o.stopEditing(), children: "Save" }),
            /* @__PURE__ */ m(Tt, { type: "button", size: "sm", variant: "text", onClick: () => o.stopEditing(!0), children: "Cancel" }),
            T.errors.length > 0 && /* @__PURE__ */ m("span", { role: "alert", className: "mtx-text-danger", children: T.errors.join(". ") })
          ] }),
          /* @__PURE__ */ m(
            "div",
            {
              role: "grid",
              "aria-label": pt["aria-label"] ?? "Data table",
              "aria-busy": l,
              "aria-rowcount": rt + 1,
              "aria-colcount": c.length + (W ? 1 : 0) + (F ? 1 : 0),
              "aria-multiselectable": y?.mode === "multiRow" || void 0,
              className: "mtx-relative mtx-isolate mtx-flex mtx-min-h-0 mtx-flex-1 mtx-flex-col",
              children: /* @__PURE__ */ N(
                "div",
                {
                  ref: w,
                  "data-data-table-viewport": "",
                  className: "mtx-relative mtx-min-h-0 mtx-flex-1 mtx-rounded-b-lg",
                  style: {
                    scrollPaddingTop: a ? void 0 : X,
                    scrollPaddingBottom: a ? void 0 : Et,
                    ...Y,
                    overflow: be,
                    overflowX: ye
                  },
                  onScroll: (t) => {
                    const e = t.currentTarget, s = f?.synchronizedScrolls.current.get(e) === e.scrollLeft;
                    if (f?.synchronizedScrolls.current.delete(e), f && !a && !s)
                      for (const r of f.viewports.current)
                        r !== e && r.scrollLeft !== e.scrollLeft && (r.scrollLeft = e.scrollLeft, f.synchronizedScrolls.current.set(r, r.scrollLeft));
                  },
                  children: [
                    /* @__PURE__ */ m(
                      Je,
                      {
                        table: i,
                        api: o,
                        headerHeight: I,
                        totalWidth: tt,
                        isPrinting: a,
                        loading: l,
                        showExpanders: F,
                        expanderWidth: Q,
                        showCheckboxes: W,
                        rowSelection: y,
                        selectionRows: At,
                        selectedInScope: je,
                        visibleColumns: c,
                        definitionsById: P,
                        columnStyle: zt,
                        widths: j
                      }
                    ),
                    l && et && !E && /* @__PURE__ */ m("div", { className: "mtx-sticky mtx-start-0 mtx-z-30 mtx-h-0", style: { top: I }, children: /* @__PURE__ */ m(
                      "div",
                      {
                        role: "status",
                        className: "mtx-absolute mtx-inset-x-0 mtx-flex mtx-items-center mtx-justify-center mtx-bg-gray-300/25 mtx-p-6 mtx-text-text-300",
                        style: { height: Math.max(0, ae - I) },
                        children: lt
                      }
                    ) }),
                    (g.length > 0 || S.length > 0) && /* @__PURE__ */ N(
                      "div",
                      {
                        role: "rowgroup",
                        "data-pinned-row-group": "top",
                        ref: st,
                        className: "mtx-sticky mtx-z-20",
                        style: { top: a ? void 0 : I, position: a ? "relative" : "sticky" },
                        children: [
                          S.map((t, e) => z(t, `__summary_top_${e}`, e, void 0, "top")),
                          g.map((t) => z(t.original, t.id, t.index, t, "top"))
                        ]
                      }
                    ),
                    /* @__PURE__ */ m("div", { role: "rowgroup", ref: st, children: D ? /* @__PURE__ */ m("div", { style: { height: J.getTotalSize(), position: "relative", width: tt, minWidth: "100%" }, children: _t.map((t) => {
                      const e = u[t.index];
                      return /* @__PURE__ */ m(
                        "div",
                        {
                          style: { position: "absolute", top: 0, width: "100%", transform: `translateY(${t.start - X}px)` },
                          children: z(e.original, e.id, $.get(e.original) ?? e.index, e)
                        },
                        e.id
                      );
                    }) }) : u.map((t) => z(t.original, t.id, $.get(t.original) ?? t.index, t)) }),
                    (p.length > 0 || C.length > 0) && /* @__PURE__ */ N(
                      "div",
                      {
                        ref: st,
                        role: "rowgroup",
                        "data-pinned-row-group": "bottom",
                        className: "mtx-sticky mtx-bottom-0 mtx-z-20",
                        style: { position: a ? "relative" : "sticky" },
                        children: [
                          p.map((t) => z(t.original, t.id, t.index, t, "bottom")),
                          C.map((t, e) => z(t, `__summary_bottom_${e}`, e, void 0, "bottom"))
                        ]
                      }
                    ),
                    (l && E || !l && !u.length && !g.length && !p.length) && /* @__PURE__ */ m(
                      "div",
                      {
                        role: "status",
                        style: et ? { top: I } : void 0,
                        className: Nt(
                          "mtx-flex mtx-items-center mtx-justify-center mtx-p-6 mtx-text-text-300",
                          l && "mtx-bg-gray-300/25",
                          !l && "mtx-sticky mtx-start-0",
                          et && "mtx-absolute mtx-inset-x-0 mtx-bottom-0 mtx-z-30"
                        ),
                        children: l ? lt : Xt
                      }
                    )
                  ]
                }
              )
            }
          ),
          O && !a && /* @__PURE__ */ m(Ke, { table: i, paginationPageSizeSelector: Gt, disabled: l })
        ]
      }
    )
  ] });
}
const ts = n.forwardRef(Ze);
ts.displayName = "DataTableContent";
export {
  ts as DataTableContent
};
//# sourceMappingURL=datatablecontent.es.js.map
