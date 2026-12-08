import * as r from "react";
function M(c, a, m) {
  const i = r.useRef(), n = r.useRef(), f = r.useCallback((e) => {
    i.current = { rowId: e, time: performance.now() };
  }, []), g = r.useCallback(
    (e, t) => {
      const s = i.current;
      if (!s || s.rowId !== e || performance.now() - s.time > 1e3) return;
      i.current = void 0;
      const o = c.current, p = t.previousElementSibling;
      if (!m || !o || !p) return;
      n.current !== void 0 && cancelAnimationFrame(n.current);
      const w = performance.now(), l = () => {
        if (!t.isConnected || t.inert) return;
        const u = o.getBoundingClientRect().top + o.clientTop, d = u + o.clientHeight, b = o.querySelector(':scope > [data-pinned-row-group="top"]'), h = o.querySelector(':scope > [data-pinned-row-group="bottom"]'), C = Math.max(u + a, b?.getBoundingClientRect().bottom ?? u), B = Math.min(d, h?.getBoundingClientRect().top ?? d), R = p.getBoundingClientRect().top, q = t.getBoundingClientRect().bottom, v = Math.min(Math.max(0, q - B), Math.max(0, R - C));
        v > 0 && (o.scrollTop += v), performance.now() - w < 360 && (n.current = requestAnimationFrame(l));
      };
      n.current = requestAnimationFrame(l);
    },
    [c, a, m]
  );
  return r.useEffect(() => {
    const e = c.current, t = () => {
      n.current !== void 0 && cancelAnimationFrame(n.current), n.current = void 0;
    };
    return e?.addEventListener("wheel", t, { passive: !0 }), e?.addEventListener("touchmove", t, { passive: !0 }), () => {
      t(), e?.removeEventListener("wheel", t), e?.removeEventListener("touchmove", t);
    };
  }, [c]), { requestReveal: f, reveal: g };
}
export {
  M as useDetailReveal
};
//# sourceMappingURL=usedetailreveal.es.js.map
