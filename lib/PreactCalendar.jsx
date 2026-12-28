import { useEffect, useId, useMemo, useRef, useState } from "preact/hooks";
import {
  addDays,
  addMonths,
  addYears,
  calendarPartsToUTCISO,
  compareDates,
  daysInMonth,
  endOfWeek,
  formatISODate,
  getCalendarMonthGrid,
  getFirstDayOfWeek,
  getLocalizedDayAriaLabel,
  getLocalizedMonthLabel,
  getLocalizedMonths,
  getLocalizedWeekdays,
  getTodayInTimezone,
  isCalendarDateAllowed,
  isoToCalendarParts,
  pad,
  parseISODate,
  startOfWeek,
} from "./calendarUtils.js";
import { cx } from "./utils.js";
import "./PreactCalendar.css";

/** @typedef {import("./calendarUtils.js").PlainDate} PlainDate */

/**
 * @typedef {Object} PreactCalendarProps
 * @property {string} [id] Base id for ARIA attributes
 * @property {string} [className] Additional root CSS class
 * @property {"date" | "datetime"} [mode="date"] Date-only or datetime mode
 * @property {"single" | "range"} [selectionMode="single"] Single date or ISO interval range ("YYYY-MM-DD/YYYY-MM-DD")
 * @property {string} [value=""] Current ISO value (or "start/end" in range mode)
 * @property {(value: string) => void} onChange Called when a date/time or range is selected
 * @property {() => void} [onClose] Called when Escape or Done closes the calendar
 * @property {"start" | "end"} [timeFavor="start"] Default time boundary when picking a date in datetime mode
 * @property {string} [timezone] IANA timezone string
 * @property {string} [locale] BCP 47 locale for month/weekday labels
 * @property {number} [firstDayOfWeek] 0 (Sun) .. 6 (Sat); auto-detected from locale if omitted
 * @property {boolean} [allowSeconds=false] Show seconds field in datetime mode
 * @property {string} [minValue] Minimum allowed ISO value (inclusive)
 * @property {string} [maxValue] Maximum allowed ISO value (inclusive)
 * @property {number} [months=1] Number of months displayed side-by-side (1 or 2)
 * @property {"light" | "dark" | "system"} [theme="system"] Theme
 * @property {boolean} [autoFocus=false] Focus the active calendar day button on mount
 * @property {Date} [now] Optional reference clock (primarily for tests)
 */

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const SIXTY = Array.from({ length: 60 }, (_, i) => i);

/** @param {string} value */
function parseRangeValue(value) {
  if (!value) return { start: null, end: null };
  const [s, e] = value.split("/");
  return { start: parseISODate(s || ""), end: parseISODate(e || "") };
}

