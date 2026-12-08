"use client";

import * as React from "react";

import { DataTableAlignmentContext, type AlignmentState } from "./DataTableContext";

export type DataTableAlignmentProps = {
  children: React.ReactNode;
  initialState?: Partial<AlignmentState>;
};

/** Tables in this provider share column layout and horizontal scroll, but retain independent data and selection. */
export function DataTableAlignment({ children, initialState = {} }: DataTableAlignmentProps) {
  const [state, setState] = React.useState(initialState);
  const [pointerDropCount, setPointerDropCount] = React.useState(0);
  const notifyPointerDrop = React.useCallback(() => setPointerDropCount(count => count + 1), []);
  const viewports = React.useRef(new Set<HTMLDivElement>());
  const synchronizedScrolls = React.useRef(new WeakMap<HTMLDivElement, number>());
  const value = React.useMemo(
    () => ({ state, setState, pointerDropCount, notifyPointerDrop, viewports, synchronizedScrolls }),
    [state, pointerDropCount, notifyPointerDrop],
  );
  return <DataTableAlignmentContext.Provider value={value}>{children}</DataTableAlignmentContext.Provider>;
}
