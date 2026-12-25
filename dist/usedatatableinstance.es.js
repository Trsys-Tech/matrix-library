import * as a from "react";
import { useTable as W, functionalUpdate as u, makeStateUpdater as X } from "@tanstack/react-table";
import { dataTableFeatures as Y } from "./datatablefeatures.es.js";
import { getColumnId as r, getFlexSizes as Z, matchesFilter as $, filterType as O, getCellValue as ee } from "./datatablemodel.es.js";
const L = [];
function ae({
  rowData: C,
  columnDefs: V,
  defaultColDef: x,
  getRowId: M,
  paginationPageSize: p,
  tableOptions: t,
  externalFilter: S,
  rowSelection: b,
  pagination: P,
  serverPagination: m,
  renderSubComponent: q,
  getRowCanExpand: B,
  onQuickFilterTextChange: H,
  patches: w,
  alignment: s,
  isPrinting: R,
  viewportWidth: _,
  selectionWidth: G,
  searchText: I,
  setSearch: N
}) {
  const [U, j] = a.useState(t?.initialState?.columnSizing ?? {}), [T, D] = a.useState({}), [E, Q] = a.useState(t?.initialState?.columnFilters ?? []), g = a.useCallback(
    (e, i) => String(M?.(e, i) ?? e?.id ?? i),
    [M]
  ), l = a.useMemo(() => {
    const e = V.map((n) => ({ ...x, ...n })), i = e.map(r);
    if (new Set(i).size !== i.length) throw new Error("DataTable column ids must be unique.");
    return e;
  }, [V, x]), h = a.useMemo(() => new Map(l.map((e) => [r(e), e])), [l]), A = a.useMemo(() => {
    const e = (C ?? L).map((i, n) => [g(i, n), i]);
    if (new Set(e.map(([i]) => i)).size !== e.length) throw new Error("DataTable row ids must be unique.");
    return new Map(e);
  }, [C, g]), f = a.useMemo(
    () => (C ?? L).map((e, i) => {
      const n = w[g(e, i)];
      return n?.source === e ? n.data : e;
    }),
    [C, w, g]
  ), d = a.useMemo(() => new Map(f.map((e, i) => [e, i])), [f]), F = a.useMemo(
    () => ({
      columnVisibility: Object.fromEntries(l.filter((e) => e.hide).map((e) => [r(e), !1])),
      columnPinning: {
        start: l.filter((e) => e.pinned === "left" || e.pinned === "start").map(r),
        end: l.filter((e) => e.pinned === "right" || e.pinned === "end").map(r)
      },
      pagination: { pageIndex: 0, pageSize: p },
      ...t?.initialState
    }),
    [l, p, t?.initialState]
  ), J = a.useMemo(
    () => [
      ...(t?.state?.columnFilters ?? E).filter((e) => e.id !== "__external"),
      ...S ? [{ id: "__external", value: S }] : []
    ],
    [t?.state?.columnFilters, E, S]
  ), y = a.useMemo(
    () => ({
      ...F.columnVisibility,
      ...T,
      ...s?.state.columnVisibility,
      ...t?.state?.columnVisibility,
      __external: !1
    }),
    [F.columnVisibility, T, s?.state.columnVisibility, t?.state?.columnVisibility]
  ), z = t?.state?.columnSizing ?? s?.state.columnSizing ?? U, k = a.useMemo(
    () => Z(
      l.filter((e) => y[r(e)] !== !1 && (!R || !e.hideInPrint)),
      Math.max(0, _ - G),
      z
    ),
    [l, y, R, _, G, z]
  ), K = a.useMemo(
    () => [
      ...l.map((e) => ({
        id: r(e),
        header: typeof e.headerName == "string" ? e.headerName : r(e),
        accessorFn: (i, n) => ee(i, e, d.get(i) ?? n),
        size: k[r(e)] ?? e.width ?? 150,
        minSize: e.minWidth ?? 40,
        maxSize: e.maxWidth,
        enableSorting: e.sortable !== !1 && (!!e.field || !!e.valueGetter),
        enableColumnFilter: !!e.filter,
        enableGlobalFilter: !!e.field || !!e.valueGetter,
        enableResizing: e.resizable !== !1,
        enableHiding: !1,
        enablePinning: !1,
        sortFn: e.cellDataType === "number" ? "basic" : e.cellDataType === "date" ? "datetime" : "alphanumeric",
        filterFn: (i, n, c) => $(i.getValue(n), c, O(e)),
        ...e.tableOptions
      })),
      {
        id: "__external",
        enableHiding: !1,
        enablePinning: !1,
        accessorFn: () => !0,
        enableGlobalFilter: !1,
        enableSorting: !1,
        filterFn: (e, i, n) => n(e.original)
      }
    ],
    [l, d, k]
  ), o = W({
    columnResizeMode: "onChange",
    sortDescFirst: !1,
    keepPinnedRows: !0,
    enableRowSelection: (e) => !!b && (b.isRowSelectable?.(e.original) ?? !0),
    enableMultiRowSelection: b?.mode === "multiRow",
    enableSubRowSelection: !1,
    getColumnCanGlobalFilter: (e) => {
      const i = h.get(e.id);
      return !!i && (!!i.field || !!i.valueGetter);
    },
    globalFilterFn: (e, i, n) => {
      const c = h.get(i), v = e.getValue(i);
      return String(c?.getQuickFilterText?.({ data: e.original, value: v }) ?? v ?? "").toLocaleLowerCase().includes(String(n).toLocaleLowerCase());
    },
    ...t,
    manualPagination: !!m || !P,
    rowCount: m?.rowCount,
    pageCount: m?.pageCount,
    onPaginationChange: (e) => {
      m ? m.onChange(u(e, o.atoms.pagination.get())) : (t?.onPaginationChange ?? X("pagination", o))(e);
    },
    getRowCanExpand: (e) => !!q && t?.enableExpanding !== !1 && (B?.(e) ?? t?.getRowCanExpand?.(e) ?? !0),
    features: Y,
    columns: K,
    data: f,
    getRowId: (e, i) => g(e, d.get(e) ?? i),
    initialState: F,
    state: {
      ...s?.state,
      ...t?.state,
      ...m && { pagination: m.state },
      columnSizing: z,
      columnVisibility: y,
      columnFilters: J,
      globalFilter: I
    },
    onColumnSizingChange: (e) => {
      const i = u(e, o.atoms.columnSizing.get());
      j(i), t?.onColumnSizingChange?.(e);
    },
    onColumnVisibilityChange: (e) => {
      const i = u(e, o.atoms.columnVisibility.get());
      D(i), t?.onColumnVisibilityChange?.(e);
    },
    onColumnFiltersChange: (e) => {
      const i = (n) => u(e, n).filter((c) => c.id !== "__external");
      t?.state?.columnFilters === void 0 && Q(i), t?.onColumnFiltersChange?.(i);
    },
    onGlobalFilterChange: (e) => {
      const i = u(e, I);
      N(i), H?.(i), t?.onGlobalFilterChange?.(e);
    },
    ...s ? {
      onColumnSizingChange: (e) => {
        const i = u(e, o.atoms.columnSizing.get());
        s.setState((n) => ({ ...n, columnSizing: i })), t?.onColumnSizingChange?.(e);
      },
      onColumnOrderChange: (e) => {
        const i = u(e, o.atoms.columnOrder.get());
        s.setState((n) => ({ ...n, columnOrder: i })), t?.onColumnOrderChange?.(e);
      },
      onColumnPinningChange: (e) => {
        const i = u(e, o.atoms.columnPinning.get());
        s.setState((n) => ({ ...n, columnPinning: i })), t?.onColumnPinningChange?.(e);
      },
      onColumnVisibilityChange: (e) => {
        const i = u(e, o.atoms.columnVisibility.get());
        s.setState((n) => ({ ...n, columnVisibility: i })), t?.onColumnVisibilityChange?.(e);
      }
    } : {}
  });
  return { table: o, definitionsById: h, sourcesById: A, data: f, rowIndices: d, resolveId: g };
}
export {
  ae as useDataTableInstance
};
//# sourceMappingURL=usedatatableinstance.es.js.map
