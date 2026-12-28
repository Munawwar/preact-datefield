/**
 * @param {number} n
 * @param {number} [size=2]
 */
export function pad(n: number, size?: number): string;
/**
 * @param {number} year
 * @param {number} month 1-12
 */
export function daysInMonth(year: number, month: number): number;
/**
 * @param {PlainDate} date
 * @returns {string}
 */
export function formatISODate(date: PlainDate): string;
/**
 * @param {string | undefined | null} str
 * @returns {PlainDate | null}
 */
export function parseISODate(str: string | undefined | null): PlainDate | null;
/**
 * @param {PlainDate} a
 * @param {PlainDate} b
 * @returns {-1 | 0 | 1}
 */
export function compareDates(a: PlainDate, b: PlainDate): -1 | 0 | 1;
/**
 * @param {PlainDate} date
 * @param {number} deltaDays
 * @returns {PlainDate}
 */
export function addDays(date: PlainDate, deltaDays: number): PlainDate;
/**
 * @param {PlainDate} date
 * @param {number} deltaMonths
 * @returns {PlainDate}
 */
export function addMonths(date: PlainDate, deltaMonths: number): PlainDate;
/**
 * @param {PlainDate} date
 * @param {number} deltaYears
 * @returns {PlainDate}
 */
export function addYears(date: PlainDate, deltaYears: number): PlainDate;
/**
 * @param {PlainDate} date
 * @param {number} firstDayOfWeek 0 (Sun) .. 6 (Sat)
 * @returns {PlainDate}
 */
export function startOfWeek(date: PlainDate, firstDayOfWeek: number): PlainDate;
/**
 * @param {PlainDate} date
 * @param {number} firstDayOfWeek 0 (Sun) .. 6 (Sat)
 * @returns {PlainDate}
 */
export function endOfWeek(date: PlainDate, firstDayOfWeek: number): PlainDate;
/**
 * Generate a 2D array of weeks (7 CalendarCells each) for a calendar month using pure UTC math.
 * Inspired by lukeed/calendarize, extended with adjacent-month dates and ISO strings.
 *
 * @param {number} year
 * @param {number} month 1-12
 * @param {number} [firstDayOfWeek=0] 0 (Sun) .. 6 (Sat)
 * @returns {CalendarCell[][]}
 */
export function getCalendarMonthGrid(year: number, month: number, firstDayOfWeek?: number): CalendarCell[][];
/**
 * Auto-detect first day of week (0 = Sunday .. 6 = Saturday) for a locale.
 * @param {string | undefined} locale
 * @returns {number}
 */
export function getFirstDayOfWeek(locale: string | undefined): number;
/**
 * @param {string | undefined} locale
 * @param {number} firstDayOfWeek
 * @returns {Array<{ short: string, long: string }>}
 */
export function getLocalizedWeekdays(locale: string | undefined, firstDayOfWeek: number): Array<{
    short: string;
    long: string;
}>;
/**
 * @param {string | undefined} locale
 * @returns {string[]}
 */
export function getLocalizedMonths(locale: string | undefined): string[];
/**
 * @param {number} year
 * @param {number} month 1-12
 * @param {string | undefined} locale
 */
export function getLocalizedMonthLabel(year: number, month: number, locale: string | undefined): string;
/**
 * @param {PlainDate} date
 * @param {string | undefined} locale
 */
export function getLocalizedDayAriaLabel(date: PlainDate, locale: string | undefined): string;
/**
 * @param {number} epochMs
 * @param {string} timezone
 * @returns {ZonedDateTimeParts}
 */
export function getZonedParts(epochMs: number, timezone: string): ZonedDateTimeParts;
/**
 * @param {string} timezone
 * @param {Date} [now]
 * @returns {PlainDate}
 */
export function getTodayInTimezone(timezone: string, now?: Date): PlainDate;
/**
 * Extract PlainDate + time parts from an ISO value in date or datetime mode.
 * @param {string | undefined} value
 * @param {"date" | "datetime"} mode
 * @param {string} timezone
 * @returns {ZonedDateTimeParts | null}
 */
export function isoToCalendarParts(value: string | undefined, mode: "date" | "datetime", timezone: string): ZonedDateTimeParts | null;
/**
 * Compute timezone offset in milliseconds (local - UTC) for an epoch timestamp.
 *
 * @param {number} epochMs
 * @param {string} timezone
 * @returns {number}
 */
export function getOffsetMs(epochMs: number, timezone: string): number;
/**
 * Convert local wall-clock parts in an IANA timezone to a UTC ISO string.
 * Returns `{ iso: null, dstGap: true }` when the local time falls in a DST spring-forward gap.
 *
 * @param {ZonedDateTimeParts} parts
 * @param {string} timezone
 * @param {number} [millisecond=0]
 * @returns {{ iso: string | null, dstGap: boolean }}
 */
export function calendarPartsToUTCISO(parts: ZonedDateTimeParts, timezone: string, millisecond?: number): {
    iso: string | null;
    dstGap: boolean;
};
/**
 * Check whether a calendar date is allowed given inclusive min/max ISO bounds.
 * In datetime mode, a day is enabled as long as ANY instant on that day falls within bounds.
 *
 * @param {PlainDate} date
 * @param {{ minDate: PlainDate | null, maxDate: PlainDate | null, mode: "date" | "datetime", minValue?: string, maxValue?: string, timezone: string }} opts
 * @returns {boolean}
 */
export function isCalendarDateAllowed(date: PlainDate, opts: {
    minDate: PlainDate | null;
    maxDate: PlainDate | null;
    mode: "date" | "datetime";
    minValue?: string;
    maxValue?: string;
    timezone: string;
}): boolean;
export type PlainDate = {
    year: number;
    /**
     * 1-12
     */
    month: number;
    /**
     * 1-31
     */
    day: number;
};
export type CalendarCell = {
    year: number;
    /**
     * 1-12
     */
    month: number;
    /**
     * 1-31
     */
    day: number;
    /**
     * YYYY-MM-DD
     */
    iso: string;
    inMonth: boolean;
};
export type ZonedDateTimeParts = {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
};
