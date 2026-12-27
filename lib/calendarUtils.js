/**
 * Pure UTC calendar grid math, date navigation, Intl localization, and lightweight
 * timezone conversion helpers for PreactCalendar (zero runtime dependencies).
 */

/**
 * @typedef {Object} PlainDate
 * @property {number} year
 * @property {number} month 1-12
 * @property {number} day 1-31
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

const tzFormatterCache = new Map();

/**
 * @param {number} n
 * @param {number} [size=2]
 */
function pad(n, size = 2) {
  return String(n).padStart(size, "0");
}

/**
 * @param {number} year
 * @param {number} month 1-12
 */
export function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * @param {PlainDate} date
 * @returns {string}
 */
export function formatISODate(date) {
  return `${date.year}-${pad(date.month)}-${pad(date.day)}`;
}

/**
 * @param {string | undefined | null} str
 * @returns {PlainDate | null}
 */
export function parseISODate(str) {
  if (!str) return null;
  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

/**
 * @param {PlainDate} a
 * @param {PlainDate} b
 * @returns {-1 | 0 | 1}
 */
export function compareDates(a, b) {
  if (a.year !== b.year) return a.year < b.year ? -1 : 1;
  if (a.month !== b.month) return a.month < b.month ? -1 : 1;
  if (a.day !== b.day) return a.day < b.day ? -1 : 1;
  return 0;
}

/**
 * @param {PlainDate} date
 * @param {number} deltaDays
 * @returns {PlainDate}
 */
export function addDays(date, deltaDays) {
  const d = new Date(Date.UTC(date.year, date.month - 1, date.day + deltaDays));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

/**
 * @param {PlainDate} date
 * @param {number} deltaMonths
 * @returns {PlainDate}
 */
export function addMonths(date, deltaMonths) {
  const probe = new Date(Date.UTC(date.year, date.month - 1 + deltaMonths, 1));
  const year = probe.getUTCFullYear();
  const month = probe.getUTCMonth() + 1;
  return { year, month, day: Math.min(date.day, daysInMonth(year, month)) };
}

/**
 * @param {PlainDate} date
 * @param {number} deltaYears
 * @returns {PlainDate}
 */
export function addYears(date, deltaYears) {
  const year = date.year + deltaYears;
  return { year, month: date.month, day: Math.min(date.day, daysInMonth(year, date.month)) };
}

/**
 * @param {PlainDate} date
 * @param {number} firstDayOfWeek 0 (Sun) .. 6 (Sat)
 * @returns {PlainDate}
 */
export function startOfWeek(date, firstDayOfWeek) {
  const dow = new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();
  const offset = (dow - firstDayOfWeek + 7) % 7;
  return addDays(date, -offset);
}

/**
 * @param {PlainDate} date
 * @param {number} firstDayOfWeek 0 (Sun) .. 6 (Sat)
 * @returns {PlainDate}
 */
export function endOfWeek(date, firstDayOfWeek) {
  return addDays(startOfWeek(date, firstDayOfWeek), 6);
}

/**
 * Generate a 2D array of weeks (7 CalendarCells each) for a calendar month using pure UTC math.
 * Inspired by lukeed/calendarize, extended with adjacent-month dates and ISO strings.
 *
 * @param {number} year
 * @param {number} month 1-12
 * @param {number} [firstDayOfWeek=0] 0 (Sun) .. 6 (Sat)
 * @returns {CalendarCell[][]}
 */
export function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const normalizedStart = ((firstDayOfWeek % 7) + 7) % 7;
  const firstDow = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const leading = (firstDow - normalizedStart + 7) % 7;
  const totalDays = daysInMonth(year, month);
  const weekCount = Math.ceil((leading + totalDays) / 7);

  /** @type {CalendarCell[][]} */
  const weeks = [];
  let offset = 1 - leading;

  for (let w = 0; w < weekCount; w += 1) {
    /** @type {CalendarCell[]} */
    const week = [];
    for (let d = 0; d < 7; d += 1) {
      const utc = new Date(Date.UTC(year, month - 1, offset));
      const cy = utc.getUTCFullYear();
      const cm = utc.getUTCMonth() + 1;
      const cd = utc.getUTCDate();
      week.push({
        year: cy,
        month: cm,
        day: cd,
        iso: formatISODate({ year: cy, month: cm, day: cd }),
        inMonth: cy === year && cm === month,
      });
      offset += 1;
    }
    weeks.push(week);
  }
  return weeks;
}

/**
 * Auto-detect first day of week (0 = Sunday .. 6 = Saturday) for a locale.
 * @param {string | undefined} locale
 * @returns {number}
 */
export function getFirstDayOfWeek(locale) {
  if (!locale || typeof Intl === "undefined" || typeof Intl.Locale !== "function") return 0;
  try {
    const loc = new Intl.Locale(locale);
    // @ts-ignore getWeekInfo is standard in modern engines; weekInfo is legacy Safari/Chrome
    const info = typeof loc.getWeekInfo === "function" ? loc.getWeekInfo() : loc.weekInfo;
    if (info && typeof info.firstDay === "number") {
      return info.firstDay % 7;
    }
  } catch (_error) {}
  return 0;
}

/**
 * @param {string | undefined} locale
 * @param {number} firstDayOfWeek
 * @returns {Array<{ short: string, long: string }>}
 */
export function getLocalizedWeekdays(locale, firstDayOfWeek) {
  const shortFmt = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  const longFmt = new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" });
  const out = [];
  // 2024-01-07 is a Sunday in UTC
  for (let i = 0; i < 7; i += 1) {
    const dayIndex = (firstDayOfWeek + i) % 7;
    const sample = new Date(Date.UTC(2024, 0, 7 + dayIndex));
    out.push({ short: shortFmt.format(sample), long: longFmt.format(sample) });
  }
  return out;
}

/**
 * @param {string | undefined} locale
 * @returns {string[]}
 */
export function getLocalizedMonths(locale) {
  const fmt = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
  const out = [];
  for (let m = 0; m < 12; m += 1) {
    out.push(fmt.format(new Date(Date.UTC(2024, m, 15))));
  }
  return out;
}

/**
 * @param {number} year
 * @param {number} month 1-12
 * @param {string | undefined} locale
 */
export function getLocalizedMonthLabel(year, month, locale) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 15)));
}

