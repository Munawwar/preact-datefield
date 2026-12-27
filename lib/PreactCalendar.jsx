import { useCallback, useEffect, useId, useMemo, useRef, useState } from "preact/hooks";
import {
  addDays,
  addMonths,
  addYears,
  calendarPartsToUTCISO,
  compareDates,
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
  parseISODate,
  startOfWeek,
} from "./calendarUtils.js";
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
 * @property {string} [minValue] Minimum allowed ISO value
 * @property {string} [maxValue] Maximum allowed ISO value
 * @property {"inclusive" | "exclusive"} [bounds="inclusive"] Bounds behavior for min/max
 * @property {number} [months=1] Number of months displayed side-by-side (1 or 2)
 * @property {"light" | "dark" | "system"} [theme="system"] Theme
 * @property {boolean} [autoFocus=false] Focus the active calendar day button on mount
 * @property {Date} [now] Optional reference clock (primarily for tests)
 */

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const SIXTY_UNITS = Array.from({ length: 60 }, (_, i) => i);

/**
 * @param {string} value
 * @returns {{ start: PlainDate | null, end: PlainDate | null }}
 */
function parseRangeValue(value) {
  if (!value) return { start: null, end: null };
  const [rawStart, rawEnd] = value.split("/");
  return {
    start: parseISODate(rawStart || ""),
    end: parseISODate(rawEnd || ""),
  };
}

