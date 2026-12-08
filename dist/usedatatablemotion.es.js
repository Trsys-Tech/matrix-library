import * as p from "react";
function B(L, d, a, T, g, A) {
  const l = p.useRef(), h = p.useRef();
  p.useLayoutEffect(() => {
    const e = L.current;
    if (!e) return;
    const t = l.current, y = t && t.pointerDropCount !== g && (!t.isPreviewingColumns || t.columns === a);
    if (y && (t.columnAnimations.forEach((o) => o.cancel()), t.columnAnimations = [], t.pointerDropCount = g), t && t.rows === d && t.columns === a && t.scrollTop === e.scrollTop && t.scrollLeft === e.scrollLeft && (t.rowAnimations.some((o) => o.playState === "running") || t.columnAnimations.some((o) => o.playState === "running"))) {
      t.isPreviewingColumns = A;
      return;
    }
    const b = /* @__PURE__ */ new Map();
    if (t)
      for (const o of t.positions.keys())
        o.isConnected && b.set(o, new DOMMatrix(getComputedStyle(o).transform));
    t?.rowAnimations.forEach((o) => o.cancel()), t?.columnAnimations.forEach((o) => o.cancel());
    const w = Array.from(
      e.querySelectorAll('[role="row"][data-row-id], [role="gridcell"][data-column-id], [role="columnheader"][data-column-id]')
    ).filter((o) => !o.closest("[data-exiting-row]")), f = new Map(w.map((o) => [o, o.getBoundingClientRect()])), x = [], v = [], $ = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (t && !T && !$) {
      const o = t.rows !== d, u = !y && t.columns !== a;
      if (o) {
        h.current?.remove();
        const i = e.getBoundingClientRect(), n = document.createElement("div");
        n.setAttribute("aria-hidden", "true"), n.inert = !0, Object.assign(n.style, {
          position: "absolute",
          top: `${e.scrollTop}px`,
          left: `${e.scrollLeft}px`,
          width: `${e.clientWidth}px`,
          height: `${e.clientHeight}px`,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: "15"
        });
        for (const [r, s] of t.rowCopies) {
          if (f.has(r)) continue;
          const c = t.positions.get(r);
          s.setAttribute("data-exiting-row", ""), s.removeAttribute("id"), s.querySelectorAll("[id]").forEach((m) => m.removeAttribute("id")), Object.assign(s.style, {
            position: "absolute",
            margin: "0",
            minWidth: "0",
            transform: "none",
            top: `${c.top - i.top - e.clientTop}px`,
            left: `${c.left - i.left - e.clientLeft}px`,
            width: `${c.width}px`
          }), n.append(s);
        }
        if (n.childElementCount) {
          e.append(n), h.current = n;
          const r = Array.from(
            n.children,
            (s) => s.animate([{ opacity: 1 }, { opacity: 0 }], {
              duration: 220,
              easing: "ease-out",
              fill: "forwards"
            })
          );
          Promise.all(r.map((s) => s.finished)).then(() => n.remove());
        }
      }
      for (const i of w) {
        const n = i.getAttribute("role") === "row";
        if (!(n ? o : u) || i.hasAttribute("data-dragging")) continue;
        const r = t.positions.get(i), s = f.get(i);
        if (typeof i.animate != "function") continue;
        const c = b.get(i), m = t.scrollTop === e.scrollTop && t.scrollLeft === e.scrollLeft, C = !n && r && m ? r.left - s.left + (c?.m41 ?? 0) : 0, E = n && r && m ? r.top - s.top + (c?.m42 ?? 0) : 0, M = Math.abs(C) >= 1 || Math.abs(E) >= 1;
        if (!M && !n) continue;
        const R = M ? [{ transform: `translate(${C}px, ${E}px)` }, { transform: "translate(0, 0)" }] : [{ opacity: r ? 0.6 : 0 }, { opacity: 1 }], S = i.animate(R, {
          duration: 220,
          easing: "ease-out"
        });
        (n ? x : v).push(S);
      }
    }
    l.current = {
      rows: d,
      columns: a,
      pointerDropCount: g,
      isPreviewingColumns: A,
      scrollTop: e.scrollTop,
      scrollLeft: e.scrollLeft,
      positions: f,
      rowAnimations: x,
      columnAnimations: v,
      rowCopies: new Map(
        w.filter((o) => {
          const u = f.get(o), i = e.getBoundingClientRect();
          return o.getAttribute("role") === "row" && u.bottom > i.top && u.top < i.bottom;
        }).map((o) => [o, o.cloneNode(!0)])
      )
    };
  }), p.useEffect(
    () => () => {
      l.current?.rowAnimations.forEach((e) => e.cancel()), l.current?.columnAnimations.forEach((e) => e.cancel()), h.current?.remove();
    },
    []
  );
}
export {
  B as useDataTableMotion
};
//# sourceMappingURL=usedatatablemotion.es.js.map
