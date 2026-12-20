import { jsxs as m, jsx as e } from "react/jsx-runtime";
import * as C from "react";
import { Calendar as k } from "@trsys-tech/matrix-icons";
import { cn as M } from "./utils.es.js";
import { Calendar as P } from "./calendar.es.js";
import { toCalendarDate as N, toDateOnlyString as O } from "./datevalue.es.js";
import { Button as S } from "./button.es.js";
import { Popover as j, PopoverTrigger as $, PopoverContent as B } from "./popover.es.js";
import { format as n } from "./format.es.js";
const z = ({
  formatStr: a,
  selected: d,
  placeholder: s,
  className: l,
  calendarClassName: i,
  closeOnSelect: x = !0,
  onSelect: p,
  onDayClick: c,
  disabled: u,
  disabledDates: f,
  id: y,
  ...b
}) => {
  const [h, o] = C.useState(!1), t = N(d), g = (r, D, v) => {
    c?.(r, D, v);
  }, w = (r) => {
    p?.(O(r)), x && o(!1);
  };
  return /* @__PURE__ */ m(j, { open: h, onOpenChange: o, children: [
    /* @__PURE__ */ e($, { asChild: !0, children: /* @__PURE__ */ m(
      S,
      {
        variant: "text",
        className: M(
          "mtx-flex mtx-h-8 mtx-w-full mtx-items-center mtx-justify-between mtx-whitespace-nowrap mtx-rounded-sm mtx-border mtx-border-input mtx-bg-transparent mtx-ps-3 mtx-pe-1 mtx-py-1.5 mtx-text-xs mtx-ring-offset-background data-[placeholder]:mtx-text-muted-foreground hover:mtx-border hover:mtx-border-primary hover:mtx-bg-transparent focus:mtx-border focus:mtx-border-primary focus:mtx-outline-none focus:mtx-ring focus:mtx-ring-primary-100 disabled:mtx-cursor-not-allowed disabled:mtx-bg-gray-100 disabled:mtx-text-text-300 disabled:mtx-border-gray-100 [&>span]:mtx-line-clamp-1 [&_svg]:disabled:mtx-text-text-300",
          l
        ),
        "data-placeholder": t ? void 0 : "",
        "aria-label": t ? `Selected date: ${n(t, a ?? "yyyy/MM/dd")}` : "Pick a date",
        "aria-haspopup": "dialog",
        disabled: u,
        type: "button",
        id: y,
        children: [
          t ? n(t, a ?? "yyyy/MM/dd") : /* @__PURE__ */ e("span", { children: s ?? "Pick a date" }),
          /* @__PURE__ */ e(k, { className: "mtx-mr-2 mtx-ms-auto" })
        ]
      }
    ) }),
    /* @__PURE__ */ e(B, { className: "mtx-w-auto mtx-p-0", children: /* @__PURE__ */ e(
      P,
      {
        defaultMonth: t,
        startMonth: new Date(2e3, 0, 1),
        endMonth: new Date((/* @__PURE__ */ new Date()).getFullYear() + 2, 11, 31),
        ...b,
        mode: "single",
        selected: t,
        captionLayout: "dropdown-years",
        className: i,
        onSelect: w,
        onDayClick: g,
        disabled: f
      }
    ) })
  ] });
};
export {
  z as DesktopDatePicker
};
//# sourceMappingURL=desktopdatepicker.es.js.map
