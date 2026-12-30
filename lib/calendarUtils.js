/**
 * Pure UTC calendar grid math, date navigation, Intl localization, and lightweight
 * timezone conversion helpers shared by PreactCalendar and dateParser (zero runtime deps).
 */

/**
 * @typedef {Object} PlainDate
 * @property {number} year
 * @property {number} month 1-12
 * @property {number} day 1-31
 */

/**
 * @typedef {PlainDate & { weekday: number }} CalendarDate
 */

/**
 * @typedef {Object} CalendarCell
 * @property {number} year
 * @property {number} month 1-12
 * @property {number} day 1-31
 * @property {string} iso YYYY-MM-DD
 * @property {boolean} inMonth
 */

/**
 * @typedef {Object} ZonedDateTimeParts
 * @property {number} year
 * @property {number} month
 * @property {number} day
 * @property {number} hour
 * @property {number} minute
 * @property {number} second
 */

/** @typedef {"dst_gap" | "invalid_date" | "out_of_bounds" | "time_not_allowed" | null} InvalidDateDetail */

const tzFormatterCache = new Map();

/** @param {string | undefined} timezone */
export const resolveTimezone = (timezone) =>
  timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

/** @param {string | undefined} locale */
export const resolveLocale = (locale) =>
  locale || (typeof navigator !== "undefined" ? navigator.language : undefined) || undefined;

/** @param {number} n @param {number} [size=2] */
export const pad = (n, size = 2) => String(n).padStart(size, "0");

/** @param {number} year @param {number} month */
export const daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();

/** @param {number} year @param {number} month @param {number} day */
export const isValidDate = (year, month, day) =>
  month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month);

/** @param {PlainDate} d */
export const formatISODate = (d) => `${d.year}-${pad(d.month)}-${pad(d.day)}`;

/**
 * @param {string | undefined | null} str
 * @returns {PlainDate | null}
 */
export function parseISODate(str) {
  const m = str?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  return isValidDate(year, month, day) ? { year, month, day } : null;
}

/**
 * @param {PlainDate} a
 * @param {PlainDate} b
 * @returns {-1 | 0 | 1}
 */
export const compareDates = (a, b) =>
  /** @type {-1 | 0 | 1} */ (Math.sign(a.year - b.year || a.month - b.month || a.day - b.day));

/**
 * Shift a calendar date by years, months (clamped to end of month), and/or days.
 * @param {PlainDate} d
 * @param {{ days?: number, months?: number, years?: number }} delta
 * @returns {PlainDate}
 */
export function shiftDate(d, delta) {
  const u = new Date(Date.UTC(d.year + (delta.years || 0), d.month - 1 + (delta.months || 0), 1));
  u.setUTCDate(
    Math.min(d.day, daysInMonth(u.getUTCFullYear(), u.getUTCMonth() + 1)) + (delta.days || 0),
  );
  return { year: u.getUTCFullYear(), month: u.getUTCMonth() + 1, day: u.getUTCDate() };
}

/** @param {PlainDate} d @param {number} firstDayOfWeek @returns {PlainDate} */
export function startOfWeek(d, firstDayOfWeek) {
  const dow = new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay();
  return shiftDate(d, { days: -((dow - firstDayOfWeek + 7) % 7) });
}

/** @param {PlainDate} d @param {number} firstDayOfWeek @returns {PlainDate} */
export const endOfWeek = (d, firstDayOfWeek) =>
  shiftDate(startOfWeek(d, firstDayOfWeek), { days: 6 });

/**
 * Generate a 2D array of weeks (7 CalendarCells each) for a calendar month using pure UTC math.
 * @param {number} year
 * @param {number} month 1-12
 * @param {number} [firstDayOfWeek=0]
 * @returns {CalendarCell[][]}
 */
export function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const start = ((firstDayOfWeek % 7) + 7) % 7;
  const leading = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - start + 7) % 7;
  /** @type {CalendarCell[][]} */
  const weeks = [];
  let offset = 1 - leading;

  for (let w = 0; w < 6; w += 1) {
    /** @type {CalendarCell[]} */
    const week = [];
    for (let d = 0; d < 7; d += 1, offset += 1) {
      const u = new Date(Date.UTC(year, month - 1, offset));
      const cy = u.getUTCFullYear();
      const cm = u.getUTCMonth() + 1;
      const cd = u.getUTCDate();
      week.push({
        year: cy,
        month: cm,
        day: cd,
        iso: formatISODate({ year: cy, month: cm, day: cd }),
        inMonth: cy === year && cm === month,
      });
    }
    weeks.push(week);
  }
  return weeks;
}

/**
 * Auto-detect first day of week (0 = Sunday .. 6 = Saturday) for a locale.
 * @param {string | undefined} locale
 */
