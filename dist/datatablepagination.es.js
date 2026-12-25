import { jsxs as r, jsx as t } from "react/jsx-runtime";
import * as u from "react";
import { ChevronLeftEnd as N, ChevronLeft as R, ChevronRight as z, ChevronRightEnd as L } from "@trsys-tech/matrix-icons";
import { Select as M, SelectTrigger as k, SelectValue as B, SelectContent as I, SelectItem as O } from "./select.es.js";
import { Button as c } from "./button.es.js";
import { cn as j } from "./utils.es.js";
function D({
  table: e,
  paginationPageSizeSelector: P,
  disabled: n,
  label: x = "Rows per page:"
}) {
  const h = u.useRef(null), [f, C] = u.useState(!1), [s, S] = u.useState(), { pageIndex: g, pageSize: l } = e.state.pagination, i = e.options.manualPagination ? e.options.rowCount : e.getRowCount(), d = e.getPageCount(), p = g === 0 ? 0 : g * l, v = i !== void 0 && p < i;
  n && f && C(!1);
  const y = (a) => {
    if (a) {
      const o = h.current;
      if (n || !o) return;
      const m = o.closest('dialog:modal, [role="dialog"], [role="alertdialog"]');
      S({
        portalContainer: m,
        collisionBoundary: m && getComputedStyle(m).overflow !== "visible" ? m : void 0,
        direction: getComputedStyle(o).direction === "rtl" ? "rtl" : "ltr"
      });
    }
    C(a);
  }, w = (a) => {
    n || e.setPageSize(Number(a));
  };
  return /* @__PURE__ */ r(
    "div",
    {
      "data-print-hidden": "",
      className: j(
        "mtx-flex mtx-shrink-0 mtx-flex-wrap mtx-items-center mtx-gap-x-3 mtx-gap-y-2 mtx-border-t mtx-border-gray-200 mtx-p-2",
        n && "mtx-opacity-60"
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "mtx-flex mtx-items-center mtx-gap-2", children: [
          /* @__PURE__ */ t("span", { dir: "auto", children: x }),
          /* @__PURE__ */ r(
            M,
            {
              value: String(l),
              onValueChange: w,
              open: f,
              onOpenChange: y,
              disabled: n,
              dir: s?.direction,
              children: [
                /* @__PURE__ */ t(k, { ref: h, "aria-label": x, className: "mtx-w-auto mtx-min-w-16 mtx-gap-2", style: { direction: "inherit" }, children: /* @__PURE__ */ t(B, {}) }),
                /* @__PURE__ */ t(
                  I,
                  {
                    portalContainer: s?.portalContainer,
                    collisionBoundary: s?.collisionBoundary,
                    collisionPadding: s?.collisionBoundary ? 8 : void 0,
                    children: Array.from(/* @__PURE__ */ new Set([...P, l])).sort((a, o) => a - o).map((a) => /* @__PURE__ */ t(O, { value: String(a), children: a }, a))
                  }
                )
              ]
            }
          )
        ] }),
        i !== void 0 && /* @__PURE__ */ r("span", { dir: "auto", children: [
          v ? p + 1 : 0,
          " to ",
          v ? Math.min(p + l, i) : 0,
          " of ",
          i
        ] }),
        /* @__PURE__ */ r("div", { className: "mtx-flex mtx-flex-wrap mtx-items-center mtx-gap-2", children: [
          /* @__PURE__ */ t(
            c,
            {
              type: "button",
              variant: "text",
              size: "sm",
              "aria-label": "First page",
              disabled: n || !e.getCanPreviousPage(),
              onClick: () => e.setPageIndex(0),
              children: /* @__PURE__ */ t(N, { "aria-hidden": "true", className: "rtl:mtx-rotate-180" })
            }
          ),
          /* @__PURE__ */ t(
            c,
            {
              type: "button",
              variant: "text",
              size: "sm",
              "aria-label": "Previous page",
              disabled: n || !e.getCanPreviousPage(),
              onClick: () => e.previousPage(),
              children: /* @__PURE__ */ t(R, { "aria-hidden": "true", className: "rtl:mtx-rotate-180" })
            }
          ),
          /* @__PURE__ */ r("span", { className: "mtx-whitespace-nowrap", children: [
            "Page ",
            g + 1,
            Number.isFinite(d) && d >= 0 ? ` of ${Math.max(1, d)}` : null
          ] }),
          /* @__PURE__ */ t(
            c,
            {
              type: "button",
              variant: "text",
              size: "sm",
              "aria-label": "Next page",
              disabled: n || !e.getCanNextPage(),
              onClick: () => e.nextPage(),
              children: /* @__PURE__ */ t(z, { "aria-hidden": "true", className: "rtl:mtx-rotate-180" })
            }
          ),
          /* @__PURE__ */ t(
            c,
            {
              type: "button",
              variant: "text",
              size: "sm",
              "aria-label": "Last page",
              disabled: n || !e.getCanLastPage(),
              onClick: () => e.lastPage(),
              children: /* @__PURE__ */ t(L, { "aria-hidden": "true", className: "rtl:mtx-rotate-180" })
            }
          )
        ] })
      ]
    }
  );
}
export {
  D as DataTablePagination
};
//# sourceMappingURL=datatablepagination.es.js.map
