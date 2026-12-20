import { jsx as r, jsxs as a } from "react/jsx-runtime";
import { FormField as y, FormItem as C, FormLabel as T, FormControl as j, FormMessage as q } from "./form.es.js";
import { MultiSelect as v } from "./multiselect.es.js";
const L = (n) => {
  const {
    name: s,
    control: m,
    defaultValue: d,
    disabled: l,
    readOnly: i,
    rules: u,
    shouldUnregister: c,
    label: p,
    options: x,
    loading: g,
    loadError: h,
    loadErrorText: F,
    onRetry: b,
    retryText: f,
    loadingText: M,
    placeholder: P,
    slotProps: e,
    required: t,
    ...S
  } = n;
  return /* @__PURE__ */ r(
    y,
    {
      control: m,
      name: s,
      defaultValue: d,
      disabled: l,
      rules: u,
      shouldUnregister: c,
      render: ({ field: o }) => /* @__PURE__ */ a(C, { ...S, children: [
        /* @__PURE__ */ a(T, { ...e?.formLabelProps ?? {}, children: [
          p,
          t && /* @__PURE__ */ r("span", { className: "mtx-text-danger mtx-text-sm mtx-leading-4", children: "*" })
        ] }),
        /* @__PURE__ */ r(j, { children: /* @__PURE__ */ r(
          v,
          {
            "aria-required": t,
            options: x,
            onValueChange: o.onChange,
            onBlur: o.onBlur,
            placeholder: P,
            value: o.value,
            loading: g,
            loadingText: M,
            loadError: h,
            loadErrorText: F,
            onRetry: b,
            retryText: f,
            disabled: l || i,
            ...e?.multiSelectProps ?? {}
          }
        ) }),
        /* @__PURE__ */ r(q, { ...e?.formMessageProps ?? {} })
      ] })
    }
  );
};
export {
  L as FormMultiSelect
};
//# sourceMappingURL=formmultiselect.es.js.map
