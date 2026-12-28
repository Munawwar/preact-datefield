/**
 * @template T
 * @param {T} initialValue
 * @returns {[() => T, (value: T) => void]}
 */
export function useLive<T>(initialValue: T): [() => T, (value: T) => void];
/**
 * Subscribe to virtual keyboard visibility/height changes (touch devices only).
 * @param {Object} params
 * @param {function(number, boolean): void} [params.heightCallback] - Called with keyboard height and visibility when viewport resizes
 * @returns {function | null} - Unsubscribe function
 */
export function subscribeToVirtualKeyboard({ heightCallback }: {
    heightCallback?: ((arg0: number, arg1: boolean) => void) | undefined;
}): Function | null;