/** @param {PreactCalendarProps} props */
export default function PreactCalendar({
  id: idProp,
  className = "",
  mode = "date",
  selectionMode = "single",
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
  months: monthsProp = 1,
  theme = "system",
  autoFocus = false,
  now,
}) {
  const autoId = useId();
  const id = idProp || autoId;
  const timezone = timezoneProp || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const locale =
    localeProp || (typeof navigator !== "undefined" ? navigator.language : undefined) || undefined;
  const firstDayOfWeek = firstDayProp ?? getFirstDayOfWeek(locale);
  const monthCount = monthsProp >= 2 ? 2 : 1;

  const today = useMemo(() => getTodayInTimezone(timezone, now), [timezone, now]);
  const parsedSingle = useMemo(
    () => (selectionMode === "single" ? isoToCalendarParts(value, mode, timezone) : null),
    [selectionMode, value, mode, timezone],
  );
  const parsedRange = useMemo(
    () => (selectionMode === "range" ? parseRangeValue(value) : { start: null, end: null }),
    [selectionMode, value],
  );

  const initialAnchor = parsedSingle
    ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day }
    : parsedRange.start || today;

  const [viewMonth, setViewMonth] = useState(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month,
  }));
  const [focusedDate, setFocusedDate] = useState(/** @type {PlainDate} */ (initialAnchor));
  const [pendingStart, setPendingStart] = useState(/** @type {PlainDate | null} */ (null));
  const [hoveredDate, setHoveredDate] = useState(/** @type {PlainDate | null} */ (null));
  const [announcement, setAnnouncement] = useState("");
  const [timeError, setTimeError] = useState("");

  const isEndFavor = timeFavor === "end";
  const [timeParts, setTimeParts] = useState(() => ({
    hour: parsedSingle ? parsedSingle.hour : isEndFavor ? 23 : 0,
    minute: parsedSingle ? parsedSingle.minute : isEndFavor ? 59 : 0,
    second: parsedSingle ? parsedSingle.second : isEndFavor ? 59 : 0,
  }));

  useEffect(() => {
    if (selectionMode === "single" && parsedSingle) {
      const { year, month, day, hour, minute, second } = parsedSingle;
      setTimeParts({ hour, minute, second });
      setFocusedDate({ year, month, day });
      setViewMonth({ year, month });
      setTimeError("");
    }
  }, [selectionMode, parsedSingle]);

  const dayButtonRefs = useRef(/** @type {Map<string, HTMLButtonElement>} */ (new Map()));
  const shouldFocusGridRef = useRef(autoFocus);

  useEffect(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    dayButtonRefs.current.get(formatISODate(focusedDate))?.focus({ preventScroll: true });
  }, [focusedDate]);

  const minDate = useMemo(
    () => (minValue ? isoToCalendarParts(minValue, mode, timezone) : null),
    [minValue, mode, timezone],
  );
  const maxDate = useMemo(
    () => (maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null),
    [maxValue, mode, timezone],
  );

  /** @param {PlainDate} d */
  const isDateDisabled = (d) =>
    !isCalendarDateAllowed(d, { minDate, maxDate, mode, minValue, maxValue, timezone });

  const weekdays = useMemo(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek],
  );
  const monthNames = useMemo(() => getLocalizedMonths(locale), [locale]);

  const yearOptions = useMemo(() => {
    const start = Math.min(
      minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100,
      viewMonth.year,
    );
    const end = Math.max(
      maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20,
      viewMonth.year,
    );
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [minDate, maxDate, today.year, viewMonth.year]);

  const displayedMonths = useMemo(
    () =>
      Array.from({ length: monthCount }, (_, offset) => {
        const m = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, offset);
        return {
          offset,
          year: m.year,
          month: m.month,
          label: getLocalizedMonthLabel(m.year, m.month, locale),
          weeks: getCalendarMonthGrid(m.year, m.month, firstDayOfWeek),
        };
      }),
    [viewMonth, monthCount, locale, firstDayOfWeek],
  );

  /** @param {number} year @param {number} month */
  const setView = (year, month) => {
    setViewMonth({ year, month });
    setFocusedDate((d) => ({ year, month, day: Math.min(d.day, daysInMonth(year, month)) }));
  };

  /** @param {number} delta */
  const shiftViewMonth = (delta) => {
    const next = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, delta);
    setViewMonth({ year: next.year, month: next.month });
    setFocusedDate((d) => addMonths(d, delta));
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
        resolved.dstGap
          ? `Invalid time (skipped for daylight saving in ${timezone})`
          : "Invalid time",
      );
      return;
    }
    const ms = Date.parse(resolved.iso);
    const minMs = minValue ? Date.parse(minValue) : Number.NaN;
    const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
    if ((!Number.isNaN(minMs) && ms < minMs) || (!Number.isNaN(maxMs) && ms > maxMs)) {
      setTimeError("Outside allowed date range");
      return;
    }
    setTimeError("");
    onChange(resolved.iso);
  };

  /** @param {PlainDate} date */
  const handleSelectDay = (date) => {
    if (isDateDisabled(date)) return;
    setFocusedDate(date);
    if (selectionMode === "range") {
      if (!pendingStart) {
        setPendingStart(date);
        setAnnouncement(
          `Start date ${getLocalizedDayAriaLabel(date, locale)} selected. Choose an end date.`,
        );
        return;
      }
      const [start, end] =
        compareDates(pendingStart, date) <= 0 ? [pendingStart, date] : [date, pendingStart];
      setPendingStart(null);
      setHoveredDate(null);
      setAnnouncement(
        `Range selected: ${getLocalizedDayAriaLabel(start, locale)} to ${getLocalizedDayAriaLabel(end, locale)}`,
      );
      onChange(`${formatISODate(start)}/${formatISODate(end)}`);
      onClose?.();
      return;
    }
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
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      Home: () => startOfWeek(d, firstDayOfWeek),
      End: () => endOfWeek(d, firstDayOfWeek),
      PageUp: () => (e.shiftKey ? addYears(d, -1) : addMonths(d, -1)),
      PageDown: () => (e.shiftKey ? addYears(d, 1) : addMonths(d, 1)),
    };
    const next = moves[e.key]?.();
    if (!next) return;
    e.preventDefault();
    shouldFocusGridRef.current = true;
    setFocusedDate(next);
    const firstVis = viewMonth.year * 12 + viewMonth.month - 1;
    const idx = next.year * 12 + next.month - 1;
    if (idx < firstVis || idx > firstVis + monthCount - 1) {
      setViewMonth({ year: next.year, month: next.month });
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    }
  };

  /** @param {{ hour: number, minute: number, second: number }} nextTime */
  const updateTime = (nextTime) => {
    setTimeParts(nextTime);
    const target = parsedSingle
      ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day }
      : focusedDate;
    if (!isDateDisabled(target)) commitDateTime(target, nextTime);
  };

  const activeRange = useMemo(() => {
    if (selectionMode !== "range") return { start: null, end: null };
    if (!pendingStart) return parsedRange;
    const end = hoveredDate || focusedDate || pendingStart;
    return compareDates(pendingStart, end) <= 0
      ? { start: pendingStart, end }
      : { start: end, end: pendingStart };
  }, [selectionMode, pendingStart, hoveredDate, focusedDate, parsedRange]);

  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedIso = parsedSingle ? formatISODate(parsedSingle) : "";
  const rangeStartIso = activeRange.start ? formatISODate(activeRange.start) : "";
  const rangeEndIso = activeRange.end ? formatISODate(activeRange.end) : "";
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;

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
      className={cx("PreactCalendar", `PreactDatefield--${theme}`, className)}
      // biome-ignore lint/a11y/useSemanticElements: non-modal calendar popover positioned via Popper
      role="dialog"
      aria-label="Calendar"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose?.();
        }
      }}
    >
      <div className="PreactDatefield-srOnly" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="PreactCalendar-header">
        <button
          type="button"
          className="PreactCalendar-navButton"
          aria-label="Previous month"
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
            {monthNames.map((name, idx) => (
              <option key={name} value={idx + 1}>
                {name}
              </option>
            ))}
          </select>
          <select
            className="PreactCalendar-select"
            aria-label="Year"
            value={viewMonth.year}
            onChange={(e) => setView(+e.currentTarget.value, viewMonth.month)}
          >
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="PreactCalendar-navButton"
          aria-label="Next month"
          onClick={() => shiftViewMonth(1)}
        >
          ›
        </button>
      </div>

      <div
        className={cx("PreactCalendar-months", monthCount > 1 && "PreactCalendar-months--multi")}
      >
        {displayedMonths.map((monthObj) => {
          const headingId = `${id}-calendar-heading-${monthObj.offset}`;
          return (
            <div key={monthObj.offset} className="PreactCalendar-month">
              <div
                id={headingId}
                className={
                  monthCount > 1 ? "PreactCalendar-monthHeading" : "PreactDatefield-srOnly"
                }
              >
                {monthObj.label}
              </div>

              <table
                className="PreactCalendar-grid"
                // biome-ignore lint/a11y/useSemanticElements: WAI-ARIA datepicker grid requires role="grid" on <table>
                role="grid"
                aria-labelledby={headingId}
                onKeyDown={handleGridKeyDown}
              >
                <thead>
                  <tr>
                    {weekdays.map((wd) => (
                      <th
                        key={wd.long}
                        scope="col"
                        abbr={wd.long}
                        className="PreactCalendar-weekday"
                      >
                        {wd.short}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {monthObj.weeks.map((week, wIdx) => (
                    <tr key={`${monthObj.year}-${monthObj.month}-w${wIdx}`}>
                      {week.map((cell) => {
                        const disabled = isDateDisabled(cell);
                        const isToday = cell.iso === todayIso;
                        const isRangeStart =
                          selectionMode === "range" && cell.iso === rangeStartIso;
                        const isRangeEnd = selectionMode === "range" && cell.iso === rangeEndIso;
                        const isInRange =
                          selectionMode === "range" &&
                          activeRange.start !== null &&
                          activeRange.end !== null &&
                          compareDates(cell, activeRange.start) > 0 &&
                          compareDates(cell, activeRange.end) < 0;
                        const isSelected =
                          (selectionMode === "single" && cell.iso === selectedIso) ||
                          isRangeStart ||
                          isRangeEnd;

                        return (
                          <td key={cell.iso} className="PreactCalendar-cell">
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
                                isRangeStart && "PreactCalendar-day--rangeStart",
                                isRangeEnd && "PreactCalendar-day--rangeEnd",
                                isInRange && "PreactCalendar-day--inRange",
                                disabled && "PreactCalendar-day--disabled",
                              )}
                              tabIndex={cell.inMonth && cell.iso === focusedIso ? 0 : -1}
                              disabled={disabled}
                              aria-label={getLocalizedDayAriaLabel(cell, locale)}
                              aria-current={isToday ? "date" : undefined}
                              aria-pressed={isSelected ? "true" : "false"}
                              data-date={cell.iso}
                              onClick={() => handleSelectDay(cell)}
                              onMouseEnter={() => {
                                if (selectionMode === "range" && pendingStart && !disabled) {
                                  setHoveredDate(cell);
                                }
                              }}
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
            </div>
          );
        })}
      </div>

      {mode === "datetime" && selectionMode === "single" ? (
        <div className="PreactCalendar-timeSection">
          <div className="PreactCalendar-timeRow">
            <span className="PreactCalendar-timeLabel">Time</span>
            <div className="PreactCalendar-timeControls">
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
            Done
          </button>
        ) : null}
      </div>
    </div>
  );
}
