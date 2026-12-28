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

export const CALENDAR_ICON_PATH =
  "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z";
