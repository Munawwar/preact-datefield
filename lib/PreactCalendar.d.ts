/**
 * Lightweight, zero-dependency accessible Preact calendar picker.
 * Implements roving-tabindex WAI-ARIA grid navigation (inspired by WickyNilliams/cally)
 * with pure UTC month grid math (inspired by lukeed/calendarize).
 *
 * @param {PreactCalendarProps} props
 */
export default function PreactCalendar({ id: idProp, className, mode, selectionMode, value, onChange, onClose, timeFavor, timezone: timezoneProp, locale: localeProp, firstDayOfWeek: firstDayProp, allowSeconds, minValue, maxValue, bounds, months: monthsProp, theme, autoFocus, now, }: PreactCalendarProps): import("preact").JSX.Element;
export { getCalendarMonthGrid } from "./calendarUtils.js";
export type PlainDate = import("./calendarUtils.js").PlainDate;
export type PreactCalendarProps = {
    /**
     * Base id for ARIA attributes
     */
    id?: string | undefined;
    /**
     * Additional root CSS class
     */
    className?: string | undefined;
    /**
     * Date-only or datetime mode
     */
    mode?: "date" | "datetime" | undefined;
    /**
     * Single date or ISO interval range ("YYYY-MM-DD/YYYY-MM-DD")
     */
    selectionMode?: "range" | "single" | undefined;
    /**
     * Current ISO value (or "start/end" in range mode)
     */
    value?: string | undefined;
    /**
     * Called when a date/time or range is selected
     */
    onChange: (value: string) => void;
    /**
     * Called when Escape or Done closes the calendar
     */
    onClose?: (() => void) | undefined;
    /**
     * Default time boundary when picking a date in datetime mode
     */
    timeFavor?: "start" | "end" | undefined;
    /**
     * IANA timezone string
     */
    timezone?: string | undefined;
    /**
     * BCP 47 locale for month/weekday labels
     */
    locale?: string | undefined;
    /**
     * 0 (Sun) .. 6 (Sat); auto-detected from locale if omitted
     */
    firstDayOfWeek?: number | undefined;
    /**
     * Show seconds field in datetime mode
     */
    allowSeconds?: boolean | undefined;
    /**
     * Minimum allowed ISO value
     */
    minValue?: string | undefined;
    /**
     * Maximum allowed ISO value
     */
    maxValue?: string | undefined;
    /**
     * Bounds behavior for min/max
     */
    bounds?: "inclusive" | "exclusive" | undefined;
    /**
     * Number of months displayed side-by-side (1 or 2)
     */
    months?: number | undefined;
    /**
     * Theme
     */
    theme?: "light" | "dark" | "system" | undefined;
    /**
     * Focus the active calendar day button on mount
     */
    autoFocus?: boolean | undefined;
    /**
     * Optional reference clock (primarily for tests)
     */
    now?: Date | undefined;
};
