/**
 * Parse and validate user date/datetime text in a single pass, returning ranked
 * suggestions together with validation status and specific error details.
 *
 * @param {string} input
 * @param {DateParserOptions} [options]
 * @returns {ParseDateResult}
 */
export function parseDate(input: string, options?: DateParserOptions): ParseDateResult;
/**
 * Compute an inline ghost-text completion tail for partially typed natural-language
 * date words (e.g. "tom" -> "orrow", "next fr" -> "iday", "30 d" -> "ays").
 *
 * @param {string} input
 * @returns {string}
 */
export function getDateGhostCompletion(input: string): string;
/**
 * Convert an ISO value back to a display label without running the NLP parser.
 *
 * @param {string} value - ISO string: "2026-03-25" (date) or "2026-03-25T06:00:00.000Z" (datetime)
 * @param {Object} [options]
 * @param {DateParserMode} [options.mode="date"]
 * @param {string} [options.timezone]
 * @param {boolean} [options.allowSeconds=false]
 * @param {boolean} [options.allowMilliseconds=false]
 * @param {(suggestion: { year: number, month: number, day: number, hour: number, minute: number, second: number, millisecond: number, timezone: string, mode: DateParserMode }) => string} [options.labelFormatter]
 * @returns {string} The display label, or "" if the value cannot be parsed
 */
export function isoToDisplayLabel(value: string, options?: {
    mode?: DateParserMode | undefined;
    timezone?: string | undefined;
    allowSeconds?: boolean | undefined;
    allowMilliseconds?: boolean | undefined;
    labelFormatter?: ((suggestion: {
        year: number;
        month: number;
        day: number;
        hour: number;
        minute: number;
        second: number;
        millisecond: number;
        timezone: string;
        mode: DateParserMode;
    }) => string) | undefined;
}): string;
export type DateParserMode = "date" | "datetime";
export type DateBoundaryPreference = "start" | "end";
export type DateDayPreference = "past" | "future";
export type DateOrder = "auto" | "MDY" | "DMY" | "YMD";
export type InferredBoundary = "none" | "startOfDay" | "endOfDay" | "startOfWeek" | "endOfWeek" | "startOfMonth" | "endOfMonth" | "startOfYear" | "endOfYear";
export type InvalidDateDetail = import("./calendarUtils.js").InvalidDateDetail;
export type CalendarDate = import("./calendarUtils.js").CalendarDate;
export type DateParserOptions = {
    mode?: DateParserMode | undefined;
    timeFavor?: DateBoundaryPreference | undefined;
    dayFavor?: DateDayPreference | undefined;
    timezone?: string | undefined;
    now?: Date | undefined;
    locale?: string | undefined;
    dateOrder?: DateOrder | undefined;
    allowSeconds?: boolean | undefined;
    allowMilliseconds?: boolean | undefined;
    includeDefaultOption?: boolean | undefined;
    defaultDate?: Date | undefined;
    minValue?: string | undefined;
    maxValue?: string | undefined;
    maxOptions?: number | undefined;
    required?: boolean | undefined;
};
export type DateSuggestion = {
    label: string;
    hint: string;
    value: string;
    score: number;
    timezone: string;
    mode: DateParserMode;
    inferredBoundary: InferredBoundary;
    inferredYear: boolean;
    inferredMonth: boolean;
    inferredDay: boolean;
    inferredTime: boolean;
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
    millisecond: number;
};
export type ParseDateResult = {
    /**
     * Ranked date/datetime suggestions
     */
    suggestions: DateSuggestion[];
    /**
     * True when input has no non-whitespace characters
     */
    isEmpty: boolean;
    /**
     * True when input is valid (empty is valid unless `required` is true)
     */
    isValid: boolean;
    /**
     * Failure category when `isValid` is false
     */
    reason: "empty" | "invalid" | null;
    /**
     * Specific failure code (`"dst_gap" | "invalid_date" | "out_of_bounds" | "time_not_allowed" | null`)
     */
    invalidDetail: InvalidDateDetail;
    /**
     * Human-readable error message when `invalidDetail` is set
     */
    error: string | null;
};
export type ResolvedOpts = {
    mode: DateParserMode;
    timeFavor: DateBoundaryPreference;
    dayFavor: DateDayPreference;
    now: Date;
    defaultDate: Date;
    includeDefault: boolean;
    timezone: string;
    order: DateOrder;
    allowS: boolean;
    allowMs: boolean;
    min: number | null;
    max: number | null;
    minIso: string | undefined;
    maxIso: string | undefined;
    maxOpts: number;
};
export type ParsedTime = {
    hour: number;
    minute: number;
    second: number;
    millisecond: number;
    used: Set<number>;
    assumed: boolean;
    hadS: boolean;
    hadMs: boolean;
};
export type ParsedDate = {
    year: number;
    month: number;
    day: number;
    used: Set<number>;
    exY: boolean;
    exM: boolean;
    exD: boolean;
    ambig: boolean;
    orderTag: "" | "M/D" | "D/M";
    pen: number;
    part: boolean;
    boundary: InferredBoundary;
    weekday: number | null;
};
