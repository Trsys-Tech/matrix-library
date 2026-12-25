import { jsx as o, jsxs as l } from "react/jsx-runtime";
import { FormField as v, FormItem as w, FormLabel as E, FormControl as L, FormMessage as M } from "./form.es.js";
import { Combobox as O } from "./combobox.es.js";
const R = (t) => {
  const {
    name: s,
    control: m,
    clearable: n = !1,
    defaultValue: d,
    disabled: e,
    readOnly: i,
    rules: x,
    shouldUnregister: p,
    label: b,
    options: c,
    loading: u,
    loadError: h,
    loadErrorText: g,
    onRetry: F,
    retryText: f,
    loadingText: C,
    emptyOptionsText: P,
    showSearchInput: y,
    placeholder: T,
    slotProps: r,
    required: I,
    ...j
  } = t;
  return /* @__PURE__ */ o(
    v,
    {
      control: m,
      name: s,
      defaultValue: d,
      disabled: e,
      rules: x,
      shouldUnregister: p,
      render: ({ field: a }) => /* @__PURE__ */ l(w, { ...j, children: [
        /* @__PURE__ */ l(E, { ...r?.formLabelProps ?? {}, children: [
          b,
          I && /* @__PURE__ */ o("span", { className: "mtx-text-danger mtx-text-sm mtx-leading-3", children: "*" })
        ] }),
        /* @__PURE__ */ o(L, { children: /* @__PURE__ */ o(
          O,
          {
            options: c,
            value: a.value,
            onValueChange: a.onChange,
            loading: u,
            loadingText: C,
            loadError: h,
            loadErrorText: g,
            onRetry: F,
            retryText: f,
            emptyOptionsText: P,
            placeholder: T,
            disabled: e || i,
            showSearchInput: y,
            clearable: n,
            ...r?.comboboxProps ?? {}
          }
        ) }),
        /* @__PURE__ */ o(M, { ...r?.formMessageProps ?? {} })
      ] })
    }
  );
};
export {
  R as FormCombobox
};
//# sourceMappingURL=formcombobox.es.js.map
