import { jsx as r, jsxs as t } from "react/jsx-runtime";
import { createElement as E } from "react";
import { Spinner as L } from "@trsys-tech/matrix-icons";
import { useController as j } from "react-hook-form";
import { cn as q } from "./utils.es.js";
import { FormField as M, FormItem as O, FormLabel as U, FormControl as R, FormMessage as _ } from "./form.es.js";
import { Select as w, SelectTrigger as z, SelectValue as A, SelectContent as B, SelectItem as i } from "./select.es.js";
const X = (P) => {
  const {
    name: c,
    control: d,
    defaultValue: p,
    disabled: o,
    readOnly: v,
    rules: u,
    shouldUnregister: g,
    label: n,
    options: s,
    loading: m,
    loadError: a,
    loadErrorText: h = "Unable to load options.",
    onRetry: S,
    retryText: C,
    loadingText: F,
    emptyOptionsText: I,
    placeholder: N,
    slotProps: e,
    required: b,
    ...T
  } = P, { field: f } = j({ name: c, control: d, rules: u, defaultValue: p, disabled: o, shouldUnregister: g }), y = typeof s[0]?.value == "number", V = (l) => {
    y ? f.onChange(Number(l)) : f.onChange(l);
  };
  return /* @__PURE__ */ r(
    M,
    {
      control: d,
      name: c,
      defaultValue: p,
      disabled: o,
      rules: u,
      shouldUnregister: g,
      render: ({ field: l }) => /* @__PURE__ */ t(O, { ...T, children: [
        /* @__PURE__ */ t(U, { ...e?.formLabelProps ?? {}, children: [
          n,
          b && /* @__PURE__ */ r("span", { className: "mtx-text-danger mtx-text-sm mtx-leading-4", children: "*" })
        ] }),
        /* @__PURE__ */ t(
          w,
          {
            ...e?.selectProps ?? {},
            disabled: o || v,
            onValueChange: V,
            value: l.value !== void 0 ? String(l.value) : void 0,
            children: [
              /* @__PURE__ */ r(R, { children: /* @__PURE__ */ r(
                z,
                {
                  loadError: a,
                  loadErrorText: h,
                  onRetry: S,
                  retryText: C,
                  loading: m,
                  "aria-required": b,
                  disabled: o,
                  ...e?.selectTriggerProps ?? {},
                  className: q("*:mtx-truncate [&>span]:mtx-inline-block", e?.selectTriggerProps?.className),
                  children: /* @__PURE__ */ r(A, { ...e?.selectValueProps ?? {}, placeholder: N ?? n })
                }
              ) }),
              /* @__PURE__ */ t(B, { ...e?.selectContentProps ?? {}, children: [
                m && !a && /* @__PURE__ */ t(i, { ...e?.selectItemProps ?? {}, value: "-1", disabled: !0, children: [
                  /* @__PURE__ */ r(L, { className: "mtx-inline-block mtx-mb-0.5" }),
                  " ",
                  F || "Loading..."
                ] }),
                !s.length && (a || !m) ? /* @__PURE__ */ r(
                  i,
                  {
                    ...e?.selectItemProps ?? {},
                    value: "8fdcaeb67c8ad943c80fe54c3b1059b700d9254389a38a4a1fc39a6eee728623",
                    disabled: !0,
                    children: a ? h : I || "No Items"
                  }
                ) : null,
                s?.map((x, k) => /* @__PURE__ */ E(i, { ...e?.selectItemProps ?? {}, value: String(x.value), key: k + "_" + n }, x.label))
              ] })
            ]
          }
        ),
        /* @__PURE__ */ r(_, { ...e?.formMessageProps ?? {} })
      ] })
    }
  );
};
export {
  X as FormSelect
};
//# sourceMappingURL=formselect.es.js.map
