import { useCallback, useMemo, useRef, useState } from "preact/hooks";

/**
 * @template T
 * @param {T} initialValue
 * @returns {[() => T, (value: T) => void]}
 */
export function useLive(initialValue) {
  const [refreshValue, forceRefresh] = useState(0);
  const ref = useRef(initialValue);

  // refreshValue creates a new getter reference so effects depending on it re-run.
  // biome-ignore lint/correctness/useExhaustiveDependencies: explanation above
  const getValue = useMemo(() => () => ref.current, [refreshValue]);

  // setter doesn't need to be created on every render
  const setValue = useCallback(
    /** @param {T} value */
    (value) => {
      if (value !== ref.current) {
        ref.current = value;
        forceRefresh((x) => x + 1);
      }
    },
    [],
  );

  return [getValue, setValue];
}

const isTouchDevice =
  typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;
// Since page hasn't potentially fully loaded yet we get only an approximate height
const visualViewportInitialHeight =
  typeof window !== "undefined" ? (window.visualViewport?.height ?? 0) : 0;

/**
 * Subscribe to virtual keyboard visibility/height changes (touch devices only).
 * @param {Object} params
 * @param {function(number, boolean): void} [params.heightCallback] - Called with keyboard height and visibility when viewport resizes
 * @returns {function | null} - Unsubscribe function
 */
export function subscribeToVirtualKeyboard({ heightCallback }) {
  if (!isTouchDevice || typeof window === "undefined" || !window.visualViewport) return null;

  const handleViewportResize = () => {
    if (!window.visualViewport) return;
    const heightDiff = visualViewportInitialHeight - window.visualViewport.height;
    heightCallback?.(heightDiff, heightDiff > 150);
  };
  window.visualViewport.addEventListener("resize", handleViewportResize, { passive: true });
  return () => {
    window.visualViewport?.removeEventListener("resize", handleViewportResize);
  };
}
