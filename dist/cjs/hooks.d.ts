/**
 * @template T
 * @param {T} initialValue
 * @returns {[() => T, (value: T) => void]}
 */
export function useLive<T>(initialValue: T): [() => T, (value: T) => void];
/**
 * Subscribe to virtual keyboard height/visibility changes (touch devices only).
 * Measures baseline viewport height on subscribe and resets on orientation change.
 * @param {{ heightCallback?: (height: number, isVisible: boolean) => void }} params
 * @returns {(() => void) | null}
 */
export function subscribeToVirtualKeyboard({ heightCallback }: {
    heightCallback?: (height: number, isVisible: boolean) => void;
}): (() => void) | null;
