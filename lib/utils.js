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
