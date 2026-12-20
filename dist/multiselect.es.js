import { jsxs as l, jsx as e, Fragment as _ } from "react/jsx-runtime";
import * as a from "react";
import { tv as dt } from "tailwind-variants";
import { XMark as $, CircleXmark as pt, Refresh as ut, ChevronDown as ft, Plus as bt, Check as G } from "@trsys-tech/matrix-icons";
import { cn as u } from "./utils.es.js";
import { Status as U } from "./status.es.js";
import { Button as ht } from "./button.es.js";
import { Separator as gt } from "./separator.es.js";
import { Popover as yt, PopoverTrigger as wt, PopoverContent as vt } from "./popover.es.js";
import { Command as kt, CommandInput as Nt, CommandList as St, CommandEmpty as Ct, CommandGroup as Pt, CommandItem as q } from "./command.es.js";
const H = dt({
  base: "mtx-flex mtx-gap-1 mtx-items-center mtx-py-0.5 mtx-px-2 mtx-rounded-xl",
  variants: {
    variant: {
      default: "mtx-border-none mtx-shadow-none mtx-bg-primary-50 mtx-text-primary hover:mtx-bg-primary-50",
      secondary: "mtx-border-foreground/10 mtx-bg-secondary mtx-text-secondary-foreground hover:mtx-bg-secondary/80",
      destructive: "mtx-border-transparent mtx-bg-destructive mtx-text-destructive-foreground hover:mtx-bg-destructive/80",
      inverted: "mtx-inverted"
    }
  },
  defaultVariants: {
    variant: "default"
  }
}), Mt = ({
  options: I,
  onValueChange: n,
  onKeyDown: J,
  value: j,
  variant: D,
  disabled: h,
  defaultValue: Q = [],
  placeholder: T = "Select options",
  maxCount: g = 3,
  modalPopover: Y = !1,
  // asChild = false,
  className: Z,
  moreText: F = "more",
  selectAllText: E = "Select All",
  noResultsText: tt = "No results found.",
  searchText: et = "Search...",
  addOptionOnSearchNotFound: y = !1,
  showSelectAll: rt = !0,
  loading: o,
  loadError: s,
  loadErrorText: z = "Unable to load options.",
  onRetry: d,
  retryText: C = "Retry",
  loadingText: k = "Loading...",
  ...N
}, w) => {
  const K = a.useRef(null), at = a.useCallback(
    (t) => {
      if (K.current = t, typeof w == "function") return w(t);
      w && (w.current = t);
    },
    [w]
  ), i = j !== void 0, [st, f] = a.useState(Q), r = i ? j : st, [O, v] = a.useState(!1), S = a.useRef(null), [p, R] = a.useState(""), [mt, B] = a.useState(!1), [L, V] = a.useState(/* @__PURE__ */ new Map()), W = a.useMemo(() => new Map(I.map((t) => [t.value, t])), [I]), c = a.useMemo(() => {
    const t = new Map(W);
    return L.forEach((m, x) => {
      t.has(x) || t.set(x, m);
    }), t;
  }, [L, W]), b = !!p && !c.has(p), P = a.useCallback(() => {
    if (!b) return;
    const t = { value: p, label: p };
    V((x) => new Map(x).set(t.value, t));
    const m = [...r, t.value];
    i || f(m), n(m), R("");
  }, [b, p, r, i, n]), it = a.useCallback(
    (t) => {
      if (t.key === "Enter" && y && (b || !p))
        t.preventDefault(), t.stopPropagation(), b && P();
      else if (t.key === "Enter")
        v(!0);
      else if (t.key === "Backspace" && !t.currentTarget.value) {
        const m = [...r];
        m.pop(), i || f(m), n(m);
      }
    },
    [y, b, P, n, r, i, p]
  ), X = a.useCallback(
    (t) => {
      const m = r.includes(t) ? r.filter((x) => x !== t) : [...r, t];
      i || f(m), n(m);
    },
    [n, r, i]
  ), M = a.useCallback(() => {
    i || f([]), n([]), y && V(/* @__PURE__ */ new Map());
  }, [n, y, i]);
  s && O && v(!1);
  const nt = a.useCallback(() => {
    s || v((t) => !t);
  }, [s]), lt = a.useCallback(() => {
    const t = r.slice(0, g);
    i || f(t), n(t);
  }, [g, r, n, i]), ot = a.useCallback(() => {
    if (r.length === c.size)
      M();
    else {
      const t = Array.from(c.keys());
      i || f(t), n(t);
    }
  }, [M, n, c, r.length, i]);
  a.useLayoutEffect(() => {
    S.current && (S?.current?.firstChild?.offsetTop < S?.current?.lastChild?.offsetTop ? B(!0) : B(!1));
  }, [r, s]);
  const ct = s && o, A = s && d && !(h || o);
  return /* @__PURE__ */ l(yt, { open: O, onOpenChange: (t) => v(t && !s), modal: Y, children: [
    /* @__PURE__ */ e(wt, { asChild: !0, children: /* @__PURE__ */ e(
      ht,
      {
        ref: at,
        variant: "text",
        loading: o && !s,
        disabled: h,
        "aria-busy": o || void 0,
        type: "button",
        ...N,
        onClick: nt,
        "aria-disabled": ct || N["aria-disabled"],
        "aria-description": A ? [N["aria-description"], C].filter(Boolean).join(" ") : N["aria-description"],
        onKeyDown: (t) => {
          J?.(t), !(t.defaultPrevented || !s || h) && d && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), A && !t.repeat && d());
        },
        className: u(
          "mtx-group mtx-flex mtx-max-h-14 mtx-h-8 mtx-w-full mtx-items-center mtx-justify-between mtx-whitespace-nowrap mtx-rounded-sm mtx-border mtx-border-input mtx-bg-transparent mtx-px-3 mtx-py-1.5 mtx-text-sm mtx-ring-offset-background data-[placeholder]:mtx-text-muted-foreground hover:mtx-border hover:mtx-border-primary hover:mtx-bg-transparent focus:mtx-border focus:mtx-border-primary focus:mtx-outline-none focus:mtx-ring focus:mtx-ring-primary-100 disabled:mtx-cursor-not-allowed disabled:mtx-bg-gray-100 disabled:mtx-text-text-300 disabled:mtx-border-gray-100 [&>span]:mtx-line-clamp-1 [&_svg]:disabled:mtx-text-text-300",
          "aria-disabled:mtx-cursor-not-allowed aria-disabled:mtx-bg-gray-100 aria-disabled:mtx-text-text-300 aria-disabled:mtx-border-gray-100 aria-disabled:hover:mtx-bg-gray-100 aria-disabled:hover:mtx-border-gray-100",
          !s && mt && "mtx-h-auto mtx-max-h-fit",
          Z
        ),
        "data-placeholder": r.length ? void 0 : "",
        endIcon: s ? /* @__PURE__ */ e(
          "span",
          {
            title: d ? C : void 0,
            className: "mtx-inline-flex mtx-shrink-0",
            onClick: (t) => {
              d && (t.stopPropagation(), A && d());
            },
            children: /* @__PURE__ */ e(
              ut,
              {
                className: u(
                  "mtx-size-5 !mtx-text-danger group-disabled:!mtx-text-text-300 group-aria-disabled:!mtx-text-text-300",
                  o && "mtx-animate-spin"
                ),
                "aria-hidden": "true"
              }
            )
          }
        ) : /* @__PURE__ */ e(
          ft,
          {
            role: "button",
            "aria-label": "Expand dropdown",
            className: "!mtx-h-4.5 !mtx-w-4.5 mtx-cursor-pointer group-data-[state=open]:mtx-rotate-180 mtx-transition-transform"
          }
        ),
        children: s ? /* @__PURE__ */ e("span", { className: "mtx-truncate mtx-text-xs mtx-text-danger group-disabled:mtx-text-text-300 group-aria-disabled:mtx-text-text-300", children: z }) : /* @__PURE__ */ e(_, { children: r.length > 0 ? /* @__PURE__ */ l("div", { className: "mtx-flex mtx-justify-between mtx-items-center mtx-w-full", children: [
          /* @__PURE__ */ l("div", { className: "mtx-flex mtx-flex-wrap mtx-items-center mtx-gap-2", ref: S, children: [
            r.slice(0, g).map((t) => {
              const m = c.get(t), x = m?.icon;
              return /* @__PURE__ */ l(U, { className: u(H({ variant: D }), { "text-gray-400 bg-gray-200": h || o }), children: [
                /* @__PURE__ */ e(
                  $,
                  {
                    className: "mtx-h-4 mtx-w-4 mtx-cursor-pointer",
                    onClick: (xt) => {
                      xt.stopPropagation(), X(t);
                    }
                  }
                ),
                x && /* @__PURE__ */ e(x, { className: "mtx-h-4 mtx-w-4 mtx-mr-2" }),
                m?.label
              ] }, t);
            }),
            r.length > g && /* @__PURE__ */ l(U, { className: u(H({ variant: D })), children: [
              `+ ${r.length - g} ${F}`,
              /* @__PURE__ */ e(
                pt,
                {
                  role: "button",
                  className: "mtx-ml-2 mtx-h-4.5 mtx-w-4.5 mtx-cursor-pointer",
                  onClick: (t) => {
                    t.stopPropagation(), lt();
                  }
                }
              )
            ] }),
            o && k ? k : null
          ] }),
          /* @__PURE__ */ l("div", { className: "mtx-flex mtx-items-center mtx-justify-between mtx-gap-1", children: [
            /* @__PURE__ */ e(
              $,
              {
                role: "button",
                className: "mtx-h-5 mtx-w-5 mtx-text-muted-foreground mtx-cursor-pointer",
                onClick: (t) => {
                  t.stopPropagation(), M();
                },
                "aria-label": "Clear"
              }
            ),
            /* @__PURE__ */ e(gt, { orientation: "vertical", className: "mtx-flex mtx-min-h-5 mtx-h-full" })
          ] })
        ] }) : /* @__PURE__ */ e(_, { children: o && k ? k : T }) })
      }
    ) }),
    s && /* @__PURE__ */ e("span", { role: "alert", className: "mtx-sr-only", children: z }),
    s && d && !h && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "mtx-sr-only",
        tabIndex: -1,
        disabled: o,
        onClick: () => {
          K.current?.focus(), d();
        },
        children: C
      }
    ),
    /* @__PURE__ */ e(vt, { className: u("mtx-w-auto mtx-p-0", s && "!mtx-hidden"), align: "start", onEscapeKeyDown: () => v(!1), children: /* @__PURE__ */ l(kt, { className: "mtx-w-[--radix-popper-anchor-width] mtx-max-h-[--radix-popper-available-height]", children: [
      /* @__PURE__ */ e(
        Nt,
        {
          placeholder: et,
          onKeyDown: it,
          value: p,
          onValueChange: R,
          endAdornment: y && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "Add option",
              disabled: !b,
              onClick: P,
              onKeyDown: (t) => {
                t.key === "Enter" && t.stopPropagation();
              },
              className: "mtx-shrink-0 mtx-text-primary disabled:mtx-opacity-50",
              children: /* @__PURE__ */ e(bt, { className: "mtx-h-4 mtx-w-4", "aria-hidden": "true" })
            }
          )
        }
      ),
      /* @__PURE__ */ l(St, { className: "", children: [
        !o && (!s || c.size > 0) && /* @__PURE__ */ e(Ct, { children: tt }),
        /* @__PURE__ */ l(Pt, { children: [
          rt && (!s && !o || c.size > 0) && /* @__PURE__ */ l(q, { onSelect: ot, className: "mtx-cursor-pointer", children: [
            /* @__PURE__ */ e(
              "div",
              {
                className: u(
                  "mtx-mr-2 mtx-flex mtx-h-4.5 mtx-w-4.5 mtx-items-center mtx-justify-center mtx-rounded-sm mtx-border mtx-border-primary",
                  r.length === c.size ? "mtx-bg-primary mtx-text-primary-foreground" : "mtx-opacity-50 [&_svg]:mtx-invisible"
                ),
                children: /* @__PURE__ */ e(G, { className: "mtx-h-4.5 mtx-w-4.5" })
              }
            ),
            /* @__PURE__ */ l("span", { children: [
              "(",
              E,
              ")"
            ] })
          ] }, "all"),
          Array.from(c.values()).map((t) => {
            const m = r.includes(t.value);
            return /* @__PURE__ */ l(q, { onSelect: () => X(t.value), className: "mtx-cursor-pointer", children: [
              /* @__PURE__ */ e(
                "div",
                {
                  className: u(
                    "mtx-mr-2 mtx-flex mtx-h-4.5 mtx-w-4.5 mtx-items-center mtx-justify-center mtx-rounded-sm mtx-border mtx-border-primary",
                    m ? "mtx-bg-primary mtx-text-primary-foreground" : "mtx-opacity-50 [&_svg]:mtx-invisible"
                  ),
                  children: /* @__PURE__ */ e(G, { className: "mtx-h-4.5 mtx-w-4.5" })
                }
              ),
              t.icon && /* @__PURE__ */ e(t.icon, { className: "mtx-mr-2 mtx-h-4.5 mtx-w-4.5 mtx-text-muted-foreground" }),
              /* @__PURE__ */ e("span", { children: t.label })
            ] }, t.value);
          })
        ] })
      ] })
    ] }) })
  ] });
}, At = a.forwardRef(Mt);
At.displayName = "MultiSelect";
export {
  At as MultiSelect
};
//# sourceMappingURL=multiselect.es.js.map
