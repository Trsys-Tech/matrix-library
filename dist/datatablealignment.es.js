import { jsx as m } from "react/jsx-runtime";
import * as t from "react";
import { DataTableAlignmentContext as f } from "./datatablecontext.es.js";
function C({ children: r, initialState: s = {} }) {
  const [e, a] = t.useState(s), [o, i] = t.useState(0), n = t.useCallback(() => i((l) => l + 1), []), c = t.useRef(/* @__PURE__ */ new Set()), u = t.useRef(/* @__PURE__ */ new WeakMap()), p = t.useMemo(
    () => ({ state: e, setState: a, pointerDropCount: o, notifyPointerDrop: n, viewports: c, synchronizedScrolls: u }),
    [e, o, n]
  );
  return /* @__PURE__ */ m(f.Provider, { value: p, children: r });
}
export {
  C as DataTableAlignment
};
//# sourceMappingURL=datatablealignment.es.js.map
