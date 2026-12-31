/**
 * @param {string | undefined | null} str
 * @returns {PlainDate | null}
 */
export function parseISODate(str: string | undefined | null): PlainDate | null;
/**
 * Shift a calendar date by years, months (clamped to end of month), and/or days.
 * @param {PlainDate} d
 * @param {{ days?: number, months?: number, years?: number }} delta
 * @returns {PlainDate}
 */
export function shiftDate(d: PlainDate, delta: {
    days?: number;
    months?: number;
    years?: number;
}): PlainDate;
/** @param {PlainDate} d @param {number} firstDayOfWeek @returns {PlainDate} */
export function startOfWeek(d: PlainDate, firstDayOfWeek: number): PlainDate;
/**
 * Generate a 2D array of weeks (7 CalendarCells each) for a calendar month using pure UTC math.
 * @param {number} year
 * @param {number} month 1-12
 * @param {number} [firstDayOfWeek=0]
 * @returns {CalendarCell[][]}
 */
export function getCalendarMonthGrid(year: number, month: number, firstDayOfWeek?: number): CalendarCell[][];
/**
 * Auto-detect first day of week (0 = Sunday .. 6 = Saturday) for a locale.
 * @param {string | undefined} locale
 */
export function getFirstDayOfWeek(locale: string | undefined): number;
/**
 * @param {string | undefined} locale
 * @param {number} firstDayOfWeek
 */
export function getLocalizedWeekdays(locale: string | undefined, firstDayOfWeek: number): {
    short: string;
    long: string;
}[];
/** @param {string | undefined} locale */
export function getLocalizedMonths(locale: string | undefined): string[];
/**
 * Resolve a concise display name for an IANA timezone (e.g. "EST", "EDT", "GMT+4", "UTC").
 * @param {Date} date
 * @param {string} timezone
 * @param {string | undefined} locale
 */
export function getShortTimeZoneName(date: Date, timezone: string, locale: string | undefined): string;
/**
 * @param {number} epochMs
 * @param {string} timezone
 * @returns {ZonedDateTimeParts}
 */
export function getZonedParts(epochMs: number, timezone: string): ZonedDateTimeParts;
/** @param {Date} date @param {string} timezone @returns {CalendarDate} */
export function getCalendarDateInTimeZone(date: Date, timezone: string): CalendarDate;
/**
 * Extract PlainDate + time parts (including milliseconds) from an ISO value.
 * @param {string | undefined} value
 * @param {"date" | "datetime"} mode
 * @param {string} timezone
 * @returns {(ZonedDateTimeParts & { millisecond: number }) | null}
 */
export function isoToCalendarParts(value: string | undefined, mode: "date" | "datetime", timezone: string): (ZonedDateTimeParts & {
    millisecond: number;
}) | null;
/**
 * Compute timezone offset in milliseconds (local - UTC) for an epoch timestamp.
 * @param {number} epochMs
 * @param {string} timezone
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
 * Format an ISO bound value concisely for out-of-bounds validation messages.
 * @param {string | undefined} iso
 * @param {"date" | "datetime"} mode
 * @param {string} timezone
 * @param {boolean} [allowSeconds=false]
 */
export function formatBoundLabel(iso: string | undefined, mode: "date" | "datetime", timezone: string, allowSeconds?: boolean): string | null;
/**
 * @param {InvalidDateDetail} detail
 * @param {string | null} [timezone]
 * @param {{ minLabel?: string | null, maxLabel?: string | null }} [bounds]
 */
export function formatInvalidDateMessage(detail: InvalidDateDetail, timezone?: string | null, bounds?: {
    minLabel?: string | null;
    maxLabel?: string | null;
}): string | null;
/**
 * Check whether a calendar date is allowed given inclusive min/max ISO bounds.
 * In datetime mode, a day is enabled as long as ANY instant on that day falls within bounds.
 *
 * @param {PlainDate} date
 * @param {{ minDate: PlainDate | null, maxDate: PlainDate | null, mode: "date" | "datetime", minValue?: string, maxValue?: string, timezone: string }} opts
 */
export function isCalendarDateAllowed(date: PlainDate, { minDate, maxDate, mode, minValue, maxValue, timezone }: {
    minDate: PlainDate | null;
    maxDate: PlainDate | null;
    mode: "date" | "datetime";
    minValue?: string;
    maxValue?: string;
    timezone: string;
}): boolean;
export function resolveTimezone(timezone: string | undefined): string;
export function resolveLocale(locale: string | undefined): string | undefined;
export function pad(n: number, size?: number): string;
export function daysInMonth(year: number, month: number): number;
export function isValidDate(year: number, month: number, day: number): boolean;
export function formatISODate(d: PlainDate): string;
export function compareDates(a: PlainDate, b: PlainDate): -1 | 0 | 1;
export function endOfWeek(d: PlainDate, firstDayOfWeek: number): PlainDate;
export function getLocalizedMonthLabel(year: number, month: number, locale: string | undefined): string;
export function getLocalizedDayAriaLabel(d: PlainDate, locale: string | undefined): string;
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
export type CalendarDate = PlainDate & {
    weekday: number;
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
export type InvalidDateDetail = "dst_gap" | "invalid_date" | "out_of_bounds" | "time_not_allowed" | null;
