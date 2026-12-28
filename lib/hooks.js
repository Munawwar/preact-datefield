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

const isTouch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;
const initHeight = typeof window !== "undefined" ? (window.visualViewport?.height ?? 0) : 0;

/**
 * Subscribe to virtual keyboard height/visibility changes (touch devices only).
 * @param {{ heightCallback?: (height: number, isVisible: boolean) => void }} params
 * @returns {(() => void) | null}
 */
export function subscribeToVirtualKeyboard({ heightCallback }) {
  const vv = typeof window !== "undefined" ? window.visualViewport : null;
  if (!isTouch || !vv) return null;
  const onResize = () => {
    const diff = initHeight - vv.height;
    heightCallback?.(diff, diff > 150);
  };
  vv.addEventListener("resize", onResize, { passive: true });
  return () => vv.removeEventListener("resize", onResize);
}
