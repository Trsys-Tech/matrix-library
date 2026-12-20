import { jsxs as f, jsx as t } from "react/jsx-runtime";
import o, { useRef as z, useMemo as _ } from "react";
import { XMark as ie, Refresh as se, ChevronDown as de, Plus as me, Check as ce } from "@trsys-tech/matrix-icons";
import { cn as h } from "./utils.es.js";
import { Button as xe } from "./button.es.js";
import { Popover as ue, PopoverTrigger as pe, PopoverContent as be } from "./popover.es.js";
import { Command as fe, CommandInput as he, CommandList as ge, CommandEmpty as ye, CommandItem as B, CommandGroup as ve } from "./command.es.js";
const M = (s) => "keyword" in s ? s.keyword : s.label, g = (s) => s.trim().toLocaleLowerCase();
function Ce(s, u) {
  const {
    onValueChange: l,
    onKeyDown: q,
    options: w,
    value: r,
    className: G,
    clearable: U = !1,
    closeOnSelect: m = !0,
    loading: n,
    loadError: a,
    loadErrorText: E = "Unable to load options.",
    onRetry: i,
    retryText: k = "Retry",
    disabled: y,
    placeholder: N = "Select an option",
    searchText: X = "Search...",
    noResultsText: H = "No results found",
    loadingText: I = "Loading...",
    emptyOptionsText: J = "No Items",
    showSearchInput: O = !0,
    addOptionOnSearchNotFound: S = !1,
    modalPopover: Q,
    extraContent: W,
    ...A
  } = s, [P, K] = o.useState(!1), V = z(null), Y = o.useCallback(
    (e) => {
      if (V.current = e, typeof u == "function") return u(e);
      u && (u.current = e);
    },
    [u]
  ), R = z(null), [F, v] = o.useState(""), [j, Z] = o.useState([]), c = _(
    () => [...w, ...j.filter((e) => !w.some((x) => x.value === e.value))],
    [w, j]
  ), p = F.trim(), L = g(p), b = !!p && !c.some(
    (e) => g(String(e.value)) === L || g(M(e)) === L
  );
  a && P && (K(!1), v(""));
  const d = o.useCallback(
    (e) => {
      e && a || (K(e), e || v(""));
    },
    [a]
  ), T = o.useCallback(() => {
    if (!b) return;
    const e = { label: p, value: p };
    Z((x) => [...x, e]), l?.(e.value), v(""), m && d(!1);
  }, [b, p, l, m, d]), $ = o.useCallback(
    (e) => {
      if (e.key === "Enter" && S && b) {
        if (e.nativeEvent.isComposing || e.keyCode === 229 || R.current?.querySelector('[cmdk-item][aria-selected="true"]:not([aria-disabled="true"])')) return;
        e.preventDefault(), e.stopPropagation(), T();
      } else e.key === "Backspace" && !e.currentTarget.value && (l?.(r), m && d(!1));
    },
    [l, m, r, S, b, T, d]
  ), ee = o.useCallback(
    (e) => {
      l?.(e), m && d(!1);
    },
    [l, m, d]
  ), te = o.useCallback(
    (e) => {
      e.stopPropagation(), l?.(void 0);
    },
    [l]
  ), ae = o.useCallback((e, x, le = [""]) => g(le.join("")).includes(g(x)) ? 1 : 0, []), re = o.useCallback(
    (e) => {
      O || (e.preventDefault(), R.current?.focus());
    },
    [O]
  ), C = r === void 0 || r === "", oe = _(() => C && n ? I : C ? N : c.find((e) => e.value === r)?.label || N, [C, r, c, N, n, I]), ne = a && n, D = a && i && !(y || n);
  return /* @__PURE__ */ f(ue, { open: P, onOpenChange: d, modal: Q, children: [
    /* @__PURE__ */ t(pe, { asChild: !0, children: /* @__PURE__ */ f(
      xe,
      {
        ref: Y,
        variant: "text",
        role: "combobox",
        type: "button",
        "aria-expanded": P,
        className: h(
          "mtx-group mtx-flex mtx-h-8 mtx-w-full mtx-items-center mtx-justify-between mtx-whitespace-nowrap mtx-overflow-hidden mtx-rounded-sm mtx-border mtx-border-input mtx-bg-transparent mtx-px-3 mtx-py-1.5 mtx-text-xs mtx-ring-offset-background data-[placeholder]:mtx-text-muted-foreground hover:mtx-border hover:mtx-border-primary hover:mtx-bg-transparent focus:mtx-border focus:mtx-border-primary focus:mtx-outline-none focus:mtx-ring focus:mtx-ring-primary-100 disabled:mtx-cursor-not-allowed disabled:mtx-bg-gray-100 disabled:mtx-text-text-300 disabled:mtx-border-gray-100 [&_svg]:disabled:mtx-text-text-300",
          "aria-disabled:mtx-cursor-not-allowed aria-disabled:mtx-bg-gray-100 aria-disabled:mtx-text-text-300 aria-disabled:mtx-border-gray-100 aria-disabled:hover:mtx-bg-gray-100 aria-disabled:hover:mtx-border-gray-100",
          G
        ),
        "data-value": r,
        "data-placeholder": C ? "" : void 0,
        loading: n && !a,
        disabled: y,
        "aria-busy": n || void 0,
        "aria-description": D ? k : void 0,
        onKeyDown: (e) => {
          q?.(e), !(e.defaultPrevented || !a || y) && i && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), D && !e.repeat && i());
        },
        endIcon: a ? /* @__PURE__ */ t(
          "span",
          {
            title: i ? k : void 0,
            className: "mtx-inline-flex mtx-shrink-0",
            onClick: (e) => {
              i && (e.stopPropagation(), D && i());
            },
            children: /* @__PURE__ */ t(
              se,
              {
                className: h(
                  "mtx-size-5 !mtx-text-danger group-disabled:!mtx-text-text-300 group-aria-disabled:!mtx-text-text-300",
                  n && "mtx-animate-spin"
                ),
                "aria-hidden": "true"
              }
            )
          }
        ) : /* @__PURE__ */ t(
          de,
          {
            role: "button",
            "aria-label": "Expand dropdown",
            className: "!mtx-h-4.5 !mtx-w-4.5 mtx-cursor-pointer group-data-[state=open]:mtx-rotate-180 mtx-transition-transform mtx-ms-auto"
          }
        ),
        ...A,
        "aria-disabled": ne || A["aria-disabled"],
        children: [
          /* @__PURE__ */ t("span", { className: "mtx-text-start mtx-text-ellipsis mtx-whitespace-nowrap mtx-overflow-hidden mtx-flex-1 mtx-max-w-[calc(100%-24px)]", children: a ? /* @__PURE__ */ t("span", { className: h("mtx-text-danger group-disabled:mtx-text-text-300 group-aria-disabled:mtx-text-text-300"), children: E }) : oe }),
          !a && U && r !== void 0 && r !== null ? /* @__PURE__ */ t(
            "span",
            {
              onClick: te,
              className: "mtx-p-0 mtx-rounded-sm mtx-text-xs mtx-font-normal mtx-transition-colors focus-visible:mtx-outline-none disabled:mtx-pointer-events-none disabled:mtx-bg-muted disabled:mtx-text-text-300 mtx-text-primary hover:mtx-bg-primary-50 focus:mtx-bg-transparent focus:mtx-ring active:mtx-bg-primary-50 active:mtx-text-primary-700 [&>svg]:mtx-h-4.5 [&>svg]:mtx-w-4.5",
              role: "button",
              "aria-label": "Clear selection",
              children: /* @__PURE__ */ t(ie, {})
            }
          ) : null
        ]
      }
    ) }),
    a && /* @__PURE__ */ t("span", { role: "alert", className: "mtx-sr-only", children: E }),
    a && i && !y && /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mtx-sr-only",
        tabIndex: -1,
        disabled: n,
        onClick: () => {
          V.current?.focus(), i();
        },
        children: k
      }
    ),
    /* @__PURE__ */ t(be, { className: h("mtx-w-auto mtx-p-0", a && "!mtx-hidden"), align: "start", onOpenAutoFocus: re, children: /* @__PURE__ */ f(
      fe,
      {
        className: "mtx-w-[--radix-popper-anchor-width] focus-visible:mtx-outline-none",
        filter: ae,
        defaultValue: r != null ? String(r) : void 0,
        ref: R,
        children: [
          O && /* @__PURE__ */ t(
            he,
            {
              placeholder: X,
              onKeyDown: $,
              value: F,
              onValueChange: v,
              endAdornment: S && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  "aria-label": "Add option",
                  disabled: !b,
                  onClick: T,
                  onKeyDown: (e) => {
                    e.key === "Enter" && e.stopPropagation();
                  },
                  className: "mtx-shrink-0 mtx-text-primary disabled:mtx-opacity-50",
                  children: /* @__PURE__ */ t(me, { className: "mtx-h-4 mtx-w-4", "aria-hidden": "true" })
                }
              )
            }
          ),
          W,
          /* @__PURE__ */ f(ge, { children: [
            !n && (!a || c.length > 0) && /* @__PURE__ */ t(ye, { children: H }),
            !n && !a && !c.length ? /* @__PURE__ */ t(B, { value: "8fdcaeb67c8ad943c80fe54c3b1059b700d9254389a38a4a1fc39a6eee7564623", disabled: !0, children: J }) : null,
            /* @__PURE__ */ t(ve, { children: c.map((e) => /* @__PURE__ */ f(
              B,
              {
                value: e.value,
                keywords: [M(e)],
                onSelect: ee,
                children: [
                  e.label,
                  /* @__PURE__ */ t(ce, { className: h("mtx-ml-auto", r === e.value ? "mtx-opacity-100" : "mtx-opacity-0") })
                ]
              },
              String(e.value)
            )) })
          ] })
        ]
      }
    ) })
  ] });
}
const we = o.forwardRef(Ce);
we.displayName = "Combobox";
export {
  we as Combobox
};
//# sourceMappingURL=combobox.es.js.map