/**
 * @param {PlainDate} date
 * @param {string | undefined} locale
 */
export function getLocalizedDayAriaLabel(date, locale) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
}

/**
 * @param {string} timezone
 */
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
  const parts = {};
  for (const part of getTzFormatter(timezone).formatToParts(new Date(epochMs))) {
    if (
      part.type === "year" ||
      part.type === "month" ||
      part.type === "day" ||
      part.type === "hour" ||
      part.type === "minute" ||
      part.type === "second"
    ) {
      parts[part.type] = Number(part.value);
    }
  }
  return {
    year: parts.year || 0,
    month: parts.month || 1,
    day: parts.day || 1,
    hour: parts.hour || 0,
    minute: parts.minute || 0,
    second: parts.second || 0,
  };
}

/**
 * @param {string} timezone
 * @param {Date} [now]
 * @returns {PlainDate}
 */
export function getTodayInTimezone(timezone, now = new Date()) {
  try {
    const p = getZonedParts(now.getTime(), timezone);
    return { year: p.year, month: p.month, day: p.day };
  } catch (_error) {
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() };
  }
}

/**
 * Extract PlainDate + time parts from an ISO value in date or datetime mode.
 * @param {string | undefined} value
 * @param {"date" | "datetime"} mode
 * @param {string} timezone
 * @returns {ZonedDateTimeParts | null}
 */
export function isoToCalendarParts(value, mode, timezone) {
  if (!value) return null;
  if (mode === "date") {
    const parsed = parseISODate(value);
    if (!parsed) return null;
    return { ...parsed, hour: 0, minute: 0, second: 0 };
  }
  const ms = Date.parse(value);
  if (Number.isNaN(ms)) {
    const parsed = parseISODate(value);
    if (!parsed) return null;
    return { ...parsed, hour: 0, minute: 0, second: 0 };
  }
  try {
    return getZonedParts(ms, timezone);
  } catch (_error) {
    const d = new Date(ms);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      second: d.getUTCSeconds(),
    };
  }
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
  try {
    const desiredAsUTC = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
      0,
    );
    let guess = desiredAsUTC;
    for (let i = 0; i < 3; i += 1) {
      const baseMs = Math.trunc(guess / 1000) * 1000;
      const z = getZonedParts(baseMs, timezone);
      const offsetMs = Date.UTC(z.year, z.month - 1, z.day, z.hour, z.minute, z.second) - baseMs;
      const next = desiredAsUTC - offsetMs;
      if (next === guess) break;
      guess = next;
    }
    const finalEpoch = guess + millisecond;
    const check = getZonedParts(finalEpoch, timezone);
    if (
      check.year !== parts.year ||
      check.month !== parts.month ||
      check.day !== parts.day ||
      check.hour !== parts.hour ||
      check.minute !== parts.minute ||
      check.second !== parts.second
    ) {
      return { iso: null, dstGap: true };
    }
    return { iso: new Date(finalEpoch).toISOString(), dstGap: false };
  } catch (_error) {
    return {
      iso: new Date(
        Date.UTC(
          parts.year,
          parts.month - 1,
          parts.day,
          parts.hour,
          parts.minute,
          parts.second,
          millisecond,
        ),
      ).toISOString(),
      dstGap: false,
    };
  }
}

/**
 * Check whether a calendar date is allowed given min/max ISO bounds.
 * In datetime mode, a day is enabled as long as ANY instant on that day falls within bounds.
 *
 * @param {PlainDate} date
 * @param {{ minDate: PlainDate | null, maxDate: PlainDate | null, bounds: "inclusive" | "exclusive", mode: "date" | "datetime", minValue?: string, maxValue?: string, timezone: string }} opts
 * @returns {boolean}
 */
export function isCalendarDateAllowed(date, opts) {
  const { minDate, maxDate, bounds, mode, minValue, maxValue, timezone } = opts;
  if (mode === "date") {
    if (minDate) {
      const cmp = compareDates(date, minDate);
      if (bounds === "exclusive" ? cmp <= 0 : cmp < 0) return false;
    }
    if (maxDate) {
      const cmp = compareDates(date, maxDate);
      if (bounds === "exclusive" ? cmp >= 0 : cmp > 0) return false;
    }
    return true;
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

  if (!Number.isNaN(minMs) && !Number.isNaN(endMs)) {
    if (bounds === "exclusive" ? endMs <= minMs : endMs < minMs) return false;
  }
  if (!Number.isNaN(maxMs) && !Number.isNaN(startMs)) {
    if (bounds === "exclusive" ? startMs >= maxMs : startMs > maxMs) return false;
  }
  return true;
}
