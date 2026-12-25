"use client";

import { useCallback, useState } from "react";

/** The design files' `this.state` / `this.setState` (shallow merge). */
export function useDC<S extends object>(
  initial: S,
): [S, (patch: Partial<S>) => void] {
  const [state, set] = useState(initial);
  const setState = useCallback(
    (patch: Partial<S>) => set((prev) => ({ ...prev, ...patch })),
    [],
  );
  return [state, setState];
}
