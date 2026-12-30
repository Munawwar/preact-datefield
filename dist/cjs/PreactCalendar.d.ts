/** @param {PreactCalendarProps} props */
export default function PreactCalendar({ id: idProp, className, mode, value, onChange, onClose, timeFavor, timezone: timezoneProp, locale: localeProp, firstDayOfWeek: firstDayProp, allowSeconds, minValue, maxValue, theme, autoFocus, showCloseButton, inNativeDialog, now, }: PreactCalendarProps): import("preact").JSX.Element;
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
     * Current ISO value
     */
    value?: string | undefined;
    /**
     * Called when a date/time is selected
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
     * Minimum allowed ISO value (inclusive)
     */
    minValue?: string | undefined;
    /**
     * Maximum allowed ISO value (inclusive)
     */
    maxValue?: string | undefined;
    /**
     * Theme
     */
    theme?: "inherit" | "light" | "dark" | "system" | undefined;
    /**
     * Focus the active calendar day button on mount
     */
    autoFocus?: boolean | undefined;
    /**
     * Show an accessible X close button (used in mobile modal)
     */
    showCloseButton?: boolean | undefined;
    /**
     * Skip redundant role="dialog" when wrapped in a native <dialog>
     */
    inNativeDialog?: boolean | undefined;
    /**
     * Optional reference clock (primarily for tests)
     */
    now?: Date | undefined;
};
