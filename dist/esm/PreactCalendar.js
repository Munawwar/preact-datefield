// lib/PreactCalendar.jsx
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "preact/hooks";

// lib/calendarUtils.js
var tzFormatterCache = /* @__PURE__ */ new Map();
function pad(n, size = 2) {
  return String(n).padStart(size, "0");
}
function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}
function formatISODate(date) {
  return `${date.year}-${pad(date.month)}-${pad(date.day)}`;
}
function parseISODate(str) {
  if (!str) return null;
  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}
function compareDates(a, b) {
  if (a.year !== b.year) return a.year < b.year ? -1 : 1;
  if (a.month !== b.month) return a.month < b.month ? -1 : 1;
  if (a.day !== b.day) return a.day < b.day ? -1 : 1;
  return 0;
}
function addDays(date, deltaDays) {
  const d = new Date(Date.UTC(date.year, date.month - 1, date.day + deltaDays));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}
function addMonths(date, deltaMonths) {
  const probe = new Date(Date.UTC(date.year, date.month - 1 + deltaMonths, 1));
  const year = probe.getUTCFullYear();
  const month = probe.getUTCMonth() + 1;
  return { year, month, day: Math.min(date.day, daysInMonth(year, month)) };
}
function addYears(date, deltaYears) {
  const year = date.year + deltaYears;
  return { year, month: date.month, day: Math.min(date.day, daysInMonth(year, date.month)) };
}
function startOfWeek(date, firstDayOfWeek) {
  const dow = new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();
  const offset = (dow - firstDayOfWeek + 7) % 7;
  return addDays(date, -offset);
}
function endOfWeek(date, firstDayOfWeek) {
  return addDays(startOfWeek(date, firstDayOfWeek), 6);
}
function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const normalizedStart = (firstDayOfWeek % 7 + 7) % 7;
  const firstDow = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const leading = (firstDow - normalizedStart + 7) % 7;
  const totalDays = daysInMonth(year, month);
  const weekCount = Math.ceil((leading + totalDays) / 7);
  const weeks = [];
  let offset = 1 - leading;
  for (let w = 0; w < weekCount; w += 1) {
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
        inMonth: cy === year && cm === month
      });
      offset += 1;
    }
    weeks.push(week);
  }
  return weeks;
}
function getFirstDayOfWeek(locale) {
  if (!locale || typeof Intl === "undefined" || typeof Intl.Locale !== "function") return 0;
  try {
    const loc = new Intl.Locale(locale);
    const info = typeof loc.getWeekInfo === "function" ? loc.getWeekInfo() : loc.weekInfo;
    if (info && typeof info.firstDay === "number") {
      return info.firstDay % 7;
    }
  } catch (_error) {
  }
  return 0;
}
function getLocalizedWeekdays(locale, firstDayOfWeek) {
  const shortFmt = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  const longFmt = new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" });
  const out = [];
  for (let i = 0; i < 7; i += 1) {
    const dayIndex = (firstDayOfWeek + i) % 7;
    const sample = new Date(Date.UTC(2024, 0, 7 + dayIndex));
    out.push({ short: shortFmt.format(sample), long: longFmt.format(sample) });
  }
  return out;
}
function getLocalizedMonths(locale) {
  const fmt = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
  const out = [];
  for (let m = 0; m < 12; m += 1) {
    out.push(fmt.format(new Date(Date.UTC(2024, m, 15))));
  }
  return out;
}
function getLocalizedMonthLabel(year, month, locale) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(year, month - 1, 15)));
}
function getLocalizedDayAriaLabel(date, locale) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
}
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
      second: "2-digit"
    });
    tzFormatterCache.set(timezone, fmt);
  }
  return fmt;
}
function getZonedParts(epochMs, timezone) {
  const parts = {};
  for (const part of getTzFormatter(timezone).formatToParts(new Date(epochMs))) {
    if (part.type === "year" || part.type === "month" || part.type === "day" || part.type === "hour" || part.type === "minute" || part.type === "second") {
      parts[part.type] = Number(part.value);
    }
  }
  return {
    year: parts.year || 0,
    month: parts.month || 1,
    day: parts.day || 1,
    hour: parts.hour || 0,
    minute: parts.minute || 0,
    second: parts.second || 0
  };
}
function getTodayInTimezone(timezone, now = /* @__PURE__ */ new Date()) {
  try {
    const p = getZonedParts(now.getTime(), timezone);
    return { year: p.year, month: p.month, day: p.day };
  } catch (_error) {
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() };
  }
}
function isoToCalendarParts(value, mode, timezone) {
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
      second: d.getUTCSeconds()
    };
  }
}
function calendarPartsToUTCISO(parts, timezone, millisecond = 0) {
  try {
    const desiredAsUTC = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
      0
    );
    let guess = desiredAsUTC;
    for (let i = 0; i < 3; i += 1) {
      const baseMs = Math.trunc(guess / 1e3) * 1e3;
      const z = getZonedParts(baseMs, timezone);
      const offsetMs = Date.UTC(z.year, z.month - 1, z.day, z.hour, z.minute, z.second) - baseMs;
      const next = desiredAsUTC - offsetMs;
      if (next === guess) break;
      guess = next;
    }
    const finalEpoch = guess + millisecond;
    const check = getZonedParts(finalEpoch, timezone);
    if (check.year !== parts.year || check.month !== parts.month || check.day !== parts.day || check.hour !== parts.hour || check.minute !== parts.minute || check.second !== parts.second) {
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
          millisecond
        )
      ).toISOString(),
      dstGap: false
    };
  }
}
function isCalendarDateAllowed(date, opts) {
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
  const dayStart = calendarPartsToUTCISO({ ...date, hour: 0, minute: 0, second: 0 }, timezone, 0).iso || calendarPartsToUTCISO({ ...date, hour: 1, minute: 0, second: 0 }, timezone, 0).iso;
  const dayEnd = calendarPartsToUTCISO(
    { ...date, hour: 23, minute: 59, second: 59 },
    timezone,
    999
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

// lib/PreactCalendar.jsx
import { Fragment, jsx, jsxs } from "preact/jsx-runtime";
var HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
var SIXTY_UNITS = Array.from({ length: 60 }, (_, i) => i);
function parseRangeValue(value) {
  if (!value) return { start: null, end: null };
  const [rawStart, rawEnd] = value.split("/");
  return {
    start: parseISODate(rawStart || ""),
    end: parseISODate(rawEnd || "")
  };
}
function PreactCalendar({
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
  now
}) {
  const autoId = useId();
  const id = idProp || autoId;
  const timezone = timezoneProp || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const locale = localeProp || (typeof navigator !== "undefined" ? navigator.language : void 0) || void 0;
  const firstDayOfWeek = firstDayProp ?? getFirstDayOfWeek(locale);
  const monthCount = monthsProp >= 2 ? 2 : 1;
  const today = useMemo(() => getTodayInTimezone(timezone, now), [timezone, now]);
  const parsedSingle = useMemo(
    () => selectionMode === "single" ? isoToCalendarParts(value, mode, timezone) : null,
    [selectionMode, value, mode, timezone]
  );
  const parsedRange = useMemo(
    () => selectionMode === "range" ? parseRangeValue(value) : { start: null, end: null },
    [selectionMode, value]
  );
  const initialAnchor = parsedSingle ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day } : parsedRange.start || today;
  const [viewMonth, setViewMonth] = useState(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month
  }));
  const [focusedDate, setFocusedDate] = useState(
    /** @type {PlainDate} */
    initialAnchor
  );
  const [pendingRangeStart, setPendingRangeStart] = useState(
    /** @type {PlainDate | null} */
    null
  );
  const [hoveredDate, setHoveredDate] = useState(
    /** @type {PlainDate | null} */
    null
  );
  const [announcement, setAnnouncement] = useState("");
  const [timeError, setTimeError] = useState("");
  const defaultHour = timeFavor === "end" ? 23 : 0;
  const defaultMinute = timeFavor === "end" ? 59 : 0;
  const defaultSecond = timeFavor === "end" ? 59 : 0;
  const [timeParts, setTimeParts] = useState(() => ({
    hour: parsedSingle ? parsedSingle.hour : defaultHour,
    minute: parsedSingle ? parsedSingle.minute : defaultMinute,
    second: parsedSingle ? parsedSingle.second : defaultSecond
  }));
  useEffect(() => {
    if (selectionMode === "single" && parsedSingle) {
      setTimeParts({
        hour: parsedSingle.hour,
        minute: parsedSingle.minute,
        second: parsedSingle.second
      });
      setFocusedDate({ year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day });
      setViewMonth({ year: parsedSingle.year, month: parsedSingle.month });
      setTimeError("");
    }
  }, [selectionMode, parsedSingle]);
  const dayButtonRefs = useRef(
    /** @type {Map<string, HTMLButtonElement>} */
    /* @__PURE__ */ new Map()
  );
  const shouldFocusGridRef = useRef(autoFocus);
  useEffect(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    const btn = dayButtonRefs.current.get(formatISODate(focusedDate));
    btn?.focus({ preventScroll: true });
  }, [focusedDate]);
  const minDate = useMemo(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = useMemo(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const isDateDisabled = useCallback(
    /** @param {PlainDate} date */
    (date) => !isCalendarDateAllowed(date, {
      minDate,
      maxDate,
      bounds,
      mode,
      minValue,
      maxValue,
      timezone
    }),
    [minDate, maxDate, bounds, mode, minValue, maxValue, timezone]
  );
  const weekdays = useMemo(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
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
        weeks: getCalendarMonthGrid(m.year, m.month, firstDayOfWeek)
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
    [viewMonth, monthCount, locale]
  );
  const shiftViewMonth = useCallback(
    /** @param {number} deltaMonths */
    (deltaMonths) => {
      const next = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, deltaMonths);
      setViewMonth({ year: next.year, month: next.month });
      setFocusedDate((prev) => addMonths(prev, deltaMonths));
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    },
    [viewMonth, locale]
  );
  const commitDateTime = useCallback(
    /**
     * @param {PlainDate} date
     * @param {{ hour: number, minute: number, second: number }} time
     */
    (date, time) => {
      const millisecond = timeFavor === "end" && time.hour === 23 && time.minute === 59 && time.second === 59 ? 999 : 0;
      const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, millisecond);
      if (!resolved.iso) {
        setTimeError(
          resolved.dstGap ? `Invalid time (skipped for daylight saving in ${timezone})` : "Invalid time"
        );
        return false;
      }
      const ms = Date.parse(resolved.iso);
      const minMs = minValue ? Date.parse(minValue) : Number.NaN;
      const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
      if (!Number.isNaN(minMs) && (bounds === "exclusive" ? ms <= minMs : ms < minMs) || !Number.isNaN(maxMs) && (bounds === "exclusive" ? ms >= maxMs : ms > maxMs)) {
        setTimeError("Outside allowed date range");
        return false;
      }
      setTimeError("");
      onChange(resolved.iso);
      return true;
    },
    [timeFavor, timezone, minValue, maxValue, bounds, onChange]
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
            `Start date ${getLocalizedDayAriaLabel(date, locale)} selected. Choose an end date.`
          );
          return;
        }
        const [start, end] = compareDates(pendingRangeStart, date) <= 0 ? [pendingRangeStart, date] : [date, pendingRangeStart];
        setPendingRangeStart(null);
        setHoveredDate(null);
        const rangeIso = `${formatISODate(start)}/${formatISODate(end)}`;
        setAnnouncement(
          `Range selected: ${getLocalizedDayAriaLabel(start, locale)} to ${getLocalizedDayAriaLabel(end, locale)}`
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
      timeParts
    ]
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
    [focusedDate, firstDayOfWeek, moveFocusTo]
  );
  const updateTime = useCallback(
    /** @param {{ hour: number, minute: number, second: number }} nextTime */
    (nextTime) => {
      setTimeParts(nextTime);
      const targetDate = parsedSingle ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day } : focusedDate;
      if (!isDateDisabled(targetDate)) {
        commitDateTime(targetDate, nextTime);
      }
    },
    [parsedSingle, focusedDate, isDateDisabled, commitDateTime]
  );
  const activeRange = useMemo(() => {
    if (selectionMode !== "range") return { start: null, end: null };
    if (pendingRangeStart) {
      const previewEnd = hoveredDate || focusedDate;
      if (previewEnd) {
        return compareDates(pendingRangeStart, previewEnd) <= 0 ? { start: pendingRangeStart, end: previewEnd } : { start: previewEnd, end: pendingRangeStart };
      }
      return { start: pendingRangeStart, end: pendingRangeStart };
    }
    return parsedRange;
  }, [selectionMode, pendingRangeStart, hoveredDate, focusedDate, parsedRange]);
  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedSingleIso = parsedSingle ? formatISODate({ year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day }) : "";
  const isTodayDisabled = isDateDisabled(today);
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      id: `${id}-calendar`,
      className: ["PreactCalendar", `PreactDatefield--${theme}`, className].filter(Boolean).join(" "),
      role: "dialog",
      "aria-label": "Calendar",
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose?.();
        }
      },
      children: [
        /* @__PURE__ */ jsx("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        /* @__PURE__ */ jsxs("div", { className: "PreactCalendar-header", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Previous month",
              onClick: () => shiftViewMonth(-1),
              children: "\u2039"
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "PreactCalendar-selectors", children: [
            /* @__PURE__ */ jsx(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Month",
                value: viewMonth.month,
                onChange: (e) => {
                  const nextMonth = Number(e.currentTarget.value);
                  setViewMonth((v) => ({ ...v, month: nextMonth }));
                  setFocusedDate((d) => ({
                    year: viewMonth.year,
                    month: nextMonth,
                    day: Math.min(d.day, new Date(Date.UTC(viewMonth.year, nextMonth, 0)).getUTCDate())
                  }));
                },
                children: monthNames.map((name, idx) => /* @__PURE__ */ jsx("option", { value: idx + 1, children: name }, name))
              }
            ),
            /* @__PURE__ */ jsx(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Year",
                value: viewMonth.year,
                onChange: (e) => {
                  const nextYear = Number(e.currentTarget.value);
                  setViewMonth((v) => ({ ...v, year: nextYear }));
                  setFocusedDate((d) => ({
                    year: nextYear,
                    month: viewMonth.month,
                    day: Math.min(d.day, new Date(Date.UTC(nextYear, viewMonth.month, 0)).getUTCDate())
                  }));
                },
                children: yearOptions.map((y) => /* @__PURE__ */ jsx("option", { value: y, children: y }, y))
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Next month",
              onClick: () => shiftViewMonth(1),
              children: "\u203A"
            }
          )
        ] }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: `PreactCalendar-months ${monthCount > 1 ? "PreactCalendar-months--multi" : ""}`,
            children: displayedMonths.map((monthObj) => {
              const headingId = `${id}-calendar-heading-${monthObj.offset}`;
              return /* @__PURE__ */ jsxs("div", { className: "PreactCalendar-month", children: [
                monthCount > 1 ? /* @__PURE__ */ jsx("div", { id: headingId, className: "PreactCalendar-monthHeading", children: monthObj.label }) : /* @__PURE__ */ jsx("div", { id: headingId, className: "PreactDatefield-srOnly", children: monthObj.label }),
                /* @__PURE__ */ jsxs(
                  "table",
                  {
                    className: "PreactCalendar-grid",
                    role: "grid",
                    "aria-labelledby": headingId,
                    onKeyDown: handleGridKeyDown,
                    children: [
                      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: weekdays.map((wd) => /* @__PURE__ */ jsx(
                        "th",
                        {
                          scope: "col",
                          abbr: wd.long,
                          className: "PreactCalendar-weekday",
                          children: wd.short
                        },
                        wd.long
                      )) }) }),
                      /* @__PURE__ */ jsx("tbody", { children: monthObj.weeks.map((week, wIdx) => /* @__PURE__ */ jsx("tr", { children: week.map((cell) => {
                        const disabled = isDateDisabled(cell);
                        const isToday = cell.iso === todayIso;
                        const isFocused = cell.inMonth && cell.iso === focusedIso;
                        const isSingleSelected = selectionMode === "single" && cell.iso === selectedSingleIso;
                        const isRangeStart = selectionMode === "range" && activeRange.start !== null && cell.iso === formatISODate(activeRange.start);
                        const isRangeEnd = selectionMode === "range" && activeRange.end !== null && cell.iso === formatISODate(activeRange.end);
                        const isInRange = selectionMode === "range" && activeRange.start !== null && activeRange.end !== null && compareDates(cell, activeRange.start) > 0 && compareDates(cell, activeRange.end) < 0;
                        const isSelected = isSingleSelected || isRangeStart || isRangeEnd;
                        const classes = [
                          "PreactCalendar-day",
                          !cell.inMonth ? "PreactCalendar-day--outside" : "",
                          isToday ? "PreactCalendar-day--today" : "",
                          isSelected ? "PreactCalendar-day--selected" : "",
                          isRangeStart ? "PreactCalendar-day--rangeStart" : "",
                          isRangeEnd ? "PreactCalendar-day--rangeEnd" : "",
                          isInRange ? "PreactCalendar-day--inRange" : "",
                          disabled ? "PreactCalendar-day--disabled" : ""
                        ].filter(Boolean).join(" ");
                        return /* @__PURE__ */ jsx("td", { className: "PreactCalendar-cell", children: /* @__PURE__ */ jsx(
                          "button",
                          {
                            type: "button",
                            ref: (el) => {
                              if (cell.inMonth) {
                                if (el) dayButtonRefs.current.set(cell.iso, el);
                                else dayButtonRefs.current.delete(cell.iso);
                              }
                            },
                            className: classes,
                            tabIndex: isFocused ? 0 : -1,
                            disabled,
                            "aria-label": getLocalizedDayAriaLabel(cell, locale),
                            "aria-current": isToday ? "date" : void 0,
                            "aria-pressed": isSelected ? "true" : "false",
                            "data-date": cell.iso,
                            onClick: () => handleSelectDay(cell),
                            onMouseEnter: () => {
                              if (selectionMode === "range" && pendingRangeStart && !disabled) {
                                setHoveredDate(cell);
                              }
                            },
                            children: cell.day
                          }
                        ) }, cell.iso);
                      }) }, `${monthObj.year}-${monthObj.month}-w${wIdx}`)) })
                    ]
                  }
                )
              ] }, monthObj.offset);
            })
          }
        ),
        mode === "datetime" && selectionMode === "single" ? /* @__PURE__ */ jsxs("div", { className: "PreactCalendar-timeSection", children: [
          /* @__PURE__ */ jsxs("div", { className: "PreactCalendar-timeRow", children: [
            /* @__PURE__ */ jsx("span", { className: "PreactCalendar-timeLabel", children: "Time" }),
            /* @__PURE__ */ jsxs("div", { className: "PreactCalendar-timeControls", children: [
              /* @__PURE__ */ jsx(
                "select",
                {
                  className: "PreactCalendar-timeSelect",
                  "aria-label": "Hour",
                  value: hour12,
                  onChange: (e) => {
                    const h12 = Number(e.currentTarget.value);
                    const h24 = isPM ? h12 % 12 + 12 : h12 % 12;
                    updateTime({ ...timeParts, hour: h24 });
                  },
                  children: HOURS_12.map((h) => /* @__PURE__ */ jsx("option", { value: h, children: String(h).padStart(2, "0") }, h))
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
              /* @__PURE__ */ jsx(
                "select",
                {
                  className: "PreactCalendar-timeSelect",
                  "aria-label": "Minute",
                  value: timeParts.minute,
                  onChange: (e) => {
                    updateTime({ ...timeParts, minute: Number(e.currentTarget.value) });
                  },
                  children: SIXTY_UNITS.map((m) => /* @__PURE__ */ jsx("option", { value: m, children: String(m).padStart(2, "0") }, m))
                }
              ),
              allowSeconds ? /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                /* @__PURE__ */ jsx(
                  "select",
                  {
                    className: "PreactCalendar-timeSelect",
                    "aria-label": "Second",
                    value: timeParts.second,
                    onChange: (e) => {
                      updateTime({ ...timeParts, second: Number(e.currentTarget.value) });
                    },
                    children: SIXTY_UNITS.map((s) => /* @__PURE__ */ jsx("option", { value: s, children: String(s).padStart(2, "0") }, s))
                  }
                )
              ] }) : null,
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "PreactCalendar-meridiemButton",
                  "aria-label": `Switch to ${isPM ? "AM" : "PM"}`,
                  onClick: () => {
                    const nextHour = isPM ? timeParts.hour - 12 : timeParts.hour + 12;
                    updateTime({ ...timeParts, hour: nextHour });
                  },
                  children: isPM ? "PM" : "AM"
                }
              )
            ] })
          ] }),
          timeError ? /* @__PURE__ */ jsx("div", { className: "PreactCalendar-timeError", role: "alert", children: timeError }) : null
        ] }) : null,
        /* @__PURE__ */ jsxs("div", { className: "PreactCalendar-footer", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton",
              disabled: isTodayDisabled,
              onClick: () => {
                setViewMonth({ year: today.year, month: today.month });
                handleSelectDay(today);
              },
              children: "Today"
            }
          ),
          mode === "datetime" && onClose ? /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton PreactCalendar-footerButton--primary",
              onClick: () => onClose(),
              children: "Done"
            }
          ) : null
        ] })
      ]
    }
  );
}
export {
  PreactCalendar as default,
  getCalendarMonthGrid
};
//# sourceMappingURL=PreactCalendar.js.map
