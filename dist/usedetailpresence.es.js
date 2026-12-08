import * as n from "react";
function f(e, c = !0) {
  const [i, u] = n.useState(e), [r, t] = n.useState(e);
  return e !== r && (t(e), e && u(!0)), !c && i && u(!1), n.useEffect(() => {
    if (e || !i) return;
    const s = window.setTimeout(() => u(!1), 360);
    return () => window.clearTimeout(s);
  }, [e, i]), c && (e || i);
}
function l(e, c, i) {
  const u = n.useRef(null), r = n.useRef();
  return n.useLayoutEffect(() => {
    const t = u.current;
    if (!t || !c) {
      r.current?.cancel(), r.current = void 0;
      return;
    }
    const s = r.current ? t.getBoundingClientRect().height : e ? 0 : t.getBoundingClientRect().height;
    if (r.current?.cancel(), i || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      t.style.height = e ? "auto" : "0px", t.style.overflow = e ? "" : "clip", r.current = void 0;
      return;
    }
    const a = e ? t.firstElementChild?.getBoundingClientRect().height ?? 0 : 0;
    t.style.overflow = "clip", t.style.height = `${a}px`;
    const o = t.animate([{ height: `${s}px` }, { height: `${a}px` }], {
      duration: 320,
      easing: "ease-in-out"
    });
    r.current = o, o.onfinish = () => {
      r.current === o && (e && (t.style.height = "auto", t.style.overflow = ""), r.current = void 0);
    };
  }, [e, c, i]), n.useEffect(() => () => r.current?.cancel(), []), u;
}
export {
  l as useDetailAnimation,
  f as useDetailPresence
};
//# sourceMappingURL=usedetailpresence.es.js.map
