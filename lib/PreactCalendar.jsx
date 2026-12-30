import { useEffect, useId, useMemo, useRef, useState } from "preact/hooks";
import {
  calendarPartsToUTCISO,
  compareDates,
  daysInMonth,
  endOfWeek,
  formatBoundLabel,
  formatISODate,
  formatInvalidDateMessage,
  getCalendarDateInTimeZone,
  getCalendarMonthGrid,
  getFirstDayOfWeek,
  getLocalizedDayAriaLabel,
  getLocalizedMonthLabel,
  getLocalizedMonths,
  getLocalizedWeekdays,
  getShortTimeZoneName,
  isCalendarDateAllowed,
  isoToCalendarParts,
  pad,
  resolveLocale,
  resolveTimezone,
  shiftDate,
  startOfWeek,
} from "./calendarUtils.js";
import { cx, trapFocusTab } from "./utils.js";
import "./PreactCalendar.css";

/** @typedef {import("./calendarUtils.js").PlainDate} PlainDate */

/**
 * @typedef {Object} PreactCalendarProps
 * @property {string} [id] Base id for ARIA attributes
 * @property {string} [className] Additional root CSS class
 * @property {"date" | "datetime"} [mode="date"] Date-only or datetime mode
 * @property {string} [value=""] Current ISO value
 * @property {(value: string) => void} onChange Called when a date/time is selected
 * @property {() => void} [onClose] Called when Escape or Done closes the calendar
 * @property {"start" | "end"} [timeFavor="start"] Default time boundary when picking a date in datetime mode
 * @property {string} [timezone] IANA timezone string
 * @property {string} [locale] BCP 47 locale for month/weekday labels
 * @property {number} [firstDayOfWeek] 0 (Sun) .. 6 (Sat); auto-detected from locale if omitted
 * @property {boolean} [allowSeconds=false] Show seconds field in datetime mode
 * @property {string} [minValue] Minimum allowed ISO value (inclusive)
 * @property {string} [maxValue] Maximum allowed ISO value (inclusive)
 * @property {"inherit" | "light" | "dark" | "system"} [theme="inherit"] Theme
 * @property {boolean} [autoFocus=false] Focus the active calendar day button on mount
 * @property {boolean} [showCloseButton=false] Show an accessible X close button (used in mobile modal)
 * @property {boolean} [inNativeDialog=false] Skip redundant role="dialog" when wrapped in a native <dialog>
 * @property {Date} [now] Optional reference clock (primarily for tests)
 */

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const SIXTY = Array.from({ length: 60 }, (_, i) => i);