export function getFirstDayOfWeek(locale) {
  if (!locale || typeof Intl === "undefined" || typeof Intl.Locale !== "function") return 0;
  try {
    const loc = new Intl.Locale(locale);
    // @ts-ignore getWeekInfo is standard; weekInfo is legacy Safari/Chrome
    const info = loc.getWeekInfo?.() || loc.weekInfo;
    if (typeof info?.firstDay === "number") return info.firstDay % 7;
  } catch {}
  return 0;
}

/**
 * @param {string | undefined} locale
 * @param {Intl.DateTimeFormatOptions} opts
 */
const fmtUTC = (locale, opts) => new Intl.DateTimeFormat(locale, { ...opts, timeZone: "UTC" });

/**
 * @param {string | undefined} locale
 * @param {number} firstDayOfWeek
 */
export function getLocalizedWeekdays(locale, firstDayOfWeek) {
  const shortFmt = fmtUTC(locale, { weekday: "short" });
  const longFmt = fmtUTC(locale, { weekday: "long" });
  return Array.from({ length: 7 }, (_, i) => {
    const sample = new Date(Date.UTC(2024, 0, 7 + ((firstDayOfWeek + i) % 7)));
    return { short: shortFmt.format(sample), long: longFmt.format(sample) };
  });
}

/** @param {string | undefined} locale */
export function getLocalizedMonths(locale) {
  const fmt = fmtUTC(locale, { month: "long" });
  return Array.from({ length: 12 }, (_, m) => fmt.format(new Date(Date.UTC(2024, m, 15))));
}

/** @param {number} year @param {number} month @param {string | undefined} locale */
export const getLocalizedMonthLabel = (year, month, locale) =>
  fmtUTC(locale, { month: "long", year: "numeric" }).format(
    new Date(Date.UTC(year, month - 1, 15)),
  );

/** @param {PlainDate} d @param {string | undefined} locale */
export const getLocalizedDayAriaLabel = (d, locale) =>
  fmtUTC(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(
    new Date(Date.UTC(d.year, d.month - 1, d.day)),
  );

/**
 * Resolve a concise display name for an IANA timezone (e.g. "EST", "EDT", "GMT+4", "UTC").
 * @param {Date} date
 * @param {string} timezone
 * @param {string | undefined} locale
 */
export function getShortTimeZoneName(date, timezone, locale) {
  try {
    const part = new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      timeZoneName: "short",
    })
      .formatToParts(date)
      .find((p) => p.type === "timeZoneName")?.value;
    return part || timezone;
  } catch {
    return timezone;
  }
}

/** @param {string} timezone */
function getTzFormatter(timezone) {
  let fmt = tzFormatterCache.get(timezone);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      calendar: "iso8601",
      numberingSystem: "latn",
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    tzFormatterCache.set(timezone, fmt);
  }
  return fmt;
}

/**
 * @param {number} epochMs
 * @param {string} timezone
 * @returns {ZonedDateTimeParts}
 */
export function getZonedParts(epochMs, timezone) {
  /** @type {Record<string, number>} */
  const p = {};
  for (const { type, value } of getTzFormatter(timezone).formatToParts(new Date(epochMs))) {
    if (type !== "literal") p[type] = +value;
  }
  return {
    year: p.year || 0,
    month: p.month || 1,
    day: p.day || 1,
    hour: p.hour || 0,
    minute: p.minute || 0,
    second: p.second || 0,
  };
}

/** @param {Date} date @param {string} timezone @returns {CalendarDate} */
export function getCalendarDateInTimeZone(date, timezone) {
  try {
    const p = getZonedParts(date.getTime(), timezone);
    if (p.year && p.month && p.day) {
      return {
        year: p.year,
        month: p.month,
        day: p.day,
        weekday: new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay(),
      };
    }
  } catch {}
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay(),
  };
}

/**
 * Extract PlainDate + time parts (including milliseconds) from an ISO value.
 * @param {string | undefined} value
 * @param {"date" | "datetime"} mode
 * @param {string} timezone
 * @returns {(ZonedDateTimeParts & { millisecond: number }) | null}
 */
export function isoToCalendarParts(value, mode, timezone) {
  if (!value) return null;
  const ms = mode === "datetime" ? Date.parse(value) : Number.NaN;
  if (Number.isNaN(ms)) {
    const p = parseISODate(value);
    return p ? { ...p, hour: 0, minute: 0, second: 0, millisecond: 0 } : null;
  }
  const millisecond = new Date(ms).getUTCMilliseconds();
  try {
    return { ...getZonedParts(ms, timezone), millisecond };
  } catch {
    const d = new Date(ms);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      second: d.getUTCSeconds(),
      millisecond,
    };
  }
}

/**
 * Compute timezone offset in milliseconds (local - UTC) for an epoch timestamp.
 * @param {number} epochMs
 * @param {string} timezone
 */
export function getOffsetMs(epochMs, timezone) {
  const baseMs = Math.trunc(epochMs / 1000) * 1000;
  const z = getZonedParts(baseMs, timezone);
  return Date.UTC(z.year, z.month - 1, z.day, z.hour, z.minute, z.second) - baseMs;
}

