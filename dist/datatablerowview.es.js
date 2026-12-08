import { jsxs as A, jsx as l } from "react/jsx-runtime";
import * as N from "react";
import { ChevronDown as de, ChevronRight as ce } from "@trsys-tech/matrix-icons";
import { cn as G } from "./utils.es.js";
import { IconButton as me } from "./iconbutton.es.js";
import { Checkbox as ge } from "./checkbox.es.js";
import { getCellValue as J, parseDateInputValue as ue, toDateInputValue as xe, setCellValue as pe } from "./datatablemodel.es.js";
import { dataTableInputClass as fe } from "./datatablestyles.es.js";
import { useDetailPresence as he, useDetailAnimation as ye } from "./usedetailpresence.es.js";
function Ne({ data: d, rowId: a, index: u, row: i, pinned: f, ...M }) {
  const {
    edit: m,
    editRef: Q,
    updateEdit: K,
    api: c,
    table: U,
    detailId: X,
    displayedIndices: T,
    rowSelection: j,
    rowHeight: Y,
    totalWidth: V,
    getRowClass: Z,
    rowClassRules: _,
    onRowClick: ee,
    showExpanders: h,
    expanderWidth: $,
    showCheckboxes: C,
    visibleColumns: w,
    definitionsById: te,
    activeCell: F,
    setFocusedCell: ae,
    columnStyle: ie,
    handleCellKeyDown: re,
    suppressClickEdit: le,
    editType: se,
    renderSubComponent: I,
    requestReveal: ne,
    reveal: H
  } = M, E = m?.rowId === a, g = i?.getIsSelected() ?? !1, k = !!I && !!i && i.getCanExpand(), s = k && i.getIsExpanded(), D = he(s, k), x = ye(s, D, !h);
  N.useLayoutEffect(() => {
    s && x.current && H(a, x.current);
  }, [s, D, a, x, H]);
  const oe = N.useCallback(
    (e) => {
      x.current = e, e && (e.inert = !s);
    },
    [s, x]
  ), W = `${X}-${a}`;
  return /* @__PURE__ */ A(N.Fragment, { children: [
    /* @__PURE__ */ A(
      "div",
      {
        role: "row",
        "aria-rowindex": (T.get(a) ?? u) + 2,
        "aria-selected": j && i ? g : void 0,
        "data-row-id": a,
        "data-pinned": f,
        "data-selected": g || void 0,
        className: G(
          "mtx-flex mtx-border-b mtx-border-gray-200 mtx-bg-gray-0 hover:mtx-bg-primary-25",
          g && "mtx-bg-primary-25 hover:mtx-bg-primary-50",
          f && "mtx-bg-gray-50",
          Z?.(d),
          ...Object.entries(_ ?? {}).filter(([, e]) => e(d)).map(([e]) => e)
        ),
        style: { height: Y, width: V, minWidth: "100%" },
        onClick: (e) => {
          const y = e.target, t = y.closest("[data-row-selection-cell]");
          y.closest("button,input,a,select,textarea,[data-row-action],[role=checkbox],[role=combobox]") || (i && j?.enableClickSelection && i.getCanSelect() && (i.getToggleSelectedHandler()({
            target: { checked: t || e.ctrlKey || e.metaKey ? !g : !0 },
            shiftKey: e.shiftKey,
            nativeEvent: e.nativeEvent
          }), !t && !e.ctrlKey && !e.metaKey && !e.shiftKey && U.setRowSelection({ [i.id]: !0 })), ee?.({ data: d, rowId: a, event: e, api: c }));
        },
        children: [
          h && /* @__PURE__ */ l(
            "div",
            {
              role: "gridcell",
              "data-row-expander-cell": "",
              className: "mtx-sticky mtx-start-0 mtx-z-10 mtx-flex mtx-shrink-0 mtx-items-center mtx-justify-center mtx-bg-inherit",
              style: { width: $ },
              children: k && /* @__PURE__ */ l(
                me,
                {
                  type: "button",
                  size: "sm",
                  "aria-label": `${s ? "Collapse" : "Expand"} row ${a}`,
                  "aria-expanded": s,
                  "aria-controls": s ? W : void 0,
                  onClick: () => {
                    !s && !f && ne(a), i.getToggleExpandedHandler()();
                  },
                  children: s ? /* @__PURE__ */ l(de, { "aria-hidden": "true" }) : /* @__PURE__ */ l(ce, { "aria-hidden": "true", className: "rtl:mtx-rotate-180" })
                }
              )
            }
          ),
          C && /* @__PURE__ */ l(
            "div",
            {
              role: "gridcell",
              "data-row-selection-cell": "",
              className: "mtx-sticky mtx-start-0 mtx-z-10 mtx-flex mtx-shrink-0 mtx-items-center mtx-justify-center mtx-bg-inherit",
              style: { width: 44, insetInlineStart: $ },
              children: i && /* @__PURE__ */ l(
                ge,
                {
                  "aria-label": `Select row ${a}`,
                  checked: g,
                  disabled: !i.getCanSelect(),
                  onClick: (e) => i.getToggleSelectedHandler()({ target: { checked: !g }, shiftKey: e.shiftKey, nativeEvent: e.nativeEvent })
                }
              )
            }
          ),
          w.map((e, y) => {
            const t = te.get(e.id), n = J(E ? m.draft : d, t, u), R = !!E && (!m.columnId || m.columnId === e.id) && (typeof t.editable == "function" ? t.editable(d) : t.editable) && (!!t.field || !!t.valueSetter), b = {
              data: d,
              value: n,
              rowId: a,
              rowIndex: u,
              columnId: e.id,
              api: c,
              isEditing: !!E,
              pinned: f
            }, z = t.cellRenderer, O = t.cellEditor && typeof t.cellEditor != "string" ? t.cellEditor : void 0, P = typeof t.cellEditor == "string" ? t.cellEditor : t.cellDataType === "number" ? "number" : t.cellDataType === "date" ? "date" : "text", B = t.cellEditor === "number" || t.cellDataType === "number", L = P === "date" || !B && n instanceof Date, q = (r) => {
              const o = Q.current;
              if (o)
                try {
                  const p = t.valueParser ? t.valueParser({ data: o.draft, oldValue: J(o.original, t, u), newValue: r }) : r, v = pe(o.draft, t, p), S = { ...o.parseErrors };
                  delete S[e.id], K({
                    ...o,
                    draft: v,
                    changes: { ...o.changes, [e.id]: p },
                    parseErrors: S,
                    errors: Object.values(S)
                  });
                } catch (p) {
                  const v = { ...o.parseErrors, [e.id]: p instanceof Error ? p.message : "Invalid value" };
                  K({ ...o, parseErrors: v, errors: Object.values(v) });
                }
            };
            return /* @__PURE__ */ l(
              "div",
              {
                role: "gridcell",
                tabIndex: F.rowId === a && F.columnId === e.id ? 0 : -1,
                "aria-colindex": y + 1 + (C ? 1 : 0) + (h ? 1 : 0),
                "data-column-id": e.id,
                "data-row-id": a,
                "data-editing": R || void 0,
                "data-row-action": t.suppressRowClick || e.id === "actions" || e.id === "action" ? "" : void 0,
                "aria-readonly": !t.editable || !i,
                "aria-invalid": R && m.errors.length > 0 || void 0,
                className: G(
                  "mtx-flex mtx-min-w-0 mtx-items-center mtx-overflow-hidden mtx-px-3 focus:mtx-outline-none focus:mtx-ring-1 focus:mtx-ring-inset focus:mtx-ring-primary",
                  t.align === "end" && "mtx-justify-end",
                  typeof t.cellClass == "function" ? t.cellClass(b) : t.cellClass
                ),
                style: ie(e),
                onFocus: () => ae((r) => r?.rowId === a && r.columnId === e.id ? r : { rowId: a, columnId: e.id }),
                onKeyDown: (r) => {
                  t.onKeyDown?.(r, b), i && re(r, i, e);
                },
                onDoubleClick: (r) => {
                  i && !le && !r.target.closest("button,a,input,select,[data-row-action]") && (se === "fullRow" ? c.startEditingRow(a) : c.startEditingCell({ rowId: a, columnId: e.id }));
                },
                children: R ? O ? /* @__PURE__ */ l(
                  O,
                  {
                    ...b,
                    errors: m.errors,
                    onValueChange: q,
                    commit: () => c.stopEditing(),
                    cancel: () => c.stopEditing(!0)
                  }
                ) : /* @__PURE__ */ l(
                  "input",
                  {
                    "aria-label": `Edit ${typeof t.headerName == "string" ? t.headerName : e.id}`,
                    className: fe,
                    type: P,
                    value: L ? xe(n) : n == null ? "" : String(n),
                    onChange: (r) => q(
                      B ? r.target.value === "" ? null : Number(r.target.value) : L ? ue(r.target.value, n, t.cellDataType) : r.target.value
                    )
                  }
                ) : z ? /* @__PURE__ */ l(z, { ...b }) : t.valueFormatter ? t.valueFormatter({ data: d, value: n }) : /* @__PURE__ */ l("span", { className: "mtx-truncate", children: n instanceof Date ? n.toLocaleDateString() : String(n ?? "") })
              },
              e.id
            );
          })
        ]
      }
    ),
    D && i && /* @__PURE__ */ l(
      "div",
      {
        role: "row",
        ref: oe,
        "aria-hidden": !s || void 0,
        "aria-rowindex": (T.get(a) ?? u) + 3,
        "data-expanded-row-id": a,
        className: "mtx-bg-gray-50",
        style: { width: V, minWidth: "100%" },
        children: /* @__PURE__ */ l(
          "div",
          {
            role: "gridcell",
            id: W,
            className: "mtx-flow-root mtx-min-h-0",
            "aria-colspan": w.length + (C ? 1 : 0) + (h ? 1 : 0),
            children: /* @__PURE__ */ l("div", { className: "mtx-border-b mtx-border-gray-200", children: I?.({ row: i, api: c }) })
          }
        )
      }
    )
  ] }, a);
}
export {
  Ne as DataTableRowView
};
//# sourceMappingURL=datatablerowview.es.js.map