/** @param {PreactCalendarProps} props */
export default function PreactCalendar({
  id: idProp,
  className = "",
  mode = "date",
  value = "",
  onChange,
  onClose,
  timeFavor = "start",
  timezone: timezoneProp,
  locale: localeProp,
  firstDayOfWeek: firstDayProp,
  allowSeconds = false,
  minValue,
  maxValue,
  theme = "inherit",
  autoFocus = false,
  showCloseButton = false,
  inNativeDialog = false,
  now,
}) {
  const autoId = useId();
  const id = idProp || autoId;
  const timezone = resolveTimezone(timezoneProp);
  const locale = resolveLocale(localeProp);
  const firstDayOfWeek = firstDayProp ?? getFirstDayOfWeek(locale);

  const today = useMemo(
    () => getCalendarDateInTimeZone(now || new Date(), timezone),
    [timezone, now],
  );
  const parsedValue = useMemo(
    () => isoToCalendarParts(value, mode, timezone),
    [value, mode, timezone],
  );
  const minDate = useMemo(
    () => (minValue ? isoToCalendarParts(minValue, mode, timezone) : null),
    [minValue, mode, timezone],
  );
  const maxDate = useMemo(
    () => (maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null),
    [maxValue, mode, timezone],
  );

  const initialAnchor = parsedValue
    ? { year: parsedValue.year, month: parsedValue.month, day: parsedValue.day }
    : minDate && compareDates(today, minDate) < 0
      ? { year: minDate.year, month: minDate.month, day: minDate.day }
      : maxDate && compareDates(today, maxDate) > 0
        ? { year: maxDate.year, month: maxDate.month, day: maxDate.day }
        : today;

  const [viewMonth, setViewMonth] = useState(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month,
  }));
  const [focusedDate, setFocusedDate] = useState(/** @type {PlainDate} */ (initialAnchor));
  const [announcement, setAnnouncement] = useState("");
  const [timeError, setTimeError] = useState("");

  const isEndFavor = timeFavor === "end";
  const [timeParts, setTimeParts] = useState(() => ({
    hour: parsedValue ? parsedValue.hour : isEndFavor ? 23 : 0,
    minute: parsedValue ? parsedValue.minute : isEndFavor ? 59 : 0,
    second: parsedValue ? parsedValue.second : isEndFavor ? 59 : 0,
  }));

  useEffect(() => {
    if (parsedValue) {
      const { year, month, day, hour, minute, second } = parsedValue;
      setTimeParts({ hour, minute, second });
      setFocusedDate({ year, month, day });
      setViewMonth({ year, month });
      setTimeError("");
    }
  }, [parsedValue]);

  const dialogRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const dayButtonRefs = useRef(/** @type {Map<string, HTMLButtonElement>} */ (new Map()));
  const shouldFocusGridRef = useRef(autoFocus);

  useEffect(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    dayButtonRefs.current.get(formatISODate(focusedDate))?.focus({ preventScroll: true });
  }, [focusedDate]);

  /** @param {PlainDate} d */
  const isDateDisabled = (d) =>
    !isCalendarDateAllowed(d, { minDate, maxDate, mode, minValue, maxValue, timezone });

  const weekdays = useMemo(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek],
  );
  const monthNames = useMemo(() => getLocalizedMonths(locale), [locale]);

  const minYM = minDate ? minDate.year * 12 + (minDate.month - 1) : null;
  const maxYM = maxDate ? maxDate.year * 12 + (maxDate.month - 1) : null;
  const boundsInverted = minYM !== null && maxYM !== null && minYM > maxYM;
  const viewYM = viewMonth.year * 12 + (viewMonth.month - 1);
  const canGoPrev = !boundsInverted && (minYM === null || viewYM > minYM);
  const canGoNext = !boundsInverted && (maxYM === null || viewYM < maxYM);

  const yearOptions = useMemo(() => {
    const minY =
      !boundsInverted && minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100;
    const maxY =
      !boundsInverted && maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20;
    const start = Math.min(minY, viewMonth.year);
    const end = Math.max(maxY, viewMonth.year);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [boundsInverted, minDate, maxDate, today.year, viewMonth.year]);

  const monthLabel = useMemo(
    () => getLocalizedMonthLabel(viewMonth.year, viewMonth.month, locale),
    [viewMonth, locale],
  );
  const weeks = useMemo(
    () => getCalendarMonthGrid(viewMonth.year, viewMonth.month, firstDayOfWeek),
    [viewMonth, firstDayOfWeek],
  );

  /** @param {number} year @param {number} month */
  const setView = (year, month) => {
    let targetYear = year;
    let targetMonth = month;
    if (!boundsInverted) {
      const ym = year * 12 + (month - 1);
      if (minYM !== null && ym < minYM && minDate) {
        targetYear = minDate.year;
        targetMonth = minDate.month;
      } else if (maxYM !== null && ym > maxYM && maxDate) {
        targetYear = maxDate.year;
        targetMonth = maxDate.month;
      }
    }
    setViewMonth({ year: targetYear, month: targetMonth });
    setFocusedDate((d) => ({
      year: targetYear,
      month: targetMonth,
      day: Math.min(d.day, daysInMonth(targetYear, targetMonth)),
    }));
  };

  /** @param {number} delta */
  const shiftViewMonth = (delta) => {
    if ((delta < 0 && !canGoPrev) || (delta > 0 && !canGoNext)) return;
    const next = shiftDate(
      { year: viewMonth.year, month: viewMonth.month, day: 1 },
      { months: delta },
    );
    setViewMonth({ year: next.year, month: next.month });
    setFocusedDate((d) => shiftDate(d, { months: delta }));
    setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
  };

  /**
   * @param {PlainDate} date
   * @param {{ hour: number, minute: number, second: number }} time
   */
  const commitDateTime = (date, time) => {
    const msPart =
      isEndFavor && time.hour === 23 && time.minute === 59 && time.second === 59 ? 999 : 0;
    const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, msPart);
    if (!resolved.iso) {
      setTimeError(
        resolved.dstGap ? formatInvalidDateMessage("dst_gap", timezone) || "" : "Invalid time",
      );
      return;
    }
    const ms = Date.parse(resolved.iso);
    const minMs = minValue ? Date.parse(minValue) : Number.NaN;
    const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
    const belowMin = !Number.isNaN(minMs) && ms < minMs;
    const aboveMax = !Number.isNaN(maxMs) && ms > maxMs;
    if (belowMin || aboveMax) {
      setTimeError(
        formatInvalidDateMessage("out_of_bounds", null, {
          minLabel: belowMin ? formatBoundLabel(minValue, mode, timezone, allowSeconds) : null,
          maxLabel: aboveMax ? formatBoundLabel(maxValue, mode, timezone, allowSeconds) : null,
        }) || "",
      );
      return;
    }
    setTimeError("");
    onChange(resolved.iso);
  };

  /** @param {PlainDate} date */
  const handleSelectDay = (date) => {
    if (isDateDisabled(date)) return;
    setFocusedDate(date);
    if (mode === "date") {
      onChange(formatISODate(date));
      onClose?.();
      return;
    }
    commitDateTime(date, timeParts);
  };

  /** @param {import("preact/compat").KeyboardEvent<HTMLElement>} e */
  const handleGridKeyDown = (e) => {
    const d = focusedDate;
    /** @type {Record<string, () => PlainDate>} */
    const moves = {
      ArrowLeft: () => shiftDate(d, { days: -1 }),
      ArrowRight: () => shiftDate(d, { days: 1 }),
      ArrowUp: () => shiftDate(d, { days: -7 }),
      ArrowDown: () => shiftDate(d, { days: 7 }),
      Home: () => startOfWeek(d, firstDayOfWeek),
      End: () => endOfWeek(d, firstDayOfWeek),
      PageUp: () => shiftDate(d, e.shiftKey ? { years: -1 } : { months: -1 }),
      PageDown: () => shiftDate(d, e.shiftKey ? { years: 1 } : { months: 1 }),
    };
    const next = moves[e.key]?.();
    if (!next) return;
    e.preventDefault();
    shouldFocusGridRef.current = true;
    setFocusedDate(next);
    if (next.year !== viewMonth.year || next.month !== viewMonth.month) {
      setViewMonth({ year: next.year, month: next.month });
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    }
  };

  /** @param {{ hour: number, minute: number, second: number }} nextTime */
  const updateTime = (nextTime) => {
    const normalized = {
      hour: nextTime.hour,
      minute: nextTime.minute,
      second: allowSeconds
        ? nextTime.second
        : isEndFavor && nextTime.hour === 23 && nextTime.minute === 59
          ? 59
          : 0,
    };
    setTimeParts(normalized);
    const target = parsedValue
      ? { year: parsedValue.year, month: parsedValue.month, day: parsedValue.day }
      : focusedDate;
    if (!isDateDisabled(target)) commitDateTime(target, normalized);
  };

  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedIso = parsedValue ? formatISODate(parsedValue) : "";
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;
  const shortTz = useMemo(() => {
    if (mode !== "datetime") return "";
    const parsedMs = value ? Date.parse(value) : Number.NaN;
    const refDate = Number.isNaN(parsedMs)
      ? new Date(Date.UTC(focusedDate.year, focusedDate.month - 1, focusedDate.day, 12))
      : new Date(parsedMs);
    return getShortTimeZoneName(refDate, timezone, locale);
  }, [mode, value, focusedDate.year, focusedDate.month, focusedDate.day, timezone, locale]);

  /**
   * @param {string} label
   * @param {number} val
   * @param {number[]} list
   * @param {(v: number) => void} onVal
   */
  const renderTimeSelect = (label, val, list, onVal) => (
    <select
      className="PreactCalendar-timeSelect"
      aria-label={label}
      value={val}
      onChange={(e) => onVal(+e.currentTarget.value)}
    >
      {list.map((n) => (
        <option key={n} value={n}>
          {pad(n)}
        </option>
      ))}
    </select>
  );

  return (
    <div
      id={`${id}-calendar`}
      ref={dialogRef}
      className={cx(
        "PreactCalendar",
        theme !== "inherit" && `PreactDatefield--${theme}`,
        className,
      )}
      role={inNativeDialog ? undefined : "dialog"}
      aria-modal={inNativeDialog ? undefined : "true"}
      aria-label={inNativeDialog ? undefined : "Choose date"}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          onClose?.();
        } else {
          trapFocusTab(dialogRef.current, e);
        }
      }}
    >
      <div className="PreactDatefield-srOnly" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {showCloseButton && onClose ? (
        <div className="PreactCalendar-modalBar">
          <span className="PreactCalendar-modalTitle">Choose date</span>
          <button
            type="button"
            className="PreactCalendar-closeButton"
            aria-label="Close"
            onClick={onClose}
          >
            <span aria-hidden="true">&#x2715;</span>
          </button>
        </div>
      ) : null}

      <div className="PreactCalendar-header">
        <button
          type="button"
          className="PreactCalendar-navButton"
          aria-label="Previous month"
          disabled={!canGoPrev}
          onClick={() => shiftViewMonth(-1)}
        >
          ‹
        </button>

        <div className="PreactCalendar-selectors">
          <select
            className="PreactCalendar-select"
            aria-label="Month"
            value={viewMonth.month}
            onChange={(e) => setView(viewMonth.year, +e.currentTarget.value)}
          >
            {monthNames.map((name, idx) => {
              const mYM = viewMonth.year * 12 + idx;
              const optDisabled =
                boundsInverted ||
                (minYM !== null && mYM < minYM) ||
                (maxYM !== null && mYM > maxYM);
              return (
                <option key={name} value={idx + 1} disabled={optDisabled}>
                  {name}
                </option>
              );
            })}
          </select>
          <select
            className="PreactCalendar-select"
            aria-label="Year"
            value={viewMonth.year}
            onChange={(e) => setView(+e.currentTarget.value, viewMonth.month)}
          >
            {yearOptions.map((y) => {
              const optDisabled =
                boundsInverted ||
                (minDate !== null && y < minDate.year) ||
                (maxDate !== null && y > maxDate.year);
              return (
                <option key={y} value={y} disabled={optDisabled}>
                  {y}
                </option>
              );
            })}
          </select>
        </div>

        <button
          type="button"
          className="PreactCalendar-navButton"
          aria-label="Next month"
          disabled={!canGoNext}
          onClick={() => shiftViewMonth(1)}
        >
          ›
        </button>
      </div>

      <div id={`${id}-calendar-heading`} className="PreactDatefield-srOnly">
        {monthLabel}
      </div>

      <table
        className="PreactCalendar-grid"
        // biome-ignore lint/a11y/useSemanticElements: WAI-ARIA datepicker grid requires role="grid" on <table>
        role="grid"
        aria-labelledby={`${id}-calendar-heading`}
        onKeyDown={handleGridKeyDown}
      >
        <thead>
          <tr>
            {weekdays.map((wd) => (
              <th key={wd.long} scope="col" abbr={wd.long} className="PreactCalendar-weekday">
                {wd.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wIdx) => (
            <tr key={`${viewMonth.year}-${viewMonth.month}-w${wIdx}`}>
              {week.map((cell) => {
                const disabled = isDateDisabled(cell);
                const isToday = cell.iso === todayIso;
                const isSelected = cell.iso === selectedIso;

                return (
                  <td
                    key={cell.iso}
                    className="PreactCalendar-cell"
                    aria-selected={isSelected ? "true" : undefined}
                  >
                    <button
                      type="button"
                      ref={(el) => {
                        if (!cell.inMonth) return;
                        if (el) dayButtonRefs.current.set(cell.iso, el);
                        else dayButtonRefs.current.delete(cell.iso);
                      }}
                      className={cx(
                        "PreactCalendar-day",
                        !cell.inMonth && "PreactCalendar-day--outside",
                        isToday && "PreactCalendar-day--today",
                        isSelected && "PreactCalendar-day--selected",
                        disabled && "PreactCalendar-day--disabled",
                      )}
                      tabIndex={cell.inMonth && cell.iso === focusedIso ? 0 : -1}
                      aria-disabled={disabled ? "true" : undefined}
                      aria-label={getLocalizedDayAriaLabel(cell, locale)}
                      aria-current={isToday ? "date" : undefined}
                      data-date={cell.iso}
                      onClick={() => handleSelectDay(cell)}
                    >
                      {cell.day}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {mode === "datetime" ? (
        <div className="PreactCalendar-timeSection">
          <div className="PreactCalendar-timeRow">
            <span id={`${id}-calendar-time-label`} className="PreactCalendar-timeLabel">
              Time
              {shortTz ? (
                <span className="PreactCalendar-timeZone" title={timezone}>
                  {" "}
                  ({shortTz})
                </span>
              ) : null}
            </span>
            <div
              className="PreactCalendar-timeControls"
              // biome-ignore lint/a11y/useSemanticElements: flex group avoids native fieldset layout/border resets
              role="group"
              aria-labelledby={`${id}-calendar-time-label`}
            >
              {renderTimeSelect("Hour", hour12, HOURS_12, (h12) =>
                updateTime({ ...timeParts, hour: isPM ? (h12 % 12) + 12 : h12 % 12 }),
              )}
              <span className="PreactCalendar-timeColon" aria-hidden="true">
                :
              </span>
              {renderTimeSelect("Minute", timeParts.minute, SIXTY, (minute) =>
                updateTime({ ...timeParts, minute }),
              )}
              {allowSeconds ? (
                <>
                  <span className="PreactCalendar-timeColon" aria-hidden="true">
                    :
                  </span>
                  {renderTimeSelect("Second", timeParts.second, SIXTY, (second) =>
                    updateTime({ ...timeParts, second }),
                  )}
                </>
              ) : null}
              <button
                type="button"
                className="PreactCalendar-meridiemButton"
                aria-label={`Switch to ${isPM ? "AM" : "PM"}`}
                onClick={() =>
                  updateTime({ ...timeParts, hour: timeParts.hour + (isPM ? -12 : 12) })
                }
              >
                {isPM ? "PM" : "AM"}
              </button>
            </div>
          </div>
          {timeError ? (
            <div className="PreactCalendar-timeError" role="alert">
              {timeError}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="PreactCalendar-footer">
        <button
          type="button"
          className="PreactCalendar-footerButton"
          disabled={isDateDisabled(today)}
          onClick={() => {
            setViewMonth({ year: today.year, month: today.month });
            handleSelectDay(today);
          }}
        >
          Today
        </button>
        {mode === "datetime" && onClose ? (
          <button
            type="button"
            className="PreactCalendar-footerButton PreactCalendar-footerButton--primary"
            onClick={onClose}
          >
            Close
          </button>
        ) : null}
      </div>
    </div>
  );
}
