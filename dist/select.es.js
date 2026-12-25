import { jsx as t, jsxs as h, Fragment as S } from "react/jsx-runtime";
import * as o from "react";
import { Check as j, ChevronDown as I, ChevronUp as z, Refresh as A, XMark as O, Spinner as G } from "@trsys-tech/matrix-icons";
import * as e from "@radix-ui/react-select";
import { cn as p } from "./utils.es.js";
const C = o.createContext({ onClear: () => {
}, value: void 0 }), K = ({ onValueChange: s, value: r, disabled: a, open: u, defaultOpen: f, onOpenChange: n, ...i }) => {
  const [b, l] = o.useState(f ?? !1), [x, g] = o.useState(!1), d = (u ?? b) && !x, w = o.useRef(!1);
  x && b && l(!1), o.useLayoutEffect(() => {
    const c = w.current && x;
    w.current = d, c && n?.(!1);
  }, [d, x, n]);
  const N = (c) => {
    c && x || (u === void 0 && l(c), n?.(c));
  }, y = () => {
    s?.("");
  };
  return /* @__PURE__ */ t(C.Provider, { value: { onClear: y, value: r, disabled: a, loadError: x, setLoadError: g }, children: /* @__PURE__ */ t(
    e.Root,
    {
      ...i,
      open: d,
      onOpenChange: N,
      disabled: a,
      value: r,
      onValueChange: s
    }
  ) });
};
K.displayName = e.Root.displayName;
const H = e.Group, J = e.Value, T = o.forwardRef(
  ({
    className: s,
    children: r,
    clearable: a,
    onKeyDown: u,
    disabled: f,
    loading: n,
    loadError: i,
    loadErrorText: b = "Unable to load options.",
    onRetry: l,
    retryText: x = "Retry",
    ...g
  }, d) => {
    const { onClear: w, value: N, disabled: y, setLoadError: c } = o.useContext(C), k = o.useRef(null), L = o.useCallback(
      (m) => {
        if (k.current = m, typeof d == "function") return d(m);
        d && (d.current = m);
      },
      [d]
    ), U = i && n, v = i && l && !(f || y || n);
    o.useLayoutEffect(() => (c?.(!!i), () => c?.(!1)), [i, c]);
    const D = (m) => {
      m.stopPropagation();
    };
    return /* @__PURE__ */ h(S, { children: [
      /* @__PURE__ */ t(
        e.Trigger,
        {
          ref: L,
          className: p(
            "mtx-group mtx-flex mtx-h-8 mtx-w-full mtx-items-center mtx-justify-between mtx-whitespace-nowrap mtx-rounded-sm mtx-border mtx-border-input mtx-bg-transparent mtx-px-3 mtx-py-2 mtx-text-xs mtx-ring-offset-background data-[placeholder]:mtx-text-muted-foreground hover:mtx-border hover:mtx-border-primary focus:mtx-border focus:mtx-border-primary focus:mtx-outline-none focus:mtx-ring focus:mtx-ring-primary-100 disabled:mtx-cursor-not-allowed disabled:mtx-bg-gray-100 disabled:mtx-text-text-300 disabled:mtx-border-none [&>span]:mtx-line-clamp-1 [&_svg]:disabled:mtx-text-text-300",
            "aria-disabled:mtx-cursor-not-allowed aria-disabled:mtx-bg-gray-100 aria-disabled:mtx-text-text-300 aria-disabled:mtx-border-none aria-disabled:hover:mtx-bg-gray-100 aria-disabled:hover:mtx-border-none",
            s
          ),
          disabled: f,
          "aria-busy": n || void 0,
          "data-value": N,
          "aria-description": v ? x : void 0,
          onKeyDown: (m) => {
            if (u?.(m), m.defaultPrevented || !i || f || y) return;
            const R = m.key === "Enter" || m.key === " ";
            (R || m.key === "ArrowDown" || m.key === "ArrowUp" || m.key.length === 1) && m.preventDefault(), R && v && !m.repeat && l?.();
          },
          ...g,
          "aria-disabled": U || g["aria-disabled"],
          children: i ? /* @__PURE__ */ h(S, { children: [
            /* @__PURE__ */ t("span", { className: "mtx-sr-only", children: r }),
            /* @__PURE__ */ t("span", { className: "mtx-truncate mtx-text-danger group-disabled:mtx-text-text-300 group-aria-disabled:mtx-text-text-300", children: b }),
            /* @__PURE__ */ t(e.Icon, { asChild: !0, children: /* @__PURE__ */ t(
              "span",
              {
                title: l ? x : void 0,
                className: "mtx-inline-flex mtx-shrink-0",
                onPointerDown: l ? D : void 0,
                onClick: (m) => {
                  l && (m.stopPropagation(), v && l());
                },
                children: /* @__PURE__ */ t(
                  A,
                  {
                    className: p(
                      "mtx-size-5 !mtx-text-danger group-disabled:!mtx-text-text-300 group-aria-disabled:!mtx-text-text-300",
                      n && "mtx-animate-spin"
                    ),
                    "aria-hidden": "true"
                  }
                )
              }
            ) })
          ] }) : /* @__PURE__ */ h(S, { children: [
            r,
            /* @__PURE__ */ h("div", { className: "mtx-flex mtx-items-center mtx-gap-2", children: [
              a && N ? /* @__PURE__ */ t(e.Icon, { asChild: !0, onPointerDown: D, onClickCapture: w, children: /* @__PURE__ */ t(O, { className: "mtx-h-4.5 mtx-w-4.5" }) }) : null,
              /* @__PURE__ */ t(e.Icon, { asChild: !0, children: n ? /* @__PURE__ */ t(G, { className: "mtx-h-4.5 mtx-w-4.5 mtx-text-primary", "aria-hidden": "true" }) : /* @__PURE__ */ t(I, { className: "mtx-h-4.5 mtx-w-4.5 mtx-text-primary group-data-[state=open]:mtx-rotate-180 mtx-transition-transform" }) })
            ] })
          ] })
        }
      ),
      i && /* @__PURE__ */ t("span", { role: "alert", className: "mtx-sr-only", children: b }),
      i && l && !(f || y) && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: "mtx-sr-only",
          tabIndex: -1,
          disabled: n,
          onClick: () => {
            k.current?.focus(), l();
          },
          children: x
        }
      )
    ] });
  }
);
T.displayName = e.Trigger.displayName;
const P = o.forwardRef(({ className: s, ...r }, a) => /* @__PURE__ */ t(
  e.ScrollUpButton,
  {
    ref: a,
    className: p("mtx-flex mtx-cursor-default mtx-items-center mtx-justify-center mtx-py-1", s),
    ...r,
    children: /* @__PURE__ */ t(z, {})
  }
));
P.displayName = e.ScrollUpButton.displayName;
const B = o.forwardRef(({ className: s, ...r }, a) => /* @__PURE__ */ t(
  e.ScrollDownButton,
  {
    ref: a,
    className: p("mtx-flex mtx-cursor-default mtx-items-center mtx-justify-center mtx-py-1", s),
    ...r,
    children: /* @__PURE__ */ t(I, {})
  }
));
B.displayName = e.ScrollDownButton.displayName;
const V = o.forwardRef(({ className: s, children: r, position: a = "popper", portalContainer: u, ...f }, n) => {
  const { loadError: i } = o.useContext(C);
  return /* @__PURE__ */ t(e.Portal, { container: u, children: /* @__PURE__ */ h(
    e.Content,
    {
      ref: n,
      className: p(
        "mtx-relative mtx-z-50 mtx-max-h-96 mtx-min-w-[8rem] mtx-overflow-hidden mtx-rounded-md mtx-border mtx-bg-popover mtx-text-popover-foreground mtx-shadow-md data-[state=open]:mtx-animate-in data-[state=closed]:mtx-animate-out data-[state=closed]:mtx-fade-out-0 data-[state=open]:mtx-fade-in-0 data-[state=closed]:mtx-zoom-out-95 data-[state=open]:mtx-zoom-in-95 data-[side=bottom]:mtx-slide-in-from-top-2 data-[side=left]:mtx-slide-in-from-right-2 data-[side=right]:mtx-slide-in-from-left-2 data-[side=top]:mtx-slide-in-from-bottom-2",
        a === "popper" && "data-[side=bottom]:mtx-translate-y-1 data-[side=left]:-mtx-translate-x-1 data-[side=right]:mtx-translate-x-1 data-[side=top]:-mtx-translate-y-1 mtx-max-h-[--radix-select-content-available-height]",
        s,
        i && "!mtx-hidden"
      ),
      position: a,
      ...f,
      children: [
        /* @__PURE__ */ t(P, {}),
        /* @__PURE__ */ t(
          e.Viewport,
          {
            className: p(
              "mtx-p-1",
              a === "popper" && "mtx-h-[var(--radix-select-trigger-height)] mtx-w-full mtx-min-w-[var(--radix-select-trigger-width)]"
            ),
            children: r
          }
        ),
        /* @__PURE__ */ t(B, {})
      ]
    }
  ) });
});
V.displayName = e.Content.displayName;
const F = o.forwardRef(
  ({ className: s, ...r }, a) => /* @__PURE__ */ t(e.Label, { ref: a, className: p("mtx-px-2 mtx-py-1.5 mtx-text-xs mtx-font-semibold", s), ...r })
);
F.displayName = e.Label.displayName;
const M = o.forwardRef(
  ({ className: s, children: r, ...a }, u) => /* @__PURE__ */ h(
    e.Item,
    {
      ref: u,
      className: p(
        "mtx-relative mtx-flex mtx-w-full mtx-cursor-default mtx-select-none mtx-items-center mtx-rounded-sm mtx-py-1.5 mtx-pl-2 mtx-pr-8 mtx-text-xs mtx-outline-none focus:mtx-bg-gray-200 data-[active=true]:mtx-bg-gray-300 data-[active=true]:mtx-font-bold data-[disabled]:mtx-pointer-events-none data-[disabled]:mtx-opacity-50",
        s
      ),
      ...a,
      children: [
        /* @__PURE__ */ t("span", { className: "mtx-absolute mtx-right-2 mtx-flex mtx-h-3.5 mtx-w-3.5 mtx-items-center mtx-justify-center", children: /* @__PURE__ */ t(e.ItemIndicator, { children: /* @__PURE__ */ t(j, { className: "mtx-h-4 mtx-w-4" }) }) }),
        /* @__PURE__ */ t(e.ItemText, { children: r })
      ]
    }
  )
);
M.displayName = e.Item.displayName;
const X = o.forwardRef(({ className: s, ...r }, a) => /* @__PURE__ */ t(e.Separator, { ref: a, className: p("-mtx-mx-1 mtx-my-1 mtx-h-px mtx-bg-muted", s), ...r }));
X.displayName = e.Separator.displayName;
export {
  K as Select,
  V as SelectContent,
  H as SelectGroup,
  M as SelectItem,
  F as SelectLabel,
  B as SelectScrollDownButton,
  P as SelectScrollUpButton,
  X as SelectSeparator,
  T as SelectTrigger,
  J as SelectValue
};
//# sourceMappingURL=select.es.js.map
