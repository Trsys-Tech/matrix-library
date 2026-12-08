import * as React from "react";

// Keep detail rows in the natural-height layout until their closing animation finishes.
export function useDetailPresence(open: boolean, eligible = true) {
  const [retained, setRetained] = React.useState(open);
  const [previousOpen, setPreviousOpen] = React.useState(open);
  if (open !== previousOpen) {
    setPreviousOpen(open);
    if (open) setRetained(true);
  }
  if (!eligible && retained) setRetained(false);
  React.useEffect(() => {
    if (open || !retained) return;
    const timer = window.setTimeout(() => setRetained(false), 360);
    return () => window.clearTimeout(timer);
  }, [open, retained]);
  return eligible && (open || retained);
}

export function useDetailAnimation(open: boolean, present: boolean, isPrinting: boolean) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const animation = React.useRef<Animation>();
  React.useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !present) {
      animation.current?.cancel();
      animation.current = undefined;
      return;
    }
    const currentHeight = animation.current ? element.getBoundingClientRect().height : open ? 0 : element.getBoundingClientRect().height;
    animation.current?.cancel();
    if (isPrinting || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      element.style.height = open ? "auto" : "0px";
      element.style.overflow = open ? "" : "clip";
      animation.current = undefined;
      return;
    }
    // Measure the gridcell's layout height without counting overlays that extend beyond it.
    const targetHeight = open ? (element.firstElementChild?.getBoundingClientRect().height ?? 0) : 0;
    element.style.overflow = "clip";
    element.style.height = `${targetHeight}px`;
    const next = element.animate([{ height: `${currentHeight}px` }, { height: `${targetHeight}px` }], {
      duration: 320,
      easing: "ease-in-out",
    });
    animation.current = next;
    next.onfinish = () => {
      if (animation.current !== next) return;
      if (open) {
        element.style.height = "auto";
        element.style.overflow = "";
      }
      animation.current = undefined;
    };
  }, [open, present, isPrinting]);
  React.useEffect(() => () => animation.current?.cancel(), []);
  return ref;
}