/**
 * Lightweight, zero-dependency accessible Preact calendar picker.
 * Implements roving-tabindex WAI-ARIA grid navigation (inspired by WickyNilliams/cally)
 * with pure UTC month grid math (inspired by lukeed/calendarize).
 *
 * @param {PreactCalendarProps} props
 */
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
  bounds = "inclusive",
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
  const [pendingRangeStart, setPendingRangeStart] = useState(
    /** @type {PlainDate | null} */ (null),
  );
  const [hoveredDate, setHoveredDate] = useState(/** @type {PlainDate | null} */ (null));
  const [announcement, setAnnouncement] = useState("");
  const [timeError, setTimeError] = useState("");

  // Time state for datetime mode (24h internally)
  const defaultHour = timeFavor === "end" ? 23 : 0;
  const defaultMinute = timeFavor === "end" ? 59 : 0;
  const defaultSecond = timeFavor === "end" ? 59 : 0;
  const [timeParts, setTimeParts] = useState(() => ({
    hour: parsedSingle ? parsedSingle.hour : defaultHour,
    minute: parsedSingle ? parsedSingle.minute : defaultMinute,
    second: parsedSingle ? parsedSingle.second : defaultSecond,
  }));

  // Sync time inputs and focused date when external value changes
  useEffect(() => {
    if (selectionMode === "single" && parsedSingle) {
      setTimeParts({
        hour: parsedSingle.hour,
        minute: parsedSingle.minute,
        second: parsedSingle.second,
      });
      setFocusedDate({ year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day });
      setViewMonth({ year: parsedSingle.year, month: parsedSingle.month });
      setTimeError("");
    }
  }, [selectionMode, parsedSingle]);

  const dayButtonRefs = useRef(/** @type {Map<string, HTMLButtonElement>} */ (new Map()));
  const shouldFocusGridRef = useRef(autoFocus);

  useEffect(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    const btn = dayButtonRefs.current.get(formatISODate(focusedDate));
    btn?.focus({ preventScroll: true });
  }, [focusedDate]);

  const minDate = useMemo(
    () => (minValue ? isoToCalendarParts(minValue, mode, timezone) : null),
    [minValue, mode, timezone],
  );
  const maxDate = useMemo(
    () => (maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null),
    [maxValue, mode, timezone],
  );

  const isDateDisabled = useCallback(
    /** @param {PlainDate} date */
    (date) =>
      !isCalendarDateAllowed(date, {
        minDate,
        maxDate,
        bounds,
        mode,
        minValue,
        maxValue,
        timezone,
      }),
    [minDate, maxDate, bounds, mode, minValue, maxValue, timezone],
  );

  const weekdays = useMemo(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek],
  );
  const monthNames = useMemo(() => getLocalizedMonths(locale), [locale]);

  const yearOptions = useMemo(() => {
    const minY = minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100;
    const maxY = maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20;
    const start = Math.min(minY, viewMonth.year);
    const end = Math.max(maxY, viewMonth.year);
    const list = [];
    for (let y = start; y <= end; y += 1) list.push(y);
    return list;
  }, [minDate, maxDate, today.year, viewMonth.year]);

  const displayedMonths = useMemo(() => {
    const out = [];
    for (let offset = 0; offset < monthCount; offset += 1) {
      const m = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, offset);
      out.push({
        offset,
        year: m.year,
        month: m.month,
        label: getLocalizedMonthLabel(m.year, m.month, locale),
        weeks: getCalendarMonthGrid(m.year, m.month, firstDayOfWeek),
      });
    }
    return out;
  }, [viewMonth, monthCount, locale, firstDayOfWeek]);

  const moveFocusTo = useCallback(
    /** @param {PlainDate} target */
    (target) => {
      shouldFocusGridRef.current = true;
      setFocusedDate(target);
      const firstVisible = viewMonth.year * 12 + (viewMonth.month - 1);
      const lastVisible = firstVisible + monthCount - 1;
      const targetIndex = target.year * 12 + (target.month - 1);
      if (targetIndex < firstVisible || targetIndex > lastVisible) {
        setViewMonth({ year: target.year, month: target.month });
        setAnnouncement(getLocalizedMonthLabel(target.year, target.month, locale));
      }
    },
    [viewMonth, monthCount, locale],
  );

  const shiftViewMonth = useCallback(
    /** @param {number} deltaMonths */
    (deltaMonths) => {
      const next = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, deltaMonths);
      setViewMonth({ year: next.year, month: next.month });
      setFocusedDate((prev) => addMonths(prev, deltaMonths));
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    },
    [viewMonth, locale],
  );

  const commitDateTime = useCallback(
    /**
     * @param {PlainDate} date
     * @param {{ hour: number, minute: number, second: number }} time
     */
    (date, time) => {
      const millisecond =
        timeFavor === "end" && time.hour === 23 && time.minute === 59 && time.second === 59
          ? 999
          : 0;
      const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, millisecond);
      if (!resolved.iso) {
        setTimeError(
          resolved.dstGap
            ? `Invalid time (skipped for daylight saving in ${timezone})`
            : "Invalid time",
        );
        return false;
      }
      const ms = Date.parse(resolved.iso);
      const minMs = minValue ? Date.parse(minValue) : Number.NaN;
      const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
      if (
        (!Number.isNaN(minMs) && (bounds === "exclusive" ? ms <= minMs : ms < minMs)) ||
        (!Number.isNaN(maxMs) && (bounds === "exclusive" ? ms >= maxMs : ms > maxMs))
      ) {
        setTimeError("Outside allowed date range");
        return false;
      }
      setTimeError("");
      onChange(resolved.iso);
      return true;
    },
    [timeFavor, timezone, minValue, maxValue, bounds, onChange],
  );

  const handleSelectDay = useCallback(
    /** @param {PlainDate} date */
    (date) => {
      if (isDateDisabled(date)) return;
      setFocusedDate(date);

      if (selectionMode === "range") {
        if (!pendingRangeStart) {
          setPendingRangeStart(date);
          setAnnouncement(
            `Start date ${getLocalizedDayAriaLabel(date, locale)} selected. Choose an end date.`,
          );
          return;
        }
        const [start, end] =
          compareDates(pendingRangeStart, date) <= 0
            ? [pendingRangeStart, date]
            : [date, pendingRangeStart];
        setPendingRangeStart(null);
        setHoveredDate(null);
        const rangeIso = `${formatISODate(start)}/${formatISODate(end)}`;
        setAnnouncement(
          `Range selected: ${getLocalizedDayAriaLabel(start, locale)} to ${getLocalizedDayAriaLabel(end, locale)}`,
        );
        onChange(rangeIso);
        onClose?.();
        return;
      }

      if (mode === "date") {
        onChange(formatISODate(date));
        onClose?.();
        return;
      }

      commitDateTime(date, timeParts);
    },
    [
      isDateDisabled,
      selectionMode,
      pendingRangeStart,
      locale,
      mode,
      onChange,
      onClose,
      commitDateTime,
      timeParts,
    ],
  );

  const handleGridKeyDown = useCallback(
    /** @param {import("preact/compat").KeyboardEvent<HTMLElement>} e */
    (e) => {
      let next = null;
      if (e.key === "ArrowLeft") next = addDays(focusedDate, -1);
      else if (e.key === "ArrowRight") next = addDays(focusedDate, 1);
      else if (e.key === "ArrowUp") next = addDays(focusedDate, -7);
      else if (e.key === "ArrowDown") next = addDays(focusedDate, 7);
      else if (e.key === "Home") next = startOfWeek(focusedDate, firstDayOfWeek);
      else if (e.key === "End") next = endOfWeek(focusedDate, firstDayOfWeek);
      else if (e.key === "PageUp") {
        next = e.shiftKey ? addYears(focusedDate, -1) : addMonths(focusedDate, -1);
      } else if (e.key === "PageDown") {
        next = e.shiftKey ? addYears(focusedDate, 1) : addMonths(focusedDate, 1);
      }
      if (next) {
        e.preventDefault();
        moveFocusTo(next);
      }
    },
    [focusedDate, firstDayOfWeek, moveFocusTo],
  );

  const updateTime = useCallback(
    /** @param {{ hour: number, minute: number, second: number }} nextTime */
    (nextTime) => {
      setTimeParts(nextTime);
      const targetDate = parsedSingle
        ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day }
        : focusedDate;
      if (!isDateDisabled(targetDate)) {
        commitDateTime(targetDate, nextTime);
      }
    },
    [parsedSingle, focusedDate, isDateDisabled, commitDateTime],
  );

  const activeRange = useMemo(() => {
    if (selectionMode !== "range") return { start: null, end: null };
    if (pendingRangeStart) {
      const previewEnd = hoveredDate || focusedDate;
      if (previewEnd) {
        return compareDates(pendingRangeStart, previewEnd) <= 0
          ? { start: pendingRangeStart, end: previewEnd }
          : { start: previewEnd, end: pendingRangeStart };
      }
      return { start: pendingRangeStart, end: pendingRangeStart };
    }
    return parsedRange;
  }, [selectionMode, pendingRangeStart, hoveredDate, focusedDate, parsedRange]);

  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedSingleIso = parsedSingle
    ? formatISODate({ year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day })
    : "";
  const isTodayDisabled = isDateDisabled(today);

  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;

  return (
    <div
      id={`${id}-calendar`}
      className={["PreactCalendar", `PreactDatefield--${theme}`, className]
        .filter(Boolean)
        .join(" ")}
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
            onChange={(e) => {
              const nextMonth = Number(e.currentTarget.value);
              setViewMonth((v) => ({ ...v, month: nextMonth }));
              setFocusedDate((d) => ({
                year: viewMonth.year,
                month: nextMonth,
                day: Math.min(d.day, new Date(Date.UTC(viewMonth.year, nextMonth, 0)).getUTCDate()),
              }));
            }}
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
            onChange={(e) => {
              const nextYear = Number(e.currentTarget.value);
              setViewMonth((v) => ({ ...v, year: nextYear }));
              setFocusedDate((d) => ({
                year: nextYear,
                month: viewMonth.month,
                day: Math.min(d.day, new Date(Date.UTC(nextYear, viewMonth.month, 0)).getUTCDate()),
              }));
            }}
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
        className={`PreactCalendar-months ${monthCount > 1 ? "PreactCalendar-months--multi" : ""}`}
      >
        {displayedMonths.map((monthObj) => {
          const headingId = `${id}-calendar-heading-${monthObj.offset}`;
          return (
            <div key={monthObj.offset} className="PreactCalendar-month">
              {monthCount > 1 ? (
                <div id={headingId} className="PreactCalendar-monthHeading">
                  {monthObj.label}
                </div>
              ) : (
                <div id={headingId} className="PreactDatefield-srOnly">
                  {monthObj.label}
                </div>
              )}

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
                        const isFocused = cell.inMonth && cell.iso === focusedIso;
                        const isSingleSelected =
                          selectionMode === "single" && cell.iso === selectedSingleIso;
                        const isRangeStart =
                          selectionMode === "range" &&
                          activeRange.start !== null &&
                          cell.iso === formatISODate(activeRange.start);
                        const isRangeEnd =
                          selectionMode === "range" &&
                          activeRange.end !== null &&
                          cell.iso === formatISODate(activeRange.end);
                        const isInRange =
                          selectionMode === "range" &&
                          activeRange.start !== null &&
                          activeRange.end !== null &&
                          compareDates(cell, activeRange.start) > 0 &&
                          compareDates(cell, activeRange.end) < 0;
                        const isSelected = isSingleSelected || isRangeStart || isRangeEnd;

                        const classes = [
                          "PreactCalendar-day",
                          !cell.inMonth ? "PreactCalendar-day--outside" : "",
                          isToday ? "PreactCalendar-day--today" : "",
                          isSelected ? "PreactCalendar-day--selected" : "",
                          isRangeStart ? "PreactCalendar-day--rangeStart" : "",
                          isRangeEnd ? "PreactCalendar-day--rangeEnd" : "",
                          isInRange ? "PreactCalendar-day--inRange" : "",
                          disabled ? "PreactCalendar-day--disabled" : "",
                        ]
                          .filter(Boolean)
                          .join(" ");

                        return (
                          <td key={cell.iso} className="PreactCalendar-cell">
                            <button
                              type="button"
                              ref={(el) => {
                                if (cell.inMonth) {
                                  if (el) dayButtonRefs.current.set(cell.iso, el);
                                  else dayButtonRefs.current.delete(cell.iso);
                                }
                              }}
                              className={classes}
                              tabIndex={isFocused ? 0 : -1}
                              disabled={disabled}
                              aria-label={getLocalizedDayAriaLabel(cell, locale)}
                              aria-current={isToday ? "date" : undefined}
                              aria-pressed={isSelected ? "true" : "false"}
                              data-date={cell.iso}
                              onClick={() => handleSelectDay(cell)}
                              onMouseEnter={() => {
                                if (selectionMode === "range" && pendingRangeStart && !disabled) {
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
              <select
                className="PreactCalendar-timeSelect"
                aria-label="Hour"
                value={hour12}
                onChange={(e) => {
                  const h12 = Number(e.currentTarget.value);
                  const h24 = isPM ? (h12 % 12) + 12 : h12 % 12;
                  updateTime({ ...timeParts, hour: h24 });
                }}
              >
                {HOURS_12.map((h) => (
                  <option key={h} value={h}>
                    {String(h).padStart(2, "0")}
                  </option>
                ))}
              </select>
              <span className="PreactCalendar-timeColon" aria-hidden="true">
                :
              </span>
              <select
                className="PreactCalendar-timeSelect"
                aria-label="Minute"
                value={timeParts.minute}
                onChange={(e) => {
                  updateTime({ ...timeParts, minute: Number(e.currentTarget.value) });
                }}
              >
                {SIXTY_UNITS.map((m) => (
                  <option key={m} value={m}>
                    {String(m).padStart(2, "0")}
                  </option>
                ))}
              </select>
              {allowSeconds ? (
                <>
                  <span className="PreactCalendar-timeColon" aria-hidden="true">
                    :
                  </span>
                  <select
                    className="PreactCalendar-timeSelect"
                    aria-label="Second"
                    value={timeParts.second}
                    onChange={(e) => {
                      updateTime({ ...timeParts, second: Number(e.currentTarget.value) });
                    }}
                  >
                    {SIXTY_UNITS.map((s) => (
                      <option key={s} value={s}>
                        {String(s).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </>
              ) : null}
              <button
                type="button"
                className="PreactCalendar-meridiemButton"
                aria-label={`Switch to ${isPM ? "AM" : "PM"}`}
                onClick={() => {
                  const nextHour = isPM ? timeParts.hour - 12 : timeParts.hour + 12;
                  updateTime({ ...timeParts, hour: nextHour });
                }}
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
          disabled={isTodayDisabled}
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
            onClick={() => onClose()}
          >
            Done
          </button>
        ) : null}
      </div>
    </div>
  );
}

export { getCalendarMonthGrid } from "./calendarUtils.js";
