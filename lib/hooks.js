import { useCallback, useMemo, useRef, useState } from "preact/hooks";

/**
 * @template T
 * @param {T} initialValue
 * @returns {[() => T, (value: T) => void]}
 */
export function useLive(initialValue) {
  const [tick, setTick] = useState(0);
  const ref = useRef(initialValue);
  // biome-ignore lint/correctness/useExhaustiveDependencies: tick refreshes getter identity for effect deps
  const get = useMemo(() => () => ref.current, [tick]);
  const set = useCallback(
    /** @param {T} v */
    (v) => {
      if (v !== ref.current) {
        ref.current = v;
        setTick((x) => x + 1);
      }
    },
    [],
  );
  return [get, set];
}

/**
 * Subscribe to virtual keyboard height/visibility changes (touch devices only).
 * Measures baseline viewport height on subscribe and resets on orientation change.
 * @param {{ heightCallback?: (height: number, isVisible: boolean) => void }} params
 * @returns {(() => void) | null}
 */
export function subscribeToVirtualKeyboard({ heightCallback }) {
  if (typeof window === "undefined") return null;
  const vv = window.visualViewport;
  if (!vv || !window.matchMedia?.("(pointer: coarse)")?.matches) return null;
  let baseHeight = vv.height;
  let lastWidth = vv.width;
  const onResize = () => {
    if (vv.width !== lastWidth) {
      lastWidth = vv.width;
      baseHeight = vv.height;
      heightCallback?.(0, false);
      return;
    }
    if (vv.height > baseHeight) baseHeight = vv.height;
    const diff = baseHeight - vv.height;
    heightCallback?.(diff, diff > 150);
  };
  vv.addEventListener("resize", onResize, { passive: true });
  return () => vv.removeEventListener("resize", onResize);
}
