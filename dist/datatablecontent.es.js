import { jsxs as N, jsx as m } from "react/jsx-runtime";
import * as r from "react";
import { DragDropProvider as Ne, DragOverlay as Te } from "@dnd-kit/react";
import { useVirtualizer as Le } from "@tanstack/react-virtual";
import { cn as _t } from "./utils.es.js";
import { Button as zt } from "./button.es.js";
import { useDataTable as je, DataTableAlignmentContext as Me } from "./datatablecontext.es.js";
import { dataTableColumnSensors as Ve } from "./datatablecolumndrag.es.js";
import { getActiveDataTableCell as Oe } from "./datatablemodel.es.js";
import { useDataTableInstance as We } from "./usedatatableinstance.es.js";
import { DataTableHeader as Fe } from "./datatableheader.es.js";
import { DataTablePagination as $e } from "./datatablepagination.es.js";
import { DataTableRowView as Xe } from "./datatablerowview.es.js";
import { useDetailPresence as Je } from "./usedetailpresence.es.js";
import { useDetailReveal as Ke } from "./usedetailreveal.es.js";
import { useDataTableColumnDrag as Ue } from "./usedatatablecolumndrag.es.js";
import { useDataTableMotion as Ge } from "./usedatatablemotion.es.js";
import { useDataTableApi as He } from "./usedatatableapi.es.js";
const At = [], Ye = {};
function qe({
  rowData: Nt,
  columnDefs: G,
  defaultColDef: Tt = Ye,
  getRowId: Lt,
  onReady: st,
  rowSelection: y,
  renderSubComponent: M,
  getRowCanExpand: jt,
  onSelectionChanged: ot,
  quickFilterText: Mt,
  onQuickFilterTextChange: Vt,
  externalFilter: Ot,
  loading: l = !1,
  emptyContent: Wt = "No rows to display",
  loadingContent: it = "Loading…",
  rowHeight: V = 40,
  headerHeight: I = 40,
  getRowClass: Ft,
  rowClassRules: $t,
  pinnedTopRowData: S = At,
  pinnedBottomRowData: k = At,
  pagination: O = !1,
  paginationPageSize: Xt = 25,
  paginationPageSizeSelector: Jt = [10, 25, 50, 100],
  virtualize: Kt = !0,
  overscan: Ut = 8,
  domLayout: lt = "normal",
  suppressHorizontalScroll: Gt = !1,
  editType: at = "cell",
  suppressClickEdit: Ht = !1,
  readOnlyEdit: ct = !1,
  validateRow: dt,
  onEditCommit: mt,
  onEditRequest: ut,
  onEditCancel: ft,
  onRowClick: Yt,
  tableOptions: T,
  containerStyle: H,
  className: qt,
  style: Bt,
  ...gt
}, Qt) {
  "use no memo";
  const { setApi: Y, search: Zt, hasSearch: te, setSearch: ee, setCounts: pt } = je(), f = r.useContext(Me), ne = r.useId(), w = r.useRef(null), q = r.useRef(null), [re, se] = r.useState(0), [oe, ie] = r.useState(0), [le, ae] = r.useState(!1), [W, ce] = r.useState(null), [de, me] = r.useState(null), [ue, xt] = r.useState({}), [L, fe] = r.useState(null), [ge] = r.useState(() => T?.initialState?.globalFilter ?? ""), E = r.useRef(L), ht = r.useRef({ columnDefs: G, validateRow: dt, readOnlyEdit: ct, onEditCommit: mt, onEditRequest: ut, onEditCancel: ft });
  ht.current = { columnDefs: G, validateRow: dt, readOnlyEdit: ct, onEditCommit: mt, onEditRequest: ut, onEditCancel: ft };
  const bt = r.useCallback((t) => {
    E.current = t, fe(t);
  }, []), a = le || lt === "print", P = a || lt === "autoHeight", pe = P ? "visible" : H?.overflow ?? "auto", xe = a ? "visible" : Gt ? "hidden" : H?.overflowX, he = Mt ?? T?.state?.globalFilter ?? (te ? Zt : ge), F = !!y && y.checkboxes !== !1 && !a, $ = !!M && !a, B = $ ? 44 : 0, Q = (F ? 44 : 0) + B, { table: i, definitionsById: D, sourcesById: b, data: be, rowIndices: X, resolveId: yt } = We({
    rowData: Nt,
    columnDefs: G,
    defaultColDef: Tt,
    getRowId: Lt,
    paginationPageSize: Xt,
    tableOptions: T,
    externalFilter: Ot,
    rowSelection: y,
    pagination: O,
    renderSubComponent: M,
    getRowCanExpand: jt,
    onQuickFilterTextChange: Vt,
    patches: ue,
    alignment: f,
    isPrinting: a,
    viewportWidth: re,
    selectionWidth: Q,
    searchText: he,
    setSearch: ee
  }), c = [...i.getStartVisibleLeafColumns(), ...i.getCenterVisibleLeafColumns(), ...i.getEndVisibleLeafColumns()].filter(
    (t) => t.id !== "__external" && (!a || !D.get(t.id)?.hideInPrint)
  );
  if (W) {
    const t = c.findIndex((n) => n.id === W.sourceId), e = c.findIndex((n) => n.id === W.targetId);
    t >= 0 && e >= 0 && c.splice(e, 0, c.splice(t, 1)[0]);
  }
  const j = new Map(c.map((t) => [t.id, t.getSize()])), Z = Q + c.reduce((t, e) => t + j.get(e.id), 0), g = i.getTopRows(), p = i.getBottomRows(), wt = new Set([...g, ...p].map((t) => t.id)), u = (a ? i.getPrePaginatedRowModel().rows : i.getRowModel().rows).filter((t) => !wt.has(t.id)), ye = u.length + g.length + p.length + S.length + k.length > 0, tt = l && (!P || ye), { pageIndex: vt, pageSize: It } = i.state.pagination, et = r.useCallback(
    (t) => {
      t && (t.inert = l);
    },
    [l]
  ), Rt = (t) => !!M && t.getCanExpand() && t.getIsExpanded(), we = [...g, ...u, ...p].some(Rt), ve = Je(we), _ = Kt && !P && !ve, Ie = (g.length + S.length) * V, Ct = (p.length + k.length) * V, J = I + Ie, { requestReveal: Re, reveal: Ce } = Ke(w, I, !P), K = Le({
    count: u.length,
    getScrollElement: () => w.current,
    estimateSize: () => V,
    getItemKey: (t) => u[t].id,
    overscan: Ut,
    scrollMargin: J,
    scrollPaddingStart: J,
    scrollPaddingEnd: Ct,
    enabled: _,
    useFlushSync: !1
  }), R = r.useRef({
    table: i,
    definitionsById: D,
    centerRows: u,
    virtualizer: K,
    resolveId: yt,
    rowIndices: X,
    sourcesById: b,
    useVirtualRows: _,
    loading: l,
    pagination: O,
    serverPagination: T?.manualPagination === !0
  });
  R.current = {
    table: i,
    definitionsById: D,
    centerRows: u,
    virtualizer: K,
    resolveId: yt,
    rowIndices: X,
    sourcesById: b,
    useVirtualRows: _,
    loading: l,
    pagination: O,
    serverPagination: T?.manualPagination === !0
  };
  const { handlers: Se, pointerDropCount: ke } = Ue({
    loading: l,
    runtime: R,
    viewportRef: w,
    contentRef: q,
    setColumnDrag: ce,
    onAlignedPointerDrop: f?.notifyPointerDrop
  }), o = He({ runtime: R, editRef: E, configRef: ht, updateEdit: bt, setPatches: xt, contentRef: q, viewportRef: w, setPrinting: ae });
  r.useImperativeHandle(Qt, () => o, [o]), r.useEffect(() => (Y(o), () => Y((t) => t === o ? null : t)), [o, Y]);
  const St = r.useRef(st);
  St.current = st, r.useEffect(() => {
    St.current?.(o);
  }, [o]);
  const kt = r.useRef(ot);
  kt.current = ot, r.useEffect(() => {
    const t = R.current.table, e = t.getSelectedRowModel().rows.map((n) => n.original);
    kt.current?.(e, t.getSelectedRowIds());
  }, [i.state.rowSelection, be]), r.useEffect(() => {
    const t = R.current.table, e = t.getSelectedRowIds().length, n = (t.state.rowPinning.top?.length ?? 0) + (t.state.rowPinning.bottom?.length ?? 0);
    pt(
      (s) => s.selectedCount === e && s.pinnedCount === n ? s : { selectedCount: e, pinnedCount: n }
    );
  }, [i.state.rowSelection, i.state.rowPinning, pt]), r.useEffect(() => {
    const t = w.current;
    if (!t) return;
    const e = () => {
      se(t.clientWidth), ie(t.clientHeight);
    };
    e();
    const n = new ResizeObserver(e);
    return n.observe(t), () => n.disconnect();
  }, []), r.useEffect(() => {
    const t = w.current, e = f?.viewports.current;
    if (!(!t || !e))
      return e.add(t), () => {
        e.delete(t);
      };
  }, [f?.viewports]), r.useLayoutEffect(() => {
    const t = E.current;
    t && (l || vt !== t.pageIndex || It !== t.pageSize || b.get(t.rowId) !== t.source) && o.stopEditing(!0);
  }, [o, l, vt, It, b]), r.useEffect(() => {
    xt((e) => {
      const n = Object.entries(e).filter(([s, d]) => b.get(s) === d.source);
      return n.length === Object.keys(e).length ? e : Object.fromEntries(n);
    });
    const t = R.current.table;
    if (!R.current.serverPagination) {
      const e = t.atoms.rowSelection.get(), n = Object.entries(e).filter(([x]) => b.has(x));
      n.length !== Object.keys(e).length && t.setRowSelection(Object.fromEntries(n));
      const s = t.atoms.rowPinning.get(), d = s.top?.filter((x) => b.has(x)), v = s.bottom?.filter((x) => b.has(x));
      (d?.length !== s.top?.length || v?.length !== s.bottom?.length) && t.setRowPinning({ top: d, bottom: v });
    }
  }, [b, o]);
  const U = [...g, ...u, ...p], nt = [
    ...S.map((t, e) => `__summary_top_${e}`),
    ...g.map((t) => t.id),
    ...u.map((t) => t.id),
    ...p.map((t) => t.id),
    ...k.map((t, e) => `__summary_bottom_${e}`)
  ], Ee = new Set(U.filter(Rt).map((t) => t.id));
  let rt = 0;
  const Pe = new Map(
    nt.map((t) => {
      const e = rt;
      return rt += Ee.has(t) ? 2 : 1, [t, e];
    })
  ), Et = _ ? K.getVirtualItems() : [], De = _ ? [
    ...nt.slice(0, S.length + g.length),
    ...Et.map((t) => u[t.index].id),
    ...p.map((t) => t.id),
    ...k.map((t, e) => `__summary_bottom_${e}`)
  ] : nt, _e = Oe(
    de,
    De,
    c.map((t) => t.id)
  );
  Ge(
    w,
    JSON.stringify(u.map((t) => t.id)),
    JSON.stringify(c.map((t) => t.id)),
    a,
    ke + (f?.pointerDropCount ?? 0),
    W !== null
  );
  const Pt = (t, e = !1) => {
    const n = a ? !1 : t.getIsPinned(), s = c.filter((h) => h.getIsPinned() === n), d = s.findIndex((h) => h.id === t.id), v = s.slice(0, d).reduce((h, A) => h + j.get(A.id), Q), x = s.slice(d + 1).reduce((h, A) => h + j.get(A.id), 0);
    return {
      width: j.get(t.id),
      flexShrink: 0,
      position: n ? "sticky" : "relative",
      insetInlineStart: n === "start" ? v : void 0,
      insetInlineEnd: n === "end" ? x : void 0,
      borderInlineEnd: n === "start" && d === s.length - 1 ? "1px solid oklch(var(--mtx-gray-300))" : void 0,
      borderInlineStart: n === "end" && d === 0 ? "1px solid oklch(var(--mtx-gray-300))" : void 0,
      zIndex: n ? 2 : void 0,
      background: n ? e ? "oklch(var(--mtx-primary-50))" : "inherit" : void 0
    };
  }, ze = (t, e, n) => {
    if (t.defaultPrevented) return;
    if (t.key === "Escape" && E.current) {
      t.preventDefault(), o.stopEditing(!0);
      return;
    }
    if (t.key === "Enter" && E.current) {
      if (t.target.closest("button,select,textarea,[contenteditable=true],[role=combobox],[role=listbox]")) return;
      t.preventDefault(), o.stopEditing();
      return;
    }
    if (t.target.closest("input,select,textarea,button,[contenteditable=true]")) return;
    if (t.key === "Enter" || t.key === "F2") {
      t.preventDefault(), at === "fullRow" ? o.startEditingRow(e.id) : o.startEditingCell({ rowId: e.id, columnId: n.id });
      return;
    }
    const d = U.findIndex((C) => C.id === e.id), v = c.findIndex((C) => C.id === n.id), x = t.key === "ArrowDown" ? d + 1 : t.key === "ArrowUp" ? d - 1 : d, h = getComputedStyle(t.currentTarget).direction === "rtl" ? -1 : 1, A = t.key === "ArrowRight" ? v + h : t.key === "ArrowLeft" ? v - h : v;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(t.key) && U[x] && c[A]) {
      t.preventDefault();
      const C = U[x];
      wt.has(C.id) || o.scrollToRow(C.id), o.focusCell(C.id, c[A].id);
    }
  }, z = (t, e, n, s, d) => /* @__PURE__ */ m(
    Xe,
    {
      data: t,
      rowId: e,
      index: n,
      row: s,
      pinned: d,
      edit: L,
      editRef: E,
      updateEdit: bt,
      api: o,
      table: i,
      detailId: ne,
      displayedIndices: Pe,
      rowSelection: y,
      rowHeight: V,
      totalWidth: Z,
      getRowClass: Ft,
      rowClassRules: $t,
      onRowClick: Yt,
      showExpanders: $,
      expanderWidth: B,
      showCheckboxes: F,
      visibleColumns: c,
      definitionsById: D,
      activeCell: _e,
      setFocusedCell: me,
      columnStyle: Pt,
      handleCellKeyDown: ze,
      suppressClickEdit: Ht,
      editType: at,
      renderSubComponent: M,
      requestReveal: Re,
      reveal: Ce
    },
    e
  ), Dt = (y?.selectAll === "all" ? i.getCoreRowModel() : y?.selectAll === "currentPage" ? i.getRowModel() : i.getFilteredRowModel()).rows.filter((t) => t.getCanSelect()), Ae = Dt.filter((t) => t.getIsSelected()).length;
  return /* @__PURE__ */ N(Ne, { sensors: l ? [] : Ve, ...Se, children: [
    /* @__PURE__ */ m(Te, { dropAnimation: null, style: { position: "fixed", pointerEvents: "none" }, children: (t) => {
      const e = D.get(t.data.columnId);
      return /* @__PURE__ */ m("div", { className: "mtx-rounded-sm mtx-border mtx-border-gray-200 mtx-bg-primary-50 mtx-px-3 mtx-py-2 mtx-text-xs mtx-font-bold mtx-shadow-md", children: e?.headerName ?? t.data.columnId });
    } }),
    /* @__PURE__ */ N(
      "div",
      {
        ref: q,
        "data-data-table-content": "",
        "data-print-layout": a || void 0,
        className: _t("mtx-relative mtx-flex mtx-min-h-0 mtx-flex-1 mtx-flex-col mtx-rounded-b-lg", qt),
        style: Bt,
        ...gt,
        children: [
          L && /* @__PURE__ */ N("div", { "data-print-hidden": "", className: "mtx-flex mtx-shrink-0 mtx-items-center mtx-gap-2 mtx-border-b mtx-border-gray-200 mtx-p-2", children: [
            /* @__PURE__ */ m(zt, { type: "button", size: "sm", onClick: () => o.stopEditing(), children: "Save" }),
            /* @__PURE__ */ m(zt, { type: "button", size: "sm", variant: "text", onClick: () => o.stopEditing(!0), children: "Cancel" }),
            L.errors.length > 0 && /* @__PURE__ */ m("span", { role: "alert", className: "mtx-text-danger", children: L.errors.join(". ") })
          ] }),
          /* @__PURE__ */ m(
            "div",
            {
              role: "grid",
              "aria-label": gt["aria-label"] ?? "Data table",
              "aria-busy": l,
              "aria-rowcount": rt + 1,
              "aria-colcount": c.length + (F ? 1 : 0) + ($ ? 1 : 0),
              "aria-multiselectable": y?.mode === "multiRow" || void 0,
              className: "mtx-relative mtx-isolate mtx-flex mtx-min-h-0 mtx-flex-1 mtx-flex-col",
              children: /* @__PURE__ */ N(
                "div",
                {
                  ref: w,
                  "data-data-table-viewport": "",
                  className: "mtx-relative mtx-min-h-0 mtx-flex-1 mtx-rounded-b-lg",
                  style: {
                    scrollPaddingTop: a ? void 0 : J,
                    scrollPaddingBottom: a ? void 0 : Ct,
                    ...H,
                    overflow: pe,
                    overflowX: xe
                  },
                  onScroll: (t) => {
                    const e = t.currentTarget, n = f?.synchronizedScrolls.current.get(e) === e.scrollLeft;
                    if (f?.synchronizedScrolls.current.delete(e), f && !a && !n)
                      for (const s of f.viewports.current)
                        s !== e && s.scrollLeft !== e.scrollLeft && (s.scrollLeft = e.scrollLeft, f.synchronizedScrolls.current.set(s, s.scrollLeft));
                  },
                  children: [
                    /* @__PURE__ */ m(
                      Fe,
                      {
                        table: i,
                        api: o,
                        headerHeight: I,
                        totalWidth: Z,
                        isPrinting: a,
                        loading: l,
                        showExpanders: $,
                        expanderWidth: B,
                        showCheckboxes: F,
                        rowSelection: y,
                        selectionRows: Dt,
                        selectedInScope: Ae,
                        visibleColumns: c,
                        definitionsById: D,
                        columnStyle: Pt,
                        widths: j
                      }
                    ),
                    l && tt && !P && /* @__PURE__ */ m("div", { className: "mtx-sticky mtx-start-0 mtx-z-30 mtx-h-0", style: { top: I }, children: /* @__PURE__ */ m(
                      "div",
                      {
                        role: "status",
                        className: "mtx-absolute mtx-inset-x-0 mtx-flex mtx-items-center mtx-justify-center mtx-bg-gray-300/25 mtx-p-6 mtx-text-text-300",
                        style: { height: Math.max(0, oe - I) },
                        children: it
                      }
                    ) }),
                    (g.length > 0 || S.length > 0) && /* @__PURE__ */ N(
                      "div",
                      {
                        role: "rowgroup",
                        "data-pinned-row-group": "top",
                        ref: et,
                        className: "mtx-sticky mtx-z-20",
                        style: { top: a ? void 0 : I, position: a ? "relative" : "sticky" },
                        children: [
                          S.map((t, e) => z(t, `__summary_top_${e}`, e, void 0, "top")),
                          g.map((t) => z(t.original, t.id, t.index, t, "top"))
                        ]
                      }
                    ),
                    /* @__PURE__ */ m("div", { role: "rowgroup", ref: et, children: _ ? /* @__PURE__ */ m("div", { style: { height: K.getTotalSize(), position: "relative", width: Z, minWidth: "100%" }, children: Et.map((t) => {
                      const e = u[t.index];
                      return /* @__PURE__ */ m(
                        "div",
                        {
                          style: { position: "absolute", top: 0, width: "100%", transform: `translateY(${t.start - J}px)` },
                          children: z(e.original, e.id, X.get(e.original) ?? e.index, e)
                        },
                        e.id
                      );
                    }) }) : u.map((t) => z(t.original, t.id, X.get(t.original) ?? t.index, t)) }),
                    (p.length > 0 || k.length > 0) && /* @__PURE__ */ N(
                      "div",
                      {
                        ref: et,
                        role: "rowgroup",
                        "data-pinned-row-group": "bottom",
                        className: "mtx-sticky mtx-bottom-0 mtx-z-20",
                        style: { position: a ? "relative" : "sticky" },
                        children: [
                          p.map((t) => z(t.original, t.id, t.index, t, "bottom")),
                          k.map((t, e) => z(t, `__summary_bottom_${e}`, e, void 0, "bottom"))
                        ]
                      }
                    ),
                    (l && P || !l && !u.length && !g.length && !p.length) && /* @__PURE__ */ m(
                      "div",
                      {
                        role: "status",
                        style: tt ? { top: I } : void 0,
                        className: _t(
                          "mtx-flex mtx-items-center mtx-justify-center mtx-p-6 mtx-text-text-300",
                          l && "mtx-bg-gray-300/25",
                          !l && "mtx-sticky mtx-start-0",
                          tt && "mtx-absolute mtx-inset-x-0 mtx-bottom-0 mtx-z-30"
                        ),
                        children: l ? it : Wt
                      }
                    )
                  ]
                }
              )
            }
          ),
          O && !a && /* @__PURE__ */ m($e, { table: i, paginationPageSizeSelector: Jt, disabled: l })
        ]
      }
    )
  ] });
}
const Be = r.forwardRef(qe);
Be.displayName = "DataTableContent";
export {
  Be as DataTableContent
};
//# sourceMappingURL=datatablecontent.es.js.map