/**
 * Convert local wall-clock parts in an IANA timezone to a UTC ISO string.
 * Returns `{ iso: null, dstGap: true }` when the local time falls in a DST spring-forward gap.
 *
 * @param {ZonedDateTimeParts} parts
 * @param {string} timezone
 * @param {number} [millisecond=0]
 * @returns {{ iso: string | null, dstGap: boolean }}
 */
export function calendarPartsToUTCISO(parts, timezone, millisecond = 0) {
  const desired = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    0,
  );
  try {
    let guess = desired;
    for (let i = 0; i < 3; i += 1) {
      const next = desired - getOffsetMs(guess, timezone);
      if (next === guess) break;
      guess = next;
    }
    const finalEpoch = guess + millisecond;
    const c = getZonedParts(finalEpoch, timezone);
    if (
      c.year !== parts.year ||
      c.month !== parts.month ||
      c.day !== parts.day ||
      c.hour !== parts.hour ||
      c.minute !== parts.minute ||
      c.second !== parts.second
    ) {
      return { iso: null, dstGap: true };
    }
    return { iso: new Date(finalEpoch).toISOString(), dstGap: false };
  } catch {
    return { iso: new Date(desired + millisecond).toISOString(), dstGap: false };
  }
}

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Format an ISO bound value concisely for out-of-bounds validation messages.
 * @param {string | undefined} iso
 * @param {"date" | "datetime"} mode
 * @param {string} timezone
 * @param {boolean} [allowSeconds=false]
 */
export function formatBoundLabel(iso, mode, timezone, allowSeconds = false) {
  const p = isoToCalendarParts(iso, mode, timezone);
  if (!p) return null;
  const datePart = `${SHORT_MONTHS[p.month - 1] || "Jan"} ${p.day}, ${p.year}`;
  if (mode === "date") return datePart;
  const sec = allowSeconds && p.second !== 0 ? `:${pad(p.second)}` : "";
  return `${datePart}, ${p.hour % 12 || 12}:${pad(p.minute)}${sec} ${p.hour >= 12 ? "PM" : "AM"}`;
}

/**
 * @param {InvalidDateDetail} detail
 * @param {string | null} [timezone]
 * @param {{ minLabel?: string | null, maxLabel?: string | null }} [bounds]
 */
export function formatInvalidDateMessage(detail, timezone, bounds) {
  if (detail === "dst_gap")
    return `Invalid time (skipped for daylight saving in ${timezone || "selected timezone"})`;
  if (detail === "invalid_date") return "Invalid calendar date";
  if (detail === "time_not_allowed") return "Enter a date (this field is date-only)";
  if (detail === "out_of_bounds") {
    if (bounds?.minLabel && bounds?.maxLabel) {
      return `Must be between ${bounds.minLabel} and ${bounds.maxLabel}`;
    }
    if (bounds?.minLabel) return `Must be on or after ${bounds.minLabel}`;
    if (bounds?.maxLabel) return `Must be on or before ${bounds.maxLabel}`;
    return "Outside allowed date range";
  }
  return null;
}

/**
 * Check whether a calendar date is allowed given inclusive min/max ISO bounds.
 * In datetime mode, a day is enabled as long as ANY instant on that day falls within bounds.
 *
 * @param {PlainDate} date
 * @param {{ minDate: PlainDate | null, maxDate: PlainDate | null, mode: "date" | "datetime", minValue?: string, maxValue?: string, timezone: string }} opts
 */
export function isCalendarDateAllowed(
  date,
  { minDate, maxDate, mode, minValue, maxValue, timezone },
) {
  if (mode === "date") {
    return (
      (!minDate || compareDates(date, minDate) >= 0) &&
      (!maxDate || compareDates(date, maxDate) <= 0)
    );
  }
  const minMs = minValue ? Date.parse(minValue) : Number.NaN;
  const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
  if (Number.isNaN(minMs) && Number.isNaN(maxMs)) return true;

  const dayStart =
    calendarPartsToUTCISO({ ...date, hour: 0, minute: 0, second: 0 }, timezone, 0).iso ||
    calendarPartsToUTCISO({ ...date, hour: 1, minute: 0, second: 0 }, timezone, 0).iso;
  const dayEnd = calendarPartsToUTCISO(
    { ...date, hour: 23, minute: 59, second: 59 },
    timezone,
    999,
  ).iso;
  const startMs = dayStart ? Date.parse(dayStart) : Number.NaN;
  const endMs = dayEnd ? Date.parse(dayEnd) : Number.NaN;

  return (
    (Number.isNaN(minMs) || Number.isNaN(endMs) || endMs >= minMs) &&
    (Number.isNaN(maxMs) || Number.isNaN(startMs) || startMs <= maxMs)
  );
}
