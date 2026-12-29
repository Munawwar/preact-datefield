/**
 * Converts any text into a valid HTML ID attribute value.
 * @param {string} text
 * @returns {string}
 */
export const toHTMLId = (text) => text.replace(/[^a-zA-Z0-9\-_:.]/g, "");

/**
 * Join truthy CSS class names.
 * @param {...(string | false | null | undefined)} classes
 * @returns {string}
 */
export const cx = (...classes) => classes.filter(Boolean).join(" ");

/**
 * Wrap Tab / Shift+Tab focus within a dialog container.
 * @param {HTMLElement | null} container
 * @param {KeyboardEvent} e
 */
export function trapFocusTab(container, e) {
  if (e.key !== "Tab" || !container) return;
  const focusables = /** @type {HTMLElement[]} */ (
    Array.from(container.querySelectorAll("button, select, input, [tabindex]")).filter((el) => {
      const h = /** @type {HTMLButtonElement} */ (el);
      return !h.disabled && h.tabIndex >= 0;
    })
  );
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || !container.contains(active)) {
      e.preventDefault();
      last?.focus();
    }
  } else if (active === last || !container.contains(active)) {
    e.preventDefault();
    first?.focus();
  }
}
