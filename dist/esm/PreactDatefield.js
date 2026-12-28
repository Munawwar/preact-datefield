// lib/PreactDatefield.jsx
import { createPopper } from "@popperjs/core";
import { createPortal } from "preact/compat";
import { useEffect as useEffect4, useId as useId2, useLayoutEffect, useMemo as useMemo3, useRef as useRef5, useState as useState5 } from "preact/hooks";

// lib/OptionsListbox.jsx
import { forwardRef } from "preact/compat";
import { useCallback, useEffect, useImperativeHandle, useRef, useState } from "preact/hooks";

// lib/utils.js
var toHTMLId = (text) => text.replace(/[^a-zA-Z0-9\-_:.]/g, "");
var cx = (...classes) => classes.filter(Boolean).join(" ");
var CALENDAR_ICON_PATH = "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z";

// lib/OptionsListbox.jsx
import { jsx, jsxs } from "preact/jsx-runtime";
var OptionsListbox = forwardRef(
  ({
    id,
    filteredOptions,
    selectedValue = "",
    onOptionSelect,
    onActiveDescendantChange,
    onClose,
    noOptionsFound,
    theme,
    isOpen,
    shouldUseTray,
    showTabHint = true,
    setDropdownRef
  }, ref) => {
    const [activeDescendant, setActiveDescendant] = useState("");
    const listRef = useRef(
      /** @type {HTMLUListElement | null} */
      null
    );
    const scrollOptionIntoView = useCallback(
      /** @param {string} val */
      (val) => {
        const list = listRef.current;
        if (!list || !val) return;
        const elId = `${id}-option-${toHTMLId(val)}`;
        const selector = typeof CSS !== "undefined" && typeof CSS.escape === "function" ? `#${CSS.escape(elId)}` : `[id="${elId.replace(/"/g, '\\"')}"]`;
        const el = list.querySelector(selector);
        if (!el) return;
        const lr = list.getBoundingClientRect();
        const ir = el.getBoundingClientRect();
        if (ir.bottom > lr.bottom) list.scrollTop += ir.bottom - lr.bottom;
        else if (ir.top < lr.top) list.scrollTop += ir.top - lr.top;
      },
      [id]
    );
    useImperativeHandle(
      ref,
      () => {
        const len = filteredOptions.length;
        const cur = () => activeDescendant ? filteredOptions.findIndex((o) => o.value === activeDescendant) : -1;
        const moveTo = (idx) => {
          const val = filteredOptions[idx]?.value;
          if (val !== void 0) {
            setActiveDescendant(val);
            scrollOptionIntoView(val);
          }
        };
        const pageSize = () => {
          const list = listRef.current;
          const h = list?.querySelector(".PreactDatefield-option")?.getBoundingClientRect().height || 0;
          return list && h > 0 ? Math.max(1, Math.floor(list.clientHeight / h)) : 10;
        };
        return {
          navigateDown: () => len && moveTo((cur() + 1) % len),
          navigateUp: () => {
            if (!len) return;
            const c = cur();
            moveTo(c <= 0 ? len - 1 : c - 1);
          },
          navigateToFirst: () => moveTo(0),
          navigateToLast: () => moveTo(len - 1),
          navigatePageDown: () => len && moveTo(Math.min(cur() + pageSize(), len - 1)),
          navigatePageUp: () => {
            if (!len) return;
            const c = cur();
            moveTo(Math.max((c < 0 ? len : c) - pageSize(), 0));
          },
          selectActive: () => {
            if (!activeDescendant || !filteredOptions.some((o) => o.value === activeDescendant)) {
              return false;
            }
            onOptionSelect(activeDescendant);
            onClose?.();
            return true;
          },
          clearActiveDescendant: () => setActiveDescendant("")
        };
      },
      [activeDescendant, filteredOptions, scrollOptionIntoView, onOptionSelect, onClose]
    );
    useEffect(() => {
      setActiveDescendant(isOpen ? filteredOptions[0]?.value || "" : "");
    }, [isOpen, filteredOptions]);
    useEffect(() => {
      onActiveDescendantChange?.(activeDescendant);
    }, [activeDescendant, onActiveDescendantChange]);
    if (!isOpen) return null;
    return (
      // biome-ignore lint/a11y/useFocusableInteractive: listbox focus stays on the combobox input via aria-activedescendant
      /* @__PURE__ */ jsxs(
        "ul",
        {
          className: cx(
            "PreactDatefield-options",
            `PreactDatefield--${theme}`,
            shouldUseTray && "PreactDatefield-options--tray"
          ),
          role: "listbox",
          id: `${id}-options-listbox`,
          ref: (el) => {
            listRef.current = el;
            if (setDropdownRef && !shouldUseTray) setDropdownRef(el);
          },
          onMouseDown: shouldUseTray ? void 0 : (e) => e.preventDefault(),
          children: [
            filteredOptions.map((option) => {
              const isActive = activeDescendant === option.value;
              const isSelected = Boolean(selectedValue && selectedValue === option.value);
              return /* @__PURE__ */ jsxs(
                "li",
                {
                  id: `${id}-option-${toHTMLId(option.value)}`,
                  className: cx(
                    "PreactDatefield-option",
                    isActive && "PreactDatefield-option--active",
                    isSelected && "PreactDatefield-option--selected"
                  ),
                  role: "option",
                  tabIndex: -1,
                  "aria-selected": isSelected,
                  onMouseEnter: () => setActiveDescendant(option.value),
                  onMouseDown: (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onOptionSelect(option.value);
                    onClose?.();
                  },
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionLabel", children: option.label }),
                    option.hint ? /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionHint", children: option.hint }) : null,
                    !shouldUseTray && showTabHint && isActive ? /* @__PURE__ */ jsxs("kbd", { className: "PreactDatefield-optionTabHint", children: [
                      /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionTabIcon", children: "\u21E5" }),
                      "Tab"
                    ] }) : null
                  ]
                },
                option.value
              );
            }),
            filteredOptions.length === 0 && /* @__PURE__ */ jsx(
              "li",
              {
                className: "PreactDatefield-option PreactDatefield-option--disabled",
                "aria-disabled": "true",
                children: noOptionsFound
              }
            )
          ]
        }
      )
    );
  }
);
var OptionsListbox_default = OptionsListbox;

// lib/PreactCalendar.jsx
import { useEffect as useEffect2, useId, useMemo, useRef as useRef2, useState as useState2 } from "preact/hooks";

// lib/calendarUtils.js
var tzFormatterCache = /* @__PURE__ */ new Map();
var pad = (n, size = 2) => String(n).padStart(size, "0");
var daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
var formatISODate = (d) => `${d.year}-${pad(d.month)}-${pad(d.day)}`;
function parseISODate(str) {
  const m = str?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month) ? { year, month, day } : null;
}
var compareDates = (a, b) => (
  /** @type {-1 | 0 | 1} */
  Math.sign(a.year - b.year || a.month - b.month || a.day - b.day)
);
function addDays(d, deltaDays) {
  const u = new Date(Date.UTC(d.year, d.month - 1, d.day + deltaDays));
  return { year: u.getUTCFullYear(), month: u.getUTCMonth() + 1, day: u.getUTCDate() };
}
function addMonths(d, deltaMonths) {
  const u = new Date(Date.UTC(d.year, d.month - 1 + deltaMonths, 1));
  const year = u.getUTCFullYear();
  const month = u.getUTCMonth() + 1;
  return { year, month, day: Math.min(d.day, daysInMonth(year, month)) };
}
var addYears = (d, deltaYears) => addMonths(d, deltaYears * 12);
function startOfWeek(d, firstDayOfWeek) {
  const dow = new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay();
  return addDays(d, -((dow - firstDayOfWeek + 7) % 7));
}
var endOfWeek = (d, firstDayOfWeek) => addDays(startOfWeek(d, firstDayOfWeek), 6);
function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const start = (firstDayOfWeek % 7 + 7) % 7;
  const leading = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - start + 7) % 7;
  const weekCount = Math.ceil((leading + daysInMonth(year, month)) / 7);
  const weeks = [];
  let offset = 1 - leading;
  for (let w = 0; w < weekCount; w += 1) {
    const week = [];
    for (let d = 0; d < 7; d += 1, offset += 1) {
      const u = new Date(Date.UTC(year, month - 1, offset));
      const cy = u.getUTCFullYear();
      const cm = u.getUTCMonth() + 1;
      const cd = u.getUTCDate();
      week.push({
        year: cy,
        month: cm,
        day: cd,
        iso: formatISODate({ year: cy, month: cm, day: cd }),
        inMonth: cy === year && cm === month
      });
    }
    weeks.push(week);
  }
  return weeks;
}
function getFirstDayOfWeek(locale) {
  if (!locale || typeof Intl === "undefined" || typeof Intl.Locale !== "function") return 0;
  try {
    const loc = new Intl.Locale(locale);
    const info = loc.getWeekInfo?.() || loc.weekInfo;
    if (typeof info?.firstDay === "number") return info.firstDay % 7;
  } catch {
  }
  return 0;
}
var fmtUTC = (locale, opts) => new Intl.DateTimeFormat(locale, { ...opts, timeZone: "UTC" });
function getLocalizedWeekdays(locale, firstDayOfWeek) {
  const shortFmt = fmtUTC(locale, { weekday: "short" });
  const longFmt = fmtUTC(locale, { weekday: "long" });
  return Array.from({ length: 7 }, (_, i) => {
    const sample = new Date(Date.UTC(2024, 0, 7 + (firstDayOfWeek + i) % 7));
    return { short: shortFmt.format(sample), long: longFmt.format(sample) };
  });
}
function getLocalizedMonths(locale) {
  const fmt = fmtUTC(locale, { month: "long" });
  return Array.from({ length: 12 }, (_, m) => fmt.format(new Date(Date.UTC(2024, m, 15))));
}
var getLocalizedMonthLabel = (year, month, locale) => fmtUTC(locale, { month: "long", year: "numeric" }).format(
  new Date(Date.UTC(year, month - 1, 15))
);
var getLocalizedDayAriaLabel = (d, locale) => fmtUTC(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(
  new Date(Date.UTC(d.year, d.month - 1, d.day))
);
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
  const p = {};
  for (const { type, value } of getTzFormatter(timezone).formatToParts(new Date(epochMs))) {
    if (type !== "literal") p[type] = +value;
  }
  return {
    year: p.year || 0,
    month: p.month || 1,
    day: p.day || 1,
    hour: p.hour || 0,
    minute: p.minute || 0,
    second: p.second || 0
  };
}
function getTodayInTimezone(timezone, now = /* @__PURE__ */ new Date()) {
  try {
    const { year, month, day } = getZonedParts(now.getTime(), timezone);
    return { year, month, day };
  } catch {
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() };
  }
}
function isoToCalendarParts(value, mode, timezone) {
  if (!value) return null;
  const ms = mode === "datetime" ? Date.parse(value) : Number.NaN;
  if (Number.isNaN(ms)) {
    const p = parseISODate(value);
    return p ? { ...p, hour: 0, minute: 0, second: 0 } : null;
  }
  try {
    return getZonedParts(ms, timezone);
  } catch {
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
function getOffsetMs(epochMs, timezone) {
  const baseMs = Math.trunc(epochMs / 1e3) * 1e3;
  const z = getZonedParts(baseMs, timezone);
  return Date.UTC(z.year, z.month - 1, z.day, z.hour, z.minute, z.second) - baseMs;
}
function calendarPartsToUTCISO(parts, timezone, millisecond = 0) {
  const desired = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    0
  );
  try {
    let guess = desired;
    for (let i = 0; i < 3; i += 1) {
      const next = desired - getOffsetMs(guess, timezone);
      if (next === guess) break;
      guess = next;
    }
    const finalEpoch = guess + millisecond;
    const c = getZonedParts(finalEpoch, timezone);
    if (c.year !== parts.year || c.month !== parts.month || c.day !== parts.day || c.hour !== parts.hour || c.minute !== parts.minute || c.second !== parts.second) {
      return { iso: null, dstGap: true };
    }
    return { iso: new Date(finalEpoch).toISOString(), dstGap: false };
  } catch {
    return { iso: new Date(desired + millisecond).toISOString(), dstGap: false };
  }
}
function isCalendarDateAllowed(date, { minDate, maxDate, mode, minValue, maxValue, timezone }) {
  if (mode === "date") {
    return (!minDate || compareDates(date, minDate) >= 0) && (!maxDate || compareDates(date, maxDate) <= 0);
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
  return (Number.isNaN(minMs) || Number.isNaN(endMs) || endMs >= minMs) && (Number.isNaN(maxMs) || Number.isNaN(startMs) || startMs <= maxMs);
}

// lib/PreactCalendar.jsx
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "preact/jsx-runtime";
var HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
var SIXTY = Array.from({ length: 60 }, (_, i) => i);
function parseRangeValue(value) {
  if (!value) return { start: null, end: null };
  const [s, e] = value.split("/");
  return { start: parseISODate(s || ""), end: parseISODate(e || "") };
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
  const [viewMonth, setViewMonth] = useState2(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month
  }));
  const [focusedDate, setFocusedDate] = useState2(
    /** @type {PlainDate} */
    initialAnchor
  );
  const [pendingStart, setPendingStart] = useState2(
    /** @type {PlainDate | null} */
    null
  );
  const [hoveredDate, setHoveredDate] = useState2(
    /** @type {PlainDate | null} */
    null
  );
  const [announcement, setAnnouncement] = useState2("");
  const [timeError, setTimeError] = useState2("");
  const isEndFavor = timeFavor === "end";
  const [timeParts, setTimeParts] = useState2(() => ({
    hour: parsedSingle ? parsedSingle.hour : isEndFavor ? 23 : 0,
    minute: parsedSingle ? parsedSingle.minute : isEndFavor ? 59 : 0,
    second: parsedSingle ? parsedSingle.second : isEndFavor ? 59 : 0
  }));
  useEffect2(() => {
    if (selectionMode === "single" && parsedSingle) {
      const { year, month, day, hour, minute, second } = parsedSingle;
      setTimeParts({ hour, minute, second });
      setFocusedDate({ year, month, day });
      setViewMonth({ year, month });
      setTimeError("");
    }
  }, [selectionMode, parsedSingle]);
  const dayButtonRefs = useRef2(
    /** @type {Map<string, HTMLButtonElement>} */
    /* @__PURE__ */ new Map()
  );
  const shouldFocusGridRef = useRef2(autoFocus);
  useEffect2(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    dayButtonRefs.current.get(formatISODate(focusedDate))?.focus({ preventScroll: true });
  }, [focusedDate]);
  const minDate = useMemo(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = useMemo(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const isDateDisabled = (d) => !isCalendarDateAllowed(d, { minDate, maxDate, mode, minValue, maxValue, timezone });
  const weekdays = useMemo(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
  );
  const monthNames = useMemo(() => getLocalizedMonths(locale), [locale]);
  const yearOptions = useMemo(() => {
    const start = Math.min(
      minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100,
      viewMonth.year
    );
    const end = Math.max(
      maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20,
      viewMonth.year
    );
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [minDate, maxDate, today.year, viewMonth.year]);
  const displayedMonths = useMemo(
    () => Array.from({ length: monthCount }, (_, offset) => {
      const m = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, offset);
      return {
        offset,
        year: m.year,
        month: m.month,
        label: getLocalizedMonthLabel(m.year, m.month, locale),
        weeks: getCalendarMonthGrid(m.year, m.month, firstDayOfWeek)
      };
    }),
    [viewMonth, monthCount, locale, firstDayOfWeek]
  );
  const setView = (year, month) => {
    setViewMonth({ year, month });
    setFocusedDate((d) => ({ year, month, day: Math.min(d.day, daysInMonth(year, month)) }));
  };
  const shiftViewMonth = (delta) => {
    const next = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, delta);
    setViewMonth({ year: next.year, month: next.month });
    setFocusedDate((d) => addMonths(d, delta));
    setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
  };
  const commitDateTime = (date, time) => {
    const msPart = isEndFavor && time.hour === 23 && time.minute === 59 && time.second === 59 ? 999 : 0;
    const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, msPart);
    if (!resolved.iso) {
      setTimeError(
        resolved.dstGap ? `Invalid time (skipped for daylight saving in ${timezone})` : "Invalid time"
      );
      return;
    }
    const ms = Date.parse(resolved.iso);
    const minMs = minValue ? Date.parse(minValue) : Number.NaN;
    const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
    if (!Number.isNaN(minMs) && ms < minMs || !Number.isNaN(maxMs) && ms > maxMs) {
      setTimeError("Outside allowed date range");
      return;
    }
    setTimeError("");
    onChange(resolved.iso);
  };
  const handleSelectDay = (date) => {
    if (isDateDisabled(date)) return;
    setFocusedDate(date);
    if (selectionMode === "range") {
      if (!pendingStart) {
        setPendingStart(date);
        setAnnouncement(
          `Start date ${getLocalizedDayAriaLabel(date, locale)} selected. Choose an end date.`
        );
        return;
      }
      const [start, end] = compareDates(pendingStart, date) <= 0 ? [pendingStart, date] : [date, pendingStart];
      setPendingStart(null);
      setHoveredDate(null);
      setAnnouncement(
        `Range selected: ${getLocalizedDayAriaLabel(start, locale)} to ${getLocalizedDayAriaLabel(end, locale)}`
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
  const handleGridKeyDown = (e) => {
    const d = focusedDate;
    const moves = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      Home: () => startOfWeek(d, firstDayOfWeek),
      End: () => endOfWeek(d, firstDayOfWeek),
      PageUp: () => e.shiftKey ? addYears(d, -1) : addMonths(d, -1),
      PageDown: () => e.shiftKey ? addYears(d, 1) : addMonths(d, 1)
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
  const updateTime = (nextTime) => {
    setTimeParts(nextTime);
    const target = parsedSingle ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day } : focusedDate;
    if (!isDateDisabled(target)) commitDateTime(target, nextTime);
  };
  const activeRange = useMemo(() => {
    if (selectionMode !== "range") return { start: null, end: null };
    if (!pendingStart) return parsedRange;
    const end = hoveredDate || focusedDate || pendingStart;
    return compareDates(pendingStart, end) <= 0 ? { start: pendingStart, end } : { start: end, end: pendingStart };
  }, [selectionMode, pendingStart, hoveredDate, focusedDate, parsedRange]);
  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedIso = parsedSingle ? formatISODate(parsedSingle) : "";
  const rangeStartIso = activeRange.start ? formatISODate(activeRange.start) : "";
  const rangeEndIso = activeRange.end ? formatISODate(activeRange.end) : "";
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;
  const renderTimeSelect = (label, val, list, onVal) => /* @__PURE__ */ jsx2(
    "select",
    {
      className: "PreactCalendar-timeSelect",
      "aria-label": label,
      value: val,
      onChange: (e) => onVal(+e.currentTarget.value),
      children: list.map((n) => /* @__PURE__ */ jsx2("option", { value: n, children: pad(n) }, n))
    }
  );
  return /* @__PURE__ */ jsxs2(
    "div",
    {
      id: `${id}-calendar`,
      className: cx("PreactCalendar", `PreactDatefield--${theme}`, className),
      role: "dialog",
      "aria-label": "Calendar",
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose?.();
        }
      },
      children: [
        /* @__PURE__ */ jsx2("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-header", children: [
          /* @__PURE__ */ jsx2(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Previous month",
              onClick: () => shiftViewMonth(-1),
              children: "\u2039"
            }
          ),
          /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-selectors", children: [
            /* @__PURE__ */ jsx2(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Month",
                value: viewMonth.month,
                onChange: (e) => setView(viewMonth.year, +e.currentTarget.value),
                children: monthNames.map((name, idx) => /* @__PURE__ */ jsx2("option", { value: idx + 1, children: name }, name))
              }
            ),
            /* @__PURE__ */ jsx2(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Year",
                value: viewMonth.year,
                onChange: (e) => setView(+e.currentTarget.value, viewMonth.month),
                children: yearOptions.map((y) => /* @__PURE__ */ jsx2("option", { value: y, children: y }, y))
              }
            )
          ] }),
          /* @__PURE__ */ jsx2(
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
        /* @__PURE__ */ jsx2(
          "div",
          {
            className: cx("PreactCalendar-months", monthCount > 1 && "PreactCalendar-months--multi"),
            children: displayedMonths.map((monthObj) => {
              const headingId = `${id}-calendar-heading-${monthObj.offset}`;
              return /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-month", children: [
                /* @__PURE__ */ jsx2(
                  "div",
                  {
                    id: headingId,
                    className: monthCount > 1 ? "PreactCalendar-monthHeading" : "PreactDatefield-srOnly",
                    children: monthObj.label
                  }
                ),
                /* @__PURE__ */ jsxs2(
                  "table",
                  {
                    className: "PreactCalendar-grid",
                    role: "grid",
                    "aria-labelledby": headingId,
                    onKeyDown: handleGridKeyDown,
                    children: [
                      /* @__PURE__ */ jsx2("thead", { children: /* @__PURE__ */ jsx2("tr", { children: weekdays.map((wd) => /* @__PURE__ */ jsx2(
                        "th",
                        {
                          scope: "col",
                          abbr: wd.long,
                          className: "PreactCalendar-weekday",
                          children: wd.short
                        },
                        wd.long
                      )) }) }),
                      /* @__PURE__ */ jsx2("tbody", { children: monthObj.weeks.map((week, wIdx) => /* @__PURE__ */ jsx2("tr", { children: week.map((cell) => {
                        const disabled = isDateDisabled(cell);
                        const isToday = cell.iso === todayIso;
                        const isRangeStart = selectionMode === "range" && cell.iso === rangeStartIso;
                        const isRangeEnd = selectionMode === "range" && cell.iso === rangeEndIso;
                        const isInRange = selectionMode === "range" && activeRange.start !== null && activeRange.end !== null && compareDates(cell, activeRange.start) > 0 && compareDates(cell, activeRange.end) < 0;
                        const isSelected = selectionMode === "single" && cell.iso === selectedIso || isRangeStart || isRangeEnd;
                        return /* @__PURE__ */ jsx2("td", { className: "PreactCalendar-cell", children: /* @__PURE__ */ jsx2(
                          "button",
                          {
                            type: "button",
                            ref: (el) => {
                              if (!cell.inMonth) return;
                              if (el) dayButtonRefs.current.set(cell.iso, el);
                              else dayButtonRefs.current.delete(cell.iso);
                            },
                            className: cx(
                              "PreactCalendar-day",
                              !cell.inMonth && "PreactCalendar-day--outside",
                              isToday && "PreactCalendar-day--today",
                              isSelected && "PreactCalendar-day--selected",
                              isRangeStart && "PreactCalendar-day--rangeStart",
                              isRangeEnd && "PreactCalendar-day--rangeEnd",
                              isInRange && "PreactCalendar-day--inRange",
                              disabled && "PreactCalendar-day--disabled"
                            ),
                            tabIndex: cell.inMonth && cell.iso === focusedIso ? 0 : -1,
                            disabled,
                            "aria-label": getLocalizedDayAriaLabel(cell, locale),
                            "aria-current": isToday ? "date" : void 0,
                            "aria-pressed": isSelected ? "true" : "false",
                            "data-date": cell.iso,
                            onClick: () => handleSelectDay(cell),
                            onMouseEnter: () => {
                              if (selectionMode === "range" && pendingStart && !disabled) {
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
        mode === "datetime" && selectionMode === "single" ? /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeSection", children: [
          /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeRow", children: [
            /* @__PURE__ */ jsx2("span", { className: "PreactCalendar-timeLabel", children: "Time" }),
            /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeControls", children: [
              renderTimeSelect(
                "Hour",
                hour12,
                HOURS_12,
                (h12) => updateTime({ ...timeParts, hour: isPM ? h12 % 12 + 12 : h12 % 12 })
              ),
              /* @__PURE__ */ jsx2("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
              renderTimeSelect(
                "Minute",
                timeParts.minute,
                SIXTY,
                (minute) => updateTime({ ...timeParts, minute })
              ),
              allowSeconds ? /* @__PURE__ */ jsxs2(Fragment, { children: [
                /* @__PURE__ */ jsx2("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                renderTimeSelect(
                  "Second",
                  timeParts.second,
                  SIXTY,
                  (second) => updateTime({ ...timeParts, second })
                )
              ] }) : null,
              /* @__PURE__ */ jsx2(
                "button",
                {
                  type: "button",
                  className: "PreactCalendar-meridiemButton",
                  "aria-label": `Switch to ${isPM ? "AM" : "PM"}`,
                  onClick: () => updateTime({ ...timeParts, hour: timeParts.hour + (isPM ? -12 : 12) }),
                  children: isPM ? "PM" : "AM"
                }
              )
            ] })
          ] }),
          timeError ? /* @__PURE__ */ jsx2("div", { className: "PreactCalendar-timeError", role: "alert", children: timeError }) : null
        ] }) : null,
        /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-footer", children: [
          /* @__PURE__ */ jsx2(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton",
              disabled: isDateDisabled(today),
              onClick: () => {
                setViewMonth({ year: today.year, month: today.month });
                handleSelectDay(today);
              },
              children: "Today"
            }
          ),
          mode === "datetime" && onClose ? /* @__PURE__ */ jsx2(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton PreactCalendar-footerButton--primary",
              onClick: onClose,
              children: "Done"
            }
          ) : null
        ] })
      ]
    }
  );
}

// lib/TraySearchList.jsx
import { useEffect as useEffect3, useRef as useRef4, useState as useState4 } from "preact/hooks";

// lib/hooks.js
import { useCallback as useCallback2, useMemo as useMemo2, useRef as useRef3, useState as useState3 } from "preact/hooks";
function useLive(initialValue) {
  const [tick, setTick] = useState3(0);
  const ref = useRef3(initialValue);
  const get = useMemo2(() => () => ref.current, [tick]);
  const set = useCallback2(
    /** @param {T} v */
    (v) => {
      if (v !== ref.current) {
        ref.current = v;
        setTick((x) => x + 1);
      }
    },
    []
  );
  return [get, set];
}
var isTouch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;
var initHeight = typeof window !== "undefined" ? window.visualViewport?.height ?? 0 : 0;
function subscribeToVirtualKeyboard({ heightCallback }) {
  const vv = typeof window !== "undefined" ? window.visualViewport : null;
  if (!isTouch || !vv) return null;
  const onResize = () => {
    const diff = initHeight - vv.height;
    heightCallback?.(diff, diff > 150);
  };
  vv.addEventListener("resize", onResize, { passive: true });
  return () => vv.removeEventListener("resize", onResize);
}

// lib/TraySearchList.jsx
import { jsx as jsx3, jsxs as jsxs3 } from "preact/jsx-runtime";
var TraySearchList = ({
  id,
  isOpen,
  onClose,
  trayLabel,
  theme,
  placeholder,
  onInputChange,
  initialInputValue = "",
  onKeyDown,
  onOpenCalendar,
  activeDescendantId,
  children
}) => {
  const [trayInputValue, setTrayInputValue] = useState4("");
  const [kbHeight, setKbHeight] = useState4(0);
  const inputRef = useRef4(
    /** @type {HTMLInputElement | null} */
    null
  );
  const initialRef = useRef4(initialInputValue);
  initialRef.current = initialInputValue;
  const kbClosedRef = useRef4(false);
  const roTimerRef = useRef4(
    /** @type {ReturnType<typeof setTimeout> | null} */
    null
  );
  const preventKbReopen = () => {
    const input = inputRef.current;
    if (!input || !kbClosedRef.current || document.activeElement !== input) return;
    input.setAttribute("readonly", "readonly");
    if (roTimerRef.current) clearTimeout(roTimerRef.current);
    roTimerRef.current = setTimeout(() => {
      input.removeAttribute("readonly");
      roTimerRef.current = null;
    }, 10);
  };
  useEffect3(() => {
    if (!isOpen) {
      setTrayInputValue("");
      setKbHeight(0);
      return;
    }
    const initial = initialRef.current || "";
    setTrayInputValue(initial);
    const scroller = (
      /** @type {HTMLElement} */
      document.scrollingElement || document.documentElement
    );
    const prevOverflow = scroller.style.overflow;
    scroller.style.overflow = "hidden";
    const unsub = subscribeToVirtualKeyboard({
      heightCallback(h, visible) {
        setKbHeight(visible ? h : 0);
        kbClosedRef.current = !visible;
      }
    });
    if (inputRef.current) {
      inputRef.current.focus();
      if (initial) inputRef.current.select();
    }
    return () => {
      scroller.style.overflow = prevOverflow;
      unsub?.();
      kbClosedRef.current = false;
      if (roTimerRef.current) {
        clearTimeout(roTimerRef.current);
        roTimerRef.current = null;
      }
      inputRef.current?.removeAttribute("readonly");
    };
  }, [isOpen]);
  if (!isOpen) return null;
  return /* @__PURE__ */ jsx3(
    "div",
    {
      className: `PreactDatefield-modal PreactDatefield--${theme}`,
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose();
      },
      onKeyDown: (e) => {
        if (e.key === "Escape") onClose();
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": trayLabel ? `${id}-tray-label` : void 0,
      tabIndex: -1,
      children: /* @__PURE__ */ jsxs3("div", { className: `PreactDatefield-tray PreactDatefield--${theme}`, children: [
        /* @__PURE__ */ jsxs3("div", { className: "PreactDatefield-trayHeader", children: [
          trayLabel && /* @__PURE__ */ jsx3(
            "label",
            {
              id: `${id}-tray-label`,
              className: "PreactDatefield-trayLabel",
              htmlFor: `${id}-tray-input`,
              children: trayLabel
            }
          ),
          /* @__PURE__ */ jsxs3(
            "div",
            {
              className: cx(
                "PreactDatefield-trayInputWrap",
                !trayLabel && "PreactDatefield-trayInputWrap--noLabel"
              ),
              children: [
                /* @__PURE__ */ jsx3(
                  "input",
                  {
                    id: `${id}-tray-input`,
                    ref: inputRef,
                    type: "text",
                    value: trayInputValue,
                    placeholder,
                    onChange: (e) => {
                      const v = e.currentTarget.value;
                      setTrayInputValue(v);
                      onInputChange(v);
                    },
                    onKeyDown: (e) => {
                      onKeyDown?.(e);
                      if (e.key === "Escape" && !e.defaultPrevented) onClose();
                    },
                    className: "PreactDatefield-trayInput",
                    role: "combobox",
                    "aria-expanded": "true",
                    "aria-haspopup": "listbox",
                    "aria-controls": `${id}-options-listbox`,
                    "aria-activedescendant": activeDescendantId || void 0,
                    "aria-label": trayLabel || placeholder,
                    autoComplete: "off"
                  }
                ),
                onOpenCalendar ? /* @__PURE__ */ jsx3(
                  "button",
                  {
                    type: "button",
                    className: "PreactDatefield-calendarButton PreactDatefield-trayCalendarButton",
                    "aria-label": "Open calendar",
                    onClick: (e) => {
                      e.stopPropagation();
                      onOpenCalendar();
                    },
                    children: /* @__PURE__ */ jsx3(
                      "svg",
                      {
                        className: "PreactDatefield-calendarIcon",
                        viewBox: "0 0 24 24",
                        width: "18",
                        height: "18",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ jsx3("path", { d: CALENDAR_ICON_PATH })
                      }
                    )
                  }
                ) : null
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx3("div", { onMouseDownCapture: preventKbReopen, onTouchStartCapture: preventKbReopen, children }),
        kbHeight > 0 && /* @__PURE__ */ jsx3(
          "div",
          {
            className: "PreactDatefield-virtualKeyboardSpacer",
            style: { height: `${kbHeight}px` },
            "aria-hidden": "true"
          }
        )
      ] })
    }
  );
};
var TraySearchList_default = TraySearchList;

// lib/dateParser.js
var MONTH_KEYS = "january february march april may june july august september october november december".split(
  " "
);
var MONTH_SHORT = MONTH_KEYS.map((m) => (m[0] || "").toUpperCase() + m.slice(1, 3));
var WEEKDAY_KEYS = "sunday monday tuesday wednesday thursday friday saturday".split(" ");
var WEEKDAY_LABELS = WEEKDAY_KEYS.map((w) => (w[0] || "").toUpperCase() + w.slice(1));
var WEEKDAY_ALIASES = "sun|mon|tue,tues|wed,weds|thu,thur,thurs|fri|sat".split("|").map((s) => s.split(","));
var WORD_ONES = "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
  " "
);
var WORD_TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
var RELATIVE_DAY_KEYS = ["today", "tomorrow", "yesterday"];
var WEEKDAY_DIRECTION_KEYS = [
  "last",
  "past",
  "previous",
  "next",
  "coming",
  "upcoming",
  "following"
];
var RELATIVE_DAY_SHORTHANDS = {};
for (
  const [days, words] of
  /** @type {Array<[number, string]>} */
  [
    [0, "today tdy 2day"],
    [1, "tomorrow tmr tmrw tmrrw 2mrw tomrrow tomorow"],
    [-1, "yesterday yest ydy ystrdy yestrday yesturday"]
  ]
) {
  for (const w of words.split(" ")) RELATIVE_DAY_SHORTHANDS[w] = days;
}
var QWERTY_COORDS = {};
["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((row, r) => {
  for (let c = 0; c < row.length; c += 1) {
    const ch = row[c];
    if (ch) QWERTY_COORDS[ch] = [r, c + r * 0.5];
  }
});
var normalizeInput = (s) => s.toLowerCase().replace(/[,]+/g, " ").replace(/\s+/g, " ").trim();
var normalizeToken = (s) => s.toLowerCase().replace(/,/g, "").replace(/^[.]+|[.]+$/g, "");
var toInt = (s) => /^\d+$/.test(s) ? Number(s) : null;
var isValidDate = (y, m, d) => m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
var boundaryLabel = (b) => b === "none" ? "" : b.replace(/([A-Z])/g, " $1").toLowerCase();
var plural = (n, u) => `${n} ${u}${n === 1 ? "" : "s"}`;
function toDayNumber(token) {
  const n = toInt(token);
  if (n !== null) return n >= 1 && n <= 31 ? n : null;
  const m = token.toLowerCase().match(/^(\d{1,2})([a-z]{1,4})$/);
  if (!m || /^(a|am|p|pm)$/.test(m[2] || "")) return null;
  const day = Number(m[1]);
  return day >= 1 && day <= 31 ? day : null;
}
function damerauLevenshtein(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const mat = new Float32Array(rows * cols);
  for (let i = 0; i < rows; i += 1) mat[i * cols] = i;
  for (let j = 0; j < cols; j += 1) mat[j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const ca = a[i - 1] || "";
      const cb = b[j - 1] || "";
      let sub = 1;
      if (ca === cb) {
        sub = 0;
      } else {
        const pa = QWERTY_COORDS[ca];
        const pb = QWERTY_COORDS[cb];
        if (pa && pb && (pa[0] - pb[0]) ** 2 + (pa[1] - pb[1]) ** 2 <= 1.5) sub = 0.5;
      }
      const cell = i * cols + j;
      let dist = Math.min(
        (mat[cell - cols] ?? 0) + 1,
        (mat[cell - 1] ?? 0) + 1,
        (mat[cell - cols - 1] ?? 0) + sub
      );
      if (i > 1 && j > 1 && ca === b[j - 2] && a[i - 2] === cb) {
        dist = Math.min(dist, (mat[cell - cols * 2 - 2] ?? 0) + 1);
      }
      mat[cell] = dist;
    }
  }
  return mat[rows * cols - 1] ?? 0;
}
function fuzzyWordMatches(token, keys) {
  const out = [];
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (!key) continue;
    const distance = damerauLevenshtein(token, key);
    if (distance <= (key.length >= 8 ? 2 : 1)) out.push({ index: i, distance });
  }
  return out.sort((a, b) => a.distance - b.distance || a.index - b.index);
}
function monthMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < 12; i += 1) {
    const full = MONTH_KEYS[i] || "";
    const short = full.slice(0, 3);
    if (full.startsWith(token) || short.startsWith(token)) {
      out.push({ month: i + 1, part: token !== full && token !== short, pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, MONTH_KEYS).map((m) => ({
    month: m.index + 1,
    part: true,
    pen: m.distance + 1
  }));
}
function weekdayMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < 7; i += 1) {
    const full = WEEKDAY_KEYS[i] || "";
    const aliases = WEEKDAY_ALIASES[i] || [];
    if (full.startsWith(token) || aliases.some((a) => a.startsWith(token))) {
      out.push({ weekday: i, part: full !== token && !aliases.includes(token), pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, WEEKDAY_KEYS).map((m) => ({
    weekday: m.index,
    part: true,
    pen: m.distance + 1
  }));
}
function parseMeridiem(token) {
  const n = normalizeToken(token).replace(/\./g, "");
  return n === "a" || n === "am" ? "am" : n === "p" || n === "pm" ? "pm" : null;
}
function resolveDateOrder(dateOrder, locale) {
  if (dateOrder && dateOrder !== "auto") return dateOrder;
  if (!locale) return "DMY";
  const joined = new Intl.DateTimeFormat(locale).formatToParts(new Date(Date.UTC(2006, 0, 2))).filter((p) => p.type === "year" || p.type === "month" || p.type === "day").map((p) => p.type).join("-");
  return joined === "month-day-year" ? "MDY" : joined === "year-month-day" ? "YMD" : "DMY";
}
function normalizeYear(year, refYear) {
  if (year >= 1e3 && year <= 9999) return year;
  if (year >= 0 && year <= 99) {
    const candidate = Math.floor(refYear / 100) * 100 + year;
    return candidate > refYear + 20 ? candidate - 100 : candidate;
  }
  return null;
}
function getPairMonthDay(first, second, order) {
  if (first < 1 || second < 1 || first > 31 || second > 31 || first > 12 && second > 12)
    return [];
  if (first > 12) return [{ month: second, day: first, ambig: false, pen: 0 }];
  if (second > 12) return [{ month: first, day: second, ambig: false, pen: 0 }];
  return order === "DMY" ? [
    { month: second, day: first, ambig: true, pen: 0 },
    { month: first, day: second, ambig: true, pen: 1 }
  ] : [
    { month: first, day: second, ambig: true, pen: 0 },
    { month: second, day: first, ambig: true, pen: 1 }
  ];
}
function parseTimeFields(hRaw, mRaw, sRaw, msRaw, meridiem, allowS, allowMs) {
  const hBase = Number(hRaw);
  const minute = mRaw ? Number(mRaw) : 0;
  const second = sRaw ? Number(sRaw) : 0;
  const millisecond = msRaw ? Number(msRaw.padEnd(3, "0").slice(0, 3)) : 0;
  if ([hBase, minute, second, millisecond].some(Number.isNaN) || minute < 0 || minute > 59 || second < 0 || second > 59 || millisecond < 0 || millisecond > 999 || !allowS && !allowMs && sRaw || !allowMs && msRaw) {
    return [];
  }
  const base = { minute, second, millisecond, hadS: Boolean(sRaw), hadMs: Boolean(msRaw) };
  if (meridiem) {
    if (hBase < 1 || hBase > 12) return [];
    return [{ ...base, hour: meridiem === "pm" ? hBase % 12 + 12 : hBase % 12, assumed: false }];
  }
  if (hBase < 0 || hBase > 23) return [];
  if (hBase >= 13 || hBase === 0) return [{ ...base, hour: hBase, assumed: false }];
  return [
    { ...base, hour: hBase % 12, assumed: true },
    { ...base, hour: hBase % 12 + 12, assumed: true }
  ];
}
var TIME_ATTACHED_RE = /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?(a(?:\.?m)?|p(?:\.?m)?)$/;
var TIME_BASE_RE = /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?$/;
function parseTimeCandidates(tokens, allowS, allowMs) {
  const out = [];
  const consumed = /* @__PURE__ */ new Set();
  const pushMatches = (match, meridiem, indices) => {
    const parsed = parseTimeFields(
      match[1] || "",
      match[2],
      match[3],
      match[4],
      meridiem,
      allowS,
      allowMs
    );
    if (!parsed.length) return;
    for (const idx of indices) consumed.add(idx);
    for (const item of parsed) out.push({ ...item, used: new Set(indices) });
  };
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    if (token === "noon" || token === "midday" || token === "midnight") {
      consumed.add(i);
      out.push({
        hour: token === "midnight" ? 0 : 12,
        minute: 0,
        second: 0,
        millisecond: 0,
        used: /* @__PURE__ */ new Set([i]),
        assumed: false,
        hadS: false,
        hadMs: false
      });
      continue;
    }
    const attached = token.match(TIME_ATTACHED_RE);
    if (attached) {
      pushMatches(attached, attached[5]?.startsWith("a") ? "am" : "pm", [i]);
      continue;
    }
    const base = token.match(TIME_BASE_RE);
    if (!base) continue;
    const nextMeridiem = i + 1 < tokens.length ? parseMeridiem(tokens[i + 1] || "") : null;
    if (nextMeridiem) pushMatches(base, nextMeridiem, [i, i + 1]);
    else if (base[2]) pushMatches(base, null, [i]);
  }
  return out;
}
function getCalendarDateInTimeZone(date, timezone) {
  try {
    const p = getZonedParts(date.getTime(), timezone);
    if (p.year && p.month && p.day) {
      return {
        year: p.year,
        month: p.month,
        day: p.day,
        weekday: new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()
      };
    }
  } catch {
  }
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay()
  };
}
function shiftDate(date, delta) {
  const s = new Date(
    Date.UTC(date.year + (delta.years || 0), date.month - 1 + (delta.months || 0), 1)
  );
  s.setUTCDate(
    Math.min(date.day, daysInMonth(s.getUTCFullYear(), s.getUTCMonth() + 1)) + (delta.days || 0)
  );
  return { year: s.getUTCFullYear(), month: s.getUTCMonth() + 1, day: s.getUTCDate() };
}
function getWeekdayDate(today, targetWeekday, dayFavor) {
  if (dayFavor === "past") {
    return shiftDate(today, { days: -((today.weekday - targetWeekday + 7) % 7) });
  }
  return shiftDate(today, { days: (targetWeekday - today.weekday + 7) % 7 || 7 });
}
var startOfIsoWeek = (date) => shiftDate(date, { days: -((date.weekday + 6) % 7) });
function matchRelativeDayKeyword(token) {
  if (!token) return null;
  if (Object.hasOwn(RELATIVE_DAY_SHORTHANDS, token)) {
    return { days: RELATIVE_DAY_SHORTHANDS[token] ?? 0, part: false };
  }
  if (!/^[a-z]+$/.test(token)) return null;
  if (token.length >= 3) {
    for (let i = 0; i < 3; i += 1) {
      if (RELATIVE_DAY_KEYS[i]?.startsWith(token)) {
        return { days: i === 2 ? -1 : i, part: true };
      }
    }
  }
  if (token.length >= 4) {
    const fuzzy = fuzzyWordMatches(token, RELATIVE_DAY_KEYS)[0];
    if (fuzzy) return { days: fuzzy.index === 2 ? -1 : fuzzy.index, part: true };
  }
  return null;
}
function getDirectionOffset(token) {
  if (token === "this" || token === "current") return 0;
  if (/^(last|past|previous|prev)$/.test(token)) return -1;
  if (/^(next|coming|upcoming|following)$/.test(token)) return 1;
  return null;
}
function matchWeekdayDirection(token) {
  const direct = getDirectionOffset(token);
  if (direct !== null && token !== "current") {
    return direct === 0 ? "this" : direct > 0 ? "future" : "past";
  }
  if (token.length >= 4 && /^[a-z]+$/.test(token)) {
    const fuzzy = fuzzyWordMatches(token, WEEKDAY_DIRECTION_KEYS)[0];
    if (fuzzy) return fuzzy.index < 3 ? "past" : "future";
  }
  return null;
}
function parseWordOrInt(raw) {
  const t = raw.trim();
  if (!t) return null;
  if (/^\d+$/.test(t)) return Number(t);
  if (t === "a" || t === "an") return 1;
  if (t === "couple" || t === "a couple" || t === "a couple of") return 2;
  const oneIdx = WORD_ONES.indexOf(t);
  if (oneIdx !== -1) return oneIdx + 1;
  const tenIdx = WORD_TENS.indexOf(t);
  if (tenIdx !== -1) return (tenIdx + 2) * 10;
  const c = t.match(/^([a-z]+)[\s-]+([a-z]+)$/);
  if (c?.[1] && c[2]) {
    const ti = WORD_TENS.indexOf(c[1]);
    const oi = WORD_ONES.indexOf(c[2]);
    if (ti !== -1 && oi >= 0 && oi < 9) return (ti + 2) * 10 + oi + 1;
  }
  return null;
}
function normalizeDurationUnit(unit) {
  if (/^(d|days?)$/.test(unit)) return "day";
  if (/^(w|wks?|weeks?)$/.test(unit)) return "week";
  if (/^(mos?|months?)$/.test(unit)) return "month";
  if (/^(y|yrs?|years?)$/.test(unit)) return "year";
  return null;
}
function parseDurationDelta(amount, unit, sign) {
  if (Number.isNaN(amount) || amount < 0) return null;
  const u = normalizeDurationUnit(unit);
  return u === "day" ? { days: sign * amount } : u === "week" ? { days: sign * amount * 7 } : u === "month" ? { months: sign * amount } : u === "year" ? { years: sign * amount } : null;
}
var resolveYears = (hasPassed, todayYear, dayFavor) => !hasPassed ? [todayYear] : dayFavor === "future" ? [todayYear + 1, todayYear] : [todayYear, todayYear + 1];
function getPeriodRange(unit, offset, today) {
  if (unit === "week" || unit === "weekend") {
    const base = shiftDate(startOfIsoWeek(today), {
      days: offset * 7 + (unit === "weekend" ? 5 : 0)
    });
    return [base, shiftDate(base, { days: unit === "weekend" ? 1 : 6 })];
  }
  if (unit === "month") {
    const t = shiftDate({ year: today.year, month: today.month, day: 1 }, { months: offset });
    return [
      { year: t.year, month: t.month, day: 1 },
      { year: t.year, month: t.month, day: daysInMonth(t.year, t.month) }
    ];
  }
  const y = today.year + offset;
  return [
    { year: y, month: 1, day: 1 },
    { year: y, month: 12, day: 31 }
  ];
}
function parseQuarterRange(str, refYear) {
  const m = str.match(/^(?:q([1-4])(?:\s+(\d{2,4}))?|(\d{4})\s+q([1-4]))$/);
  if (!m) return null;
  const q = Number(m[1] || m[4]);
  const rawY = m[2] || m[3];
  const year = rawY ? normalizeYear(Number(rawY), refYear) : refYear;
  if (year === null) return null;
  const sm = (q - 1) * 3 + 1;
  const em = sm + 2;
  return [
    { year, month: sm, day: 1 },
    { year, month: em, day: daysInMonth(year, em) }
  ];
}
function parseMonthTarget(str, today, dayFavor, allowShortYear) {
  const m = str.match(
    allowShortYear ? /^(?:([a-z]{3,})(?:\s+(\d{2,4}))?|(\d{4})\s+([a-z]{3,}))$/ : /^(?:([a-z]{3,})(?:\s+(\d{4}))?|(\d{4})\s+([a-z]{3,}))$/
  );
  if (!m) return null;
  const exact = monthMatches(m[1] || m[4] || "").filter((x) => !x.part);
  if (exact.length !== 1 || !exact[0]) return null;
  const month = exact[0].month;
  const rawY = m[2] || m[3] || "";
  const explicitYear = rawY ? normalizeYear(Number(rawY), today.year) : null;
  if (rawY && explicitYear === null) return null;
  const years = explicitYear !== null ? [explicitYear] : resolveYears(month < today.month, today.year, dayFavor);
  return { month, exY: explicitYear !== null, years };
}
function makeParsedDate(date, used, overrides = {}) {
  return {
    year: date.year,
    month: date.month,
    day: date.day,
    used,
    exY: true,
    exM: true,
    exD: true,
    ambig: false,
    pen: 0,
    part: false,
    boundary: "none",
    weekday: null,
    ...overrides
  };
}
function parsePeriodBoundaryCandidates(joined, allIndices, today, dayFavor) {
  const build = (edge2, unit, offset) => {
    const r = getPeriodRange(unit, offset, today);
    const boundary = (
      /** @type {InferredBoundary} */
      `${edge2}Of${(unit[0] || "").toUpperCase()}${unit.slice(1)}`
    );
    return [makeParsedDate(r[edge2 === "end" ? 1 : 0], allIndices, { boundary })];
  };
  const sh = joined.match(/^([se])o([wmy])$/);
  if (sh?.[1] && sh[2]) {
    const unit = sh[2] === "w" ? "week" : sh[2] === "m" ? "month" : "year";
    return build(sh[1] === "e" ? "end" : "start", unit, 0);
  }
  const bm = joined.match(/^(start|beginning|begin|end)\s+of\s+(?:the\s+)?(.+)$/);
  if (!bm?.[1] || !bm[2]) return [];
  const edge = bm[1] === "end" ? "end" : "start";
  const target = bm[2].trim();
  const rm = target.match(
    /^(?:(this|current|last|past|previous|prev|next|coming|upcoming|following)\s+)?(week|wk|month|mo|year|yr)$/
  );
  if (rm?.[2]) {
    const offset = getDirectionOffset(rm[1] || "this") ?? 0;
    const unit = rm[2].startsWith("w") ? "week" : rm[2].startsWith("m") ? "month" : "year";
    return build(edge, unit, offset);
  }
  if (/^\d{4}$/.test(target)) {
    const y = Number(target);
    return [
      makeParsedDate(
        edge === "end" ? { year: y, month: 12, day: 31 } : { year: y, month: 1, day: 1 },
        allIndices,
        { boundary: edge === "end" ? "endOfYear" : "startOfYear" }
      )
    ];
  }
  const qRange = parseQuarterRange(target, today.year);
  if (qRange) {
    return [
      makeParsedDate(qRange[edge === "end" ? 1 : 0], allIndices, {
        boundary: edge === "end" ? "endOfMonth" : "startOfMonth"
      })
    ];
  }
  const mt = parseMonthTarget(target, today, dayFavor, true);
  if (mt) {
    return mt.years.map(
      (year, idx) => makeParsedDate(
        { year, month: mt.month, day: edge === "end" ? daysInMonth(year, mt.month) : 1 },
        allIndices,
        {
          exY: mt.exY,
          pen: idx * 2,
          boundary: edge === "end" ? "endOfMonth" : "startOfMonth"
        }
      )
    );
  }
  return [];
}
function parseRelativeDateCandidates(tokens, consumed, today, dayFavor) {
  const rem = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (token) rem.push({ index: i, token });
  }
  if (!rem.length) return [];
  const allIndices = new Set(rem.map((x) => x.index));
  if (rem.length === 1 && rem[0]) {
    const kw = matchRelativeDayKeyword(rem[0].token);
    if (kw) {
      return [
        makeParsedDate(shiftDate(today, { days: kw.days }), /* @__PURE__ */ new Set([rem[0].index]), {
          part: kw.part
        })
      ];
    }
  }
  const joined = rem.map((x) => x.token).join(" ");
  if (/^(?:the )?day (?:after tomorrow|before yesterday)$/.test(joined)) {
    return [
      makeParsedDate(shiftDate(today, { days: joined.includes("after") ? 2 : -2 }), allIndices)
    ];
  }
  const boundaryCands = parsePeriodBoundaryCandidates(joined, allIndices, today, dayFavor);
  if (boundaryCands.length) return boundaryCands;
  if (rem.length === 2 && rem[0] && rem[1]) {
    const [mod, target] = rem;
    const dir = matchWeekdayDirection(mod.token);
    if (dir) {
      const pu = /^(week|wk)$/.test(target.token) ? "week" : /^(month|mo)$/.test(target.token) ? "month" : /^(year|yr)$/.test(target.token) ? "year" : null;
      if (pu) {
        const sign = dir === "future" ? 1 : -1;
        const startOfPeriod = getPeriodRange(pu, dir === "this" ? 0 : sign, today)[0];
        const rawDates = dir === "this" ? [startOfPeriod] : [
          shiftDate(
            today,
            pu === "week" ? { days: 7 * sign } : pu === "month" ? { months: sign } : { years: sign }
          ),
          startOfPeriod
        ];
        const seen = /* @__PURE__ */ new Set();
        const out = [];
        for (const d of rawDates) {
          const k = formatISODate(d);
          if (!seen.has(k)) {
            seen.add(k);
            out.push(makeParsedDate(d, allIndices, { pen: out.length }));
          }
        }
        return out;
      }
      const wMatches = weekdayMatches(target.token);
      if (wMatches.length) {
        const out = [];
        const todayIso = (today.weekday + 6) % 7;
        for (const w of wMatches) {
          let cands;
          if (dir === "this") {
            const targetIso = (w.weekday + 6) % 7;
            const sameWeek = shiftDate(today, { days: targetIso - todayIso });
            if (w.weekday === today.weekday) cands = [today];
            else if (targetIso > todayIso) cands = [sameWeek];
            else {
              const up = getWeekdayDate(today, w.weekday, "future");
              cands = dayFavor === "future" ? [up, sameWeek] : [sameWeek, up];
            }
          } else {
            const step = dir === "future" ? 7 : -7;
            if (w.weekday === today.weekday) cands = [shiftDate(today, { days: step })];
            else {
              const nearest = getWeekdayDate(today, w.weekday, dir);
              cands = [nearest, shiftDate(nearest, { days: step })];
            }
          }
          cands.forEach((c, idx) => {
            out.push(
              makeParsedDate(c, /* @__PURE__ */ new Set([mod.index, target.index]), {
                exY: false,
                exM: false,
                exD: false,
                pen: w.pen + idx,
                part: w.part,
                weekday: w.weekday
              })
            );
          });
        }
        return out;
      }
    }
  }
  const pastMatch = joined.match(/^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+ago$/);
  const futureMatch = joined.match(/^in\s+(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))$/) || joined.match(/^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+(?:from\s+(?:now|today)|later|ahead)$/);
  const om = pastMatch || futureMatch;
  if (!om) return [];
  const amount = parseWordOrInt(om[1] || om[3] || "");
  if (amount === null) return [];
  const delta = parseDurationDelta(amount, om[2] || om[4] || "", pastMatch ? -1 : 1);
  return delta ? [makeParsedDate(shiftDate(today, delta), allIndices)] : [];
}
function parseDateCandidates(tokens, consumed, today, order, timeFavor, dayFavor, diag) {
  const rel = parseRelativeDateCandidates(tokens, consumed, today, dayFavor);
  if (rel.length) return rel;
  const out = [];
  const todayUTC = Date.UTC(today.year, today.month - 1, today.day);
  const push = (year, month, day, used, opts = {}) => {
    if (!isValidDate(year, month, day)) {
      if (diag) diag.bad = true;
      return;
    }
    out.push(makeParsedDate({ year, month, day }, used, opts));
  };
  const pushYearless = (month, day, used, ambig, basePen, part) => {
    const passed = isValidDate(today.year, month, day) && Date.UTC(today.year, month - 1, day) < todayUTC;
    resolveYears(passed, today.year, dayFavor).forEach(
      (y, i) => push(y, month, day, used, { exY: false, ambig, pen: basePen + i * 1.5, part })
    );
  };
  const separated = [];
  const namedSep = [];
  const monthToks = [];
  const numToks = [];
  const dayToks = [];
  const weekdayToks = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    const sm = token.match(/^(\d{1,4})[/.-](\d{1,2})(?:[/.-](\d{1,4}))?$/);
    if (sm) {
      separated.push({
        index: i,
        a: Number(sm[1]),
        b: Number(sm[2]),
        c: sm[3] ? Number(sm[3]) : null
      });
      continue;
    }
    const nm = token.match(/^([a-z0-9]+)[/.-]([a-z0-9]+)(?:[/.-]([a-z0-9]+))?$/);
    if (nm) {
      const parts = [nm[1] || "", nm[2] || "", ...nm[3] ? [nm[3]] : []];
      const mIdx = parts.findIndex((p) => /^[a-z]+$/.test(p) && monthMatches(p).length);
      if (mIdx !== -1) {
        namedSep.push({
          index: i,
          other: parts.filter((_, idx) => idx !== mIdx),
          months: monthMatches(parts[mIdx] || "")
        });
        continue;
      }
    }
    const months = monthMatches(token);
    if (months.length) monthToks.push({ index: i, len: token.length, months });
    const weekdays = weekdayMatches(token);
    if (weekdays.length) weekdayToks.push({ index: i, weekdays });
    if (months.length || weekdays.length) continue;
    const day = toDayNumber(token);
    if (day !== null) dayToks.push({ index: i, value: day });
    const num = toInt(token);
    if (num !== null) numToks.push({ index: i, value: num, len: token.length });
  }
  for (const { a, b, c, index } of separated) {
    const used = /* @__PURE__ */ new Set([index]);
    if (c !== null) {
      if (a >= 1e3 && a <= 9999) {
        push(a, b, c, used);
      } else {
        const ny = normalizeYear(c, today.year);
        if (ny !== null) {
          for (const p of getPairMonthDay(a, b, order)) {
            push(ny, p.month, p.day, used, { ambig: p.ambig, pen: p.pen });
          }
        }
      }
    } else if (a >= 1e3 && a <= 9999 && b >= 1 && b <= 12) {
      const isEnd = timeFavor === "end";
      push(a, b, isEnd ? daysInMonth(a, b) : 1, used, {
        exD: false,
        boundary: isEnd ? "endOfMonth" : "startOfMonth"
      });
    } else {
      for (const p of getPairMonthDay(a, b, order)) {
        pushYearless(p.month, p.day, used, p.ambig, p.pen, false);
      }
    }
  }
  for (const { other, months, index } of namedSep) {
    const entries = other.map((raw) => ({ raw, num: toInt(raw), day: toDayNumber(raw) }));
    if (entries.some((e) => e.num === null && e.day === null)) continue;
    const used = /* @__PURE__ */ new Set([index]);
    if (entries.length === 1 && entries[0]) {
      const e = entries[0];
      if (e.day !== null && e.raw.length <= 4 && (e.num === null || e.num <= 31)) {
        for (const m of months) pushYearless(m.month, e.day, used, false, m.pen, m.part);
      } else if (diag && e.num !== null && (e.num === 0 || e.num >= 32 && e.num < 1e3)) {
        diag.bad = true;
      }
    } else if (entries.length === 2 && entries[0] && entries[1]) {
      const [e1, e2] = entries;
      const interps = [];
      const addInterp = (dE, yE, pen) => {
        if (dE.day === null || yE.num === null || yE.raw.length !== 4 && yE.raw.length !== 2) {
          return;
        }
        const ny = normalizeYear(yE.num, today.year);
        if (ny !== null) interps.push({ day: dE.day, year: ny, pen });
      };
      if (e1.raw.length === 4 && e1.num !== null && e1.num >= 1e3) addInterp(e2, e1, 0);
      else if (e2.raw.length === 4 && e2.num !== null && e2.num >= 1e3) addInterp(e1, e2, 0);
      else {
        addInterp(e1, e2, order === "YMD" ? 1 : 0);
        addInterp(e2, e1, order === "YMD" ? 0 : 1);
      }
      if (!interps.length && diag) diag.bad = true;
      for (const m of months) {
        for (const it of interps) {
          push(it.year, m.month, it.day, used, { pen: m.pen + it.pen, part: m.part });
        }
      }
    }
  }
  const yearNums = numToks.filter((t) => t.value >= 1e3 && t.value <= 9999).map((t) => ({ index: t.index, value: t.value, isShort: false }));
  const shortYears = numToks.filter((t) => t.len === 2 && t.value >= 0 && t.value <= 99).map((t) => ({
    index: t.index,
    value: normalizeYear(t.value, today.year) ?? 2e3 + t.value,
    isShort: true
  }));
  const allYears = [...yearNums, ...shortYears];
  if (monthToks.length && dayToks.length) {
    for (const mt of monthToks) {
      for (const m of mt.months) {
        for (const dt of dayToks) {
          const years = allYears.filter((t) => t.index !== dt.index);
          if (years.length) {
            for (const yt of years) {
              const posPen = !yt.isShort ? 0 : mt.index < yt.index && yt.index < dt.index ? 2 : yt.index < dt.index ? order === "YMD" ? 0 : 1 : order === "YMD" ? 1 : 0;
              push(yt.value, m.month, dt.value, /* @__PURE__ */ new Set([mt.index, dt.index, yt.index]), {
                pen: m.pen + posPen,
                part: m.part
              });
            }
          } else {
            pushYearless(m.month, dt.value, /* @__PURE__ */ new Set([mt.index, dt.index]), false, m.pen, m.part);
          }
        }
      }
    }
  } else if (monthToks.length) {
    const hasOutDay = numToks.some((t) => t.value >= 32 && t.value < 1e3);
    if (numToks.some((t) => t.value === 0) || yearNums.length > 0 && hasOutDay) {
      if (diag) diag.bad = true;
    } else if (!separated.length && !namedSep.length && !hasOutDay && numToks.length === yearNums.length) {
      for (const mt of monthToks) {
        if (mt.len < 3) continue;
        for (const m of mt.months) {
          if (m.part) continue;
          const entries = yearNums.length ? yearNums.map((y) => ({
            year: y.value,
            exY: true,
            yIdx: (
              /** @type {number | null} */
              y.index
            ),
            pen: 0
          })) : resolveYears(m.month < today.month, today.year, dayFavor).map((year, idx) => ({
            year,
            exY: false,
            yIdx: (
              /** @type {number | null} */
              null
            ),
            pen: idx * 2
          }));
          for (const e of entries) {
            const used = /* @__PURE__ */ new Set([mt.index, ...e.yIdx !== null ? [e.yIdx] : []]);
            const endDay = daysInMonth(e.year, m.month);
            const bounds = timeFavor === "end" ? [
              [endDay, "endOfMonth"],
              [1, "startOfMonth"]
            ] : [
              [1, "startOfMonth"],
              [endDay, "endOfMonth"]
            ];
            bounds.forEach(
              ([day, boundary], idx) => push(e.year, m.month, day, used, {
                exY: e.exY,
                exD: false,
                pen: m.pen + e.pen + idx * 0.5,
                boundary
              })
            );
          }
        }
      }
    }
  }
  if (!monthToks.length && !separated.length && !namedSep.length) {
    if (yearNums.length === 1 && yearNums[0] && !dayToks.length && numToks.length === 1) {
      const isEnd = timeFavor === "end";
      push(yearNums[0].value, isEnd ? 12 : 1, isEnd ? 31 : 1, /* @__PURE__ */ new Set([yearNums[0].index]), {
        exM: false,
        exD: false,
        boundary: isEnd ? "endOfYear" : "startOfYear"
      });
    }
    const nonYear = numToks.filter((t) => t.value < 1e3);
    if (nonYear.length >= 2 && nonYear[0] && nonYear[1]) {
      const [first, second] = nonYear;
      const fy = yearNums[0] || (nonYear.length >= 3 ? shortYears.find((t) => t.index !== first.index && t.index !== second.index) || null : null);
      for (const p of getPairMonthDay(first.value, second.value, order)) {
        if (fy) {
          push(fy.value, p.month, p.day, /* @__PURE__ */ new Set([first.index, second.index, fy.index]), {
            ambig: p.ambig,
            pen: p.pen
          });
        } else {
          pushYearless(p.month, p.day, /* @__PURE__ */ new Set([first.index, second.index]), p.ambig, p.pen, false);
        }
      }
    }
    if (dayToks[0]) {
      const fd = dayToks[0];
      const fy = yearNums[0] || null;
      push(
        fy ? fy.value : today.year,
        today.month,
        fd.value,
        /* @__PURE__ */ new Set([fd.index, ...fy ? [fy.index] : []]),
        { exY: Boolean(fy), exM: false }
      );
    }
  }
  if (!separated.length && !namedSep.length && !numToks.length && !dayToks.length && weekdayToks.length) {
    for (const wt of weekdayToks) {
      for (const w of wt.weekdays) {
        const past = getWeekdayDate(today, w.weekday, "past");
        const up = getWeekdayDate(today, w.weekday, "future");
        const cands = w.weekday === today.weekday ? dayFavor === "future" ? [up, today, shiftDate(today, { days: -7 })] : [shiftDate(today, { days: -7 }), today, up] : dayFavor === "future" ? [up, past] : [past, up];
        cands.forEach(
          (c, idx) => push(c.year, c.month, c.day, /* @__PURE__ */ new Set([wt.index]), {
            exY: false,
            exM: false,
            exD: false,
            pen: idx + w.pen,
            part: w.part,
            weekday: w.weekday
          })
        );
      }
    }
  }
  if (diag && (separated.length || namedSep.length) && !out.length) diag.bad = true;
  return out;
}
function scoreCandidate(c, exTime, assumed, ignored, mode) {
  return 100 + (c.exY ? 9 : -9) + (c.exM ? 8 : -8) + (c.exD ? 8 : -8) + (exTime ? 12 : mode === "datetime" ? -4 : 0) - (c.ambig ? 3 : 0) - c.pen * 2 - (c.part ? 2 : 0) - (assumed ? 2 : 0) - (c.boundary !== "none" ? 2 : 0) - ignored * 2;
}
function toTimeLabel(h, min, s, ms, incS, incMs) {
  const sec = incMs ? `:${pad(s)}.${pad(ms, 3)}` : incS ? `:${pad(s)}` : "";
  return `${h % 12 || 12}:${pad(min)}${sec} ${h >= 12 ? "PM" : "AM"}`;
}
var toDateLabel = (y, m, d) => `${MONTH_SHORT[m - 1] || MONTH_SHORT[0]} ${d}, ${y}`;
var formatDateTimeLabel = (y, m, d, h, min, s, ms, tz, allowS, allowMs, dateLbl) => `${dateLbl || toDateLabel(y, m, d)} - ${toTimeLabel(
  h,
  min,
  s,
  ms,
  (allowS || allowMs) && (s !== 0 || ms !== 0),
  allowMs && ms !== 0
)} (${tz})`;
function toParsedDateLabel(d, today) {
  const base = toDateLabel(d.year, d.month, d.day);
  if (d.weekday == null) return base;
  const diff = Date.UTC(d.year, d.month - 1, d.day) - Date.UTC(today.year, today.month - 1, today.day);
  return `${diff < 0 ? "Past" : diff > 0 ? "Upcoming" : "Today"} ${WEEKDAY_LABELS[d.weekday]}, ${base}`;
}
function resolveZonedDateTime(p, ms, tz, allowGapShift = false) {
  const exact = calendarPartsToUTCISO(p, tz, ms);
  if (exact.iso) return { iso: exact.iso, dstGap: false, parts: { ...p, millisecond: ms } };
  if (!allowGapShift) return { iso: null, dstGap: exact.dstGap, parts: null };
  const desired = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second, 0);
  const shifted = desired - getOffsetMs(desired - 216e5, tz) + ms;
  return {
    iso: new Date(shifted).toISOString(),
    dstGap: false,
    parts: { ...getZonedParts(shifted, tz), millisecond: ms }
  };
}
function projectToTimeZone(value, srcTz, tz, fallback) {
  if (srcTz !== tz) {
    const ms = Date.parse(value);
    if (!Number.isNaN(ms)) {
      return {
        parts: { ...getZonedParts(ms, tz), millisecond: new Date(ms).getUTCMilliseconds() },
        conv: true
      };
    }
  }
  return { parts: fallback, conv: false };
}
function toComparableValue(value, mode) {
  if (!value) return null;
  if (mode === "date") {
    const p = value.length === 10 ? parseISODate(value) : null;
    return p ? Date.UTC(p.year, p.month - 1, p.day) : null;
  }
  const t = Date.parse(value);
  return Number.isNaN(t) ? null : t;
}
var suggestionComparableValue = (s) => s.mode === "date" ? Date.UTC(s.year, s.month - 1, s.day) : Date.parse(s.value);
function isWithinBounds(s, min, max) {
  const v = suggestionComparableValue(s);
  return !Number.isNaN(v) && (min === null || v >= min) && (max === null || v <= max);
}
function formatRelativeHint(year, month, day, valueIso, inferredTime, today, now, mode) {
  const diffDays = Math.round(
    (Date.UTC(year, month - 1, day) - Date.UTC(today.year, today.month - 1, today.day)) / 864e5
  );
  const rel = (diff, lbl) => diff > 0 ? `in ${lbl}` : `${lbl} ago`;
  if (mode === "datetime" && diffDays === 0 && !inferredTime) {
    const ms = Date.parse(valueIso);
    if (!Number.isNaN(ms)) {
      const diffMins = Math.round((ms - now.getTime()) / 6e4);
      if (diffMins === 0) return "now";
      const abs2 = Math.abs(diffMins);
      return rel(diffMins, abs2 < 60 ? `${abs2} min` : plural(Math.round(abs2 / 60), "hour"));
    }
  }
  if (diffDays === 0) return "today";
  if (diffDays === 1) return "tomorrow";
  if (diffDays === -1) return "yesterday";
  const abs = Math.abs(diffDays);
  if (abs < 30) return rel(diffDays, `${abs} days`);
  if (abs < 365)
    return rel(diffDays, plural(Math.max(1, Math.min(11, Math.round(abs / 30.4375))), "month"));
  return rel(diffDays, plural(Math.max(1, Math.round(abs / 365.25)), "year"));
}
function formatRangeDurationHint(start, end, mode, swapped = false) {
  let base = "";
  if (mode === "datetime" && !start.inferredTime && !end.inferredTime) {
    const sm = Date.parse(start.value);
    const em = Date.parse(end.value);
    if (!Number.isNaN(sm) && !Number.isNaN(em) && em >= sm) {
      const mins = Math.round((em - sm) / 6e4);
      if (mins < 2880) {
        base = mins < 60 ? `${mins} min` : mins % 60 === 0 ? plural(mins / 60, "hour") : `${Math.floor(mins / 60)}h ${mins % 60}m`;
      }
    }
  }
  if (!base) {
    const days = Math.max(
      1,
      Math.round(
        (Date.UTC(end.year, end.month - 1, end.day) - Date.UTC(start.year, start.month - 1, start.day)) / 864e5
      ) + 1
    );
    base = days <= 31 ? plural(days, "day") : days < 365 ? `~${plural(Math.max(1, Math.round(days / 30.4375)), "month")}` : `~${plural(Math.max(1, Math.round(days / 365.25)), "year")}`;
  }
  return swapped ? `${base} (swapped)` : base;
}
function makeSuggestion(f, today, now) {
  return {
    inferredBoundary: "none",
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
    ...f,
    hint: f.hint ?? formatRelativeHint(f.year, f.month, f.day, f.value, f.inferredTime, today, now, f.mode)
  };
}
function buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now) {
  const { year, month, day } = getCalendarDateInTimeZone(defaultDate, timezone);
  const today = getCalendarDateInTimeZone(now, timezone);
  const common = {
    score: -1e3,
    timezone,
    mode,
    inferredYear: true,
    inferredMonth: true,
    inferredDay: true,
    inferredTime: true
  };
  if (mode === "date") {
    return makeSuggestion(
      {
        ...common,
        label: toDateLabel(year, month, day),
        value: formatISODate({ year, month, day }),
        year,
        month,
        day
      },
      today,
      now
    );
  }
  const isEnd = timeFavor === "end";
  const [hour, minute, second, millisecond] = isEnd ? [23, 59, 59, 999] : [0, 0, 0, 0];
  const inferredBoundary = isEnd ? "endOfDay" : "startOfDay";
  const res = resolveZonedDateTime(
    { year, month, day, hour, minute, second },
    millisecond,
    timezone,
    true
  );
  return makeSuggestion(
    {
      ...common,
      label: `${toDateLabel(year, month, day)} - ${boundaryLabel(inferredBoundary)} (${timezone})`,
      value: res.iso || "",
      inferredBoundary,
      ...res.parts || { year, month, day, hour, minute, second, millisecond }
    },
    today,
    now
  );
}
function resolveParserOptions(options = {}) {
  const mode = options.mode || "date";
  const now = options.now || /* @__PURE__ */ new Date();
  return {
    mode,
    timeFavor: options.timeFavor === "end" ? "end" : "start",
    dayFavor: options.dayFavor === "future" ? "future" : "past",
    now,
    defaultDate: options.defaultDate || now,
    includeDefault: options.includeDefaultOption !== false,
    timezone: options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    order: resolveDateOrder(options.dateOrder || "DMY", options.locale),
    allowS: Boolean(options.allowSeconds),
    allowMs: Boolean(options.allowMilliseconds),
    min: toComparableValue(options.minValue, mode),
    max: toComparableValue(options.maxValue, mode),
    maxOpts: Math.max(1, options.maxOptions || 10)
  };
}
function resolveCanonicalTimeZone(rawTz, fallback) {
  if (!rawTz) return null;
  if (rawTz.toLowerCase() === fallback.toLowerCase()) return fallback;
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: rawTz }).resolvedOptions().timeZone;
  } catch {
    return null;
  }
}
function extractExplicitDisplayHints(tokens, defaultTz) {
  const consumed = /* @__PURE__ */ new Set();
  let explicitBoundary = null;
  let sourceTimezone = defaultTz;
  const lastIdx = tokens.length - 1;
  const tzMatch = (tokens[lastIdx] || "").match(/^\(([^()]+)\)$/);
  if (tzMatch?.[1]) {
    const canonical = resolveCanonicalTimeZone(tzMatch[1], defaultTz);
    if (canonical) {
      sourceTimezone = canonical;
      consumed.add(lastIdx);
    }
  }
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const t = normalizeToken(tokens[i] || "");
    if (t === "eod" || t === "sod") {
      explicitBoundary = t === "eod" ? "endOfDay" : "startOfDay";
      consumed.add(i);
      if (i > 0 && tokens[i - 1] === "-") consumed.add(i - 1);
      break;
    }
    if (i + 2 >= tokens.length || consumed.has(i + 1) || consumed.has(i + 2)) continue;
    const third = normalizeToken(tokens[i + 2] || "");
    if (normalizeToken(tokens[i + 1] || "") !== "of" || t !== "start" && t !== "end" || !/^(day|week|month|year)$/.test(third) || third !== "day" && !(i > 0 && tokens[i - 1] === "-")) {
      continue;
    }
    explicitBoundary = /** @type {InferredBoundary} */
    `${t}Of${(third[0] || "").toUpperCase()}${third.slice(1)}`;
    consumed.add(i);
    consumed.add(i + 1);
    consumed.add(i + 2);
    if (i > 0 && tokens[i - 1] === "-") consumed.add(i - 1);
    break;
  }
  return { consumed, explicitBoundary, sourceTimezone };
}
function addTimeIndices(tokens, timeIndices, target) {
  for (const idx of timeIndices) {
    target.add(idx);
    if (idx > 0 && (tokens[idx - 1] === "-" || tokens[idx - 1] === "at")) target.add(idx - 1);
  }
}
function parseISODateTimeSuggestion(input, opts) {
  const m = input.match(
    /^(\d{4})-(\d{2})-(\d{2})t(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(z|[+-]\d{2}:?\d{2})?$/
  );
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const hour = Number(m[4]);
  const minute = Number(m[5]);
  const second = m[6] ? Number(m[6]) : 0;
  const millisecond = m[7] ? Number(m[7].padEnd(3, "0").slice(0, 3)) : 0;
  const offsetRaw = m[8] || null;
  if (!isValidDate(year, month, day)) return { suggestion: null, detail: "invalid_date" };
  if (hour > 23 || minute > 59 || second > 59) return { suggestion: null, detail: null };
  const { mode, timezone, allowS, allowMs, min, max } = opts;
  let target = { year, month, day, hour, minute, second, millisecond };
  let isoValue = "";
  if (offsetRaw) {
    let offsetMs = 0;
    if (offsetRaw !== "z") {
      const digits = offsetRaw.slice(1).replace(":", "");
      const oh = Number(digits.slice(0, 2));
      const om = Number(digits.slice(2, 4));
      if (oh > 23 || om > 59) return { suggestion: null, detail: null };
      offsetMs = (offsetRaw[0] === "-" ? -1 : 1) * (oh * 60 + om) * 6e4;
    }
    const epochMs = Date.UTC(year, month - 1, day, hour, minute, second, millisecond) - offsetMs;
    target = {
      ...getZonedParts(epochMs, timezone),
      millisecond: new Date(epochMs).getUTCMilliseconds()
    };
    isoValue = new Date(epochMs).toISOString();
  } else if (mode === "datetime") {
    const res = resolveZonedDateTime(target, millisecond, timezone);
    if (!res.iso) return { suggestion: null, detail: res.dstGap ? "dst_gap" : null };
    isoValue = res.iso;
  }
  const today = getCalendarDateInTimeZone(opts.now, timezone);
  const suggestion = makeSuggestion(
    mode === "date" ? {
      label: toDateLabel(target.year, target.month, target.day),
      value: formatISODate(target),
      score: 140,
      timezone,
      mode,
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: true,
      year: target.year,
      month: target.month,
      day: target.day
    } : {
      label: formatDateTimeLabel(
        target.year,
        target.month,
        target.day,
        target.hour,
        target.minute,
        target.second,
        target.millisecond,
        timezone,
        allowS,
        allowMs
      ),
      value: isoValue,
      score: 140,
      timezone,
      mode,
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: false,
      ...target
    },
    today,
    opts.now
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return { suggestion: ok ? suggestion : null, detail: ok ? null : "out_of_bounds" };
}
function parsePointInput(input, opts) {
  const normalized = normalizeInput(input || "");
  const {
    mode,
    timeFavor,
    dayFavor,
    now,
    defaultDate,
    includeDefault,
    timezone,
    order,
    allowS,
    allowMs,
    min,
    max,
    maxOpts
  } = opts;
  const inverted = min !== null && max !== null && min > max;
  if (!normalized) {
    if (!includeDefault || inverted)
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    const def = buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now);
    return {
      suggestions: isWithinBounds(def, min, max) ? [def] : [],
      invalidDetail: null,
      invalidTimezone: null
    };
  }
  const iso = parseISODateTimeSuggestion(normalized, opts);
  if (iso) {
    return {
      suggestions: iso.suggestion ? [iso.suggestion] : [],
      invalidDetail: iso.detail,
      invalidTimezone: iso.detail === "dst_gap" ? timezone : null
    };
  }
  const tokens = normalized.split(" ").filter(Boolean);
  const {
    consumed: hintIndices,
    explicitBoundary,
    sourceTimezone
  } = extractExplicitDisplayHints(tokens, timezone);
  const effFavor = explicitBoundary?.startsWith("end") ? "end" : explicitBoundary?.startsWith("start") ? "start" : timeFavor;
  const timeCands = parseTimeCandidates(tokens, allowS, allowMs);
  const consumed = new Set(hintIndices);
  for (const t of timeCands) addTimeIndices(tokens, t.used, consumed);
  const today = getCalendarDateInTimeZone(now, timezone);
  const diag = { bad: false };
  let dateCands = parseDateCandidates(tokens, consumed, today, order, effFavor, dayFavor, diag);
  if (!dateCands.length && mode === "datetime" && (timeCands.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")) {
    dateCands = [makeParsedDate(today, /* @__PURE__ */ new Set(), { exY: false, exM: false, exD: false })];
  }
  if (!dateCands.length) {
    return {
      suggestions: [],
      invalidDetail: diag.bad ? "invalid_date" : null,
      invalidTimezone: null
    };
  }
  const suggestions = [];
  const seen = /* @__PURE__ */ new Set();
  let sawDstGap = false;
  for (const dc of dateCands) {
    const baseUsed = /* @__PURE__ */ new Set([...dc.used, ...hintIndices]);
    const inferredFlags = {
      timezone,
      mode,
      inferredYear: !dc.exY,
      inferredMonth: !dc.exM,
      inferredDay: !dc.exD
    };
    if (mode === "date") {
      const value = formatISODate(dc);
      if (seen.has(value)) continue;
      seen.add(value);
      const rel = formatRelativeHint(dc.year, dc.month, dc.day, value, true, today, now, mode);
      const pref = boundaryLabel(dc.boundary);
      suggestions.push(
        makeSuggestion(
          {
            ...inferredFlags,
            label: toParsedDateLabel(dc, today),
            hint: pref ? `${pref} \xB7 ${rel}` : rel,
            value,
            score: scoreCandidate(
              dc,
              false,
              false,
              Math.max(0, tokens.length - baseUsed.size),
              mode
            ),
            inferredBoundary: dc.boundary,
            inferredTime: true,
            year: dc.year,
            month: dc.month,
            day: dc.day
          },
          today,
          now
        )
      );
      continue;
    }
    if (timeCands.length) {
      for (const tc of timeCands) {
        const rawParts = {
          year: dc.year,
          month: dc.month,
          day: dc.day,
          hour: tc.hour,
          minute: tc.minute,
          second: tc.second
        };
        const res2 = resolveZonedDateTime(rawParts, tc.millisecond, sourceTimezone);
        if (!res2.iso) {
          if (res2.dstGap) sawDstGap = true;
          continue;
        }
        if (seen.has(res2.iso)) continue;
        seen.add(res2.iso);
        const used = new Set(baseUsed);
        addTimeIndices(tokens, tc.used, used);
        const { parts: p2, conv: conv2 } = projectToTimeZone(res2.iso, sourceTimezone, timezone, {
          ...rawParts,
          millisecond: tc.millisecond
        });
        const dLbl = conv2 ? toDateLabel(p2.year, p2.month, p2.day) : toParsedDateLabel(dc, today);
        suggestions.push(
          makeSuggestion(
            {
              ...inferredFlags,
              label: `${dLbl} - ${toTimeLabel(p2.hour, p2.minute, p2.second, p2.millisecond, tc.hadS, tc.hadMs)} (${timezone})`,
              value: res2.iso,
              score: scoreCandidate(
                dc,
                true,
                tc.assumed,
                Math.max(0, tokens.length - used.size),
                mode
              ),
              inferredTime: false,
              ...p2
            },
            today,
            now
          )
        );
      }
      continue;
    }
    const b = explicitBoundary || (dc.boundary === "none" ? effFavor === "end" ? "endOfDay" : "startOfDay" : dc.boundary);
    const [hour, minute, second, millisecond] = b.startsWith("end") ? [23, 59, 59, 999] : [0, 0, 0, 0];
    const res = resolveZonedDateTime(
      { year: dc.year, month: dc.month, day: dc.day, hour, minute, second },
      millisecond,
      sourceTimezone,
      true
    );
    if (!res.iso || seen.has(res.iso)) continue;
    seen.add(res.iso);
    const { parts: p, conv } = projectToTimeZone(
      res.iso,
      sourceTimezone,
      timezone,
      res.parts || {
        year: dc.year,
        month: dc.month,
        day: dc.day,
        hour,
        minute,
        second,
        millisecond
      }
    );
    const score = scoreCandidate(dc, false, false, Math.max(0, tokens.length - baseUsed.size), mode) + (b === "startOfYear" || b === "endOfYear" ? 1 : 0);
    suggestions.push(
      makeSuggestion(
        {
          ...inferredFlags,
          label: conv ? formatDateTimeLabel(
            p.year,
            p.month,
            p.day,
            p.hour,
            p.minute,
            p.second,
            p.millisecond,
            timezone,
            allowS,
            allowMs
          ) : `${toParsedDateLabel(dc, today)} - ${boundaryLabel(b)} (${timezone})`,
          value: res.iso,
          score,
          inferredBoundary: b,
          inferredTime: !explicitBoundary,
          ...p
        },
        today,
        now
      )
    );
  }
  const sliced = (inverted ? [] : suggestions.filter((s) => isWithinBounds(s, min, max))).sort(
    (a, b) => b.score - a.score || a.year - b.year || a.month - b.month || a.day - b.day || a.hour - b.hour || a.minute - b.minute || a.second - b.second || a.millisecond - b.millisecond || a.label.localeCompare(b.label)
  ).slice(0, maxOpts);
  const invalidDetail = sliced.length ? null : suggestions.length ? "out_of_bounds" : sawDstGap ? "dst_gap" : diag.bad ? "invalid_date" : null;
  return {
    suggestions: sliced,
    invalidDetail,
    invalidTimezone: invalidDetail === "dst_gap" ? sourceTimezone : null
  };
}
var buildPointSuggestions = (input, opts) => parsePointInput(input, opts).suggestions;
function buildDateSuggestions(input, options = {}) {
  return buildPointSuggestions(input, resolveParserOptions(options));
}
function anchorDate(y, m, d, tz) {
  const { iso } = calendarPartsToUTCISO(
    { year: y, month: m, day: d, hour: 12, minute: 0, second: 0 },
    tz
  );
  return new Date(iso || Date.UTC(y, m - 1, d, 12));
}
function isTimeOnlySegment(input, opts) {
  if (opts.mode !== "datetime") return false;
  const norm = normalizeInput(input || "");
  if (!norm || parseISODateTimeSuggestion(norm, opts)) return false;
  const tokens = norm.split(" ").filter(Boolean);
  const { consumed, explicitBoundary } = extractExplicitDisplayHints(tokens, opts.timezone);
  const times = parseTimeCandidates(tokens, opts.allowS, opts.allowMs);
  if (!times.length && explicitBoundary !== "startOfDay" && explicitBoundary !== "endOfDay")
    return false;
  for (const t of times) addTimeIndices(tokens, t.used, consumed);
  return !parseDateCandidates(
    tokens,
    consumed,
    getCalendarDateInTimeZone(opts.now, opts.timezone),
    opts.order,
    opts.timeFavor,
    opts.dayFavor
  ).length;
}
var isBareDaySegment = (list) => list.length > 0 && list.every((s) => s.inferredMonth && !s.inferredDay);
var isYearlessMonthDay = (s) => s.inferredYear && !s.inferredMonth;
var GHOST_UNIT_WORDS = ["days", "weeks", "months", "years"];
var GHOST_GENERAL_WORDS = [
  ...RELATIVE_DAY_KEYS,
  ...WEEKDAY_KEYS,
  ...MONTH_KEYS,
  ...WEEKDAY_DIRECTION_KEYS,
  "this",
  "from",
  "between",
  "start",
  "beginning",
  "end",
  "midnight"
];
function getDateGhostCompletion(input) {
  if (!input || /\s$/.test(input)) return "";
  const m = input.match(/^(.*?)([a-zA-Z]+)$/);
  if (!m) return "";
  const rawWord = m[2] || "";
  const word = rawWord.toLowerCase();
  const prevTokens = (m[1] || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const prev = prevTokens[prevTokens.length - 1] || "";
  let candidates = GHOST_GENERAL_WORDS;
  let minLen = 2;
  const prevNum = prev ? parseWordOrInt(prev) : null;
  if (prevNum !== null) {
    const isDigit = /^\d+$/.test(prev);
    candidates = prevNum === 1 ? ["day", "week", "month", "year", ...isDigit ? MONTH_KEYS : []] : isDigit && prevNum <= 31 ? [...GHOST_UNIT_WORDS, ...MONTH_KEYS] : GHOST_UNIT_WORDS;
    minLen = 1;
  } else if (prev === "of") {
    candidates = [
      "week",
      "month",
      "year",
      "this",
      "next",
      "last",
      ...word.length > 1 ? MONTH_KEYS : []
    ];
    minLen = 1;
  } else if (getDirectionOffset(prev) !== null && prev !== "current") {
    candidates = [...WEEKDAY_KEYS, "week", "weekend", "month", "year"];
  } else if (/^(days?|weeks?|months?|years?)$/.test(prev)) {
    candidates = ["ago", "from"];
    minLen = 1;
  } else if (prev === "from") {
    candidates = ["now", "today"];
    minLen = 1;
  }
  if (word.length < minLen || candidates.includes(word)) return "";
  let best = "";
  for (const c of candidates) {
    if (c.startsWith(word) && c !== word && (!best || c.length < best.length)) best = c;
  }
  if (!best) return "";
  const tail = best.slice(word.length);
  return rawWord.length > 1 && rawWord === rawWord.toUpperCase() ? tail.toUpperCase() : tail;
}
var RANGE_CONNECTOR_FUZZY_KEYS = ["until", "through", "upto"];
function splitRangeInput(norm) {
  const between = norm.match(/^between\s+(.+?)\s+and\s+(.+)$/);
  if (between?.[1] && between[2]) return [between[1], between[2]];
  const cleaned = norm.replace(/^from\s+/, "");
  const direct = cleaned.match(
    /^(.*?)\s(?:to|until|til|till|through|thru|upto|up to|->|[–—])\s(.*)$|^(.*?)\s*\.\.\s*(.*)$/
  );
  if (direct) {
    const l = direct[1] || direct[3] || "";
    const r = direct[2] || direct[4] || "";
    if (l && r) return [l, r];
  }
  const yr = cleaned.match(/^(\d{4})-(\d{4})$/);
  if (yr?.[1] && yr[2]) return [yr[1], yr[2]];
  const md = cleaned.match(/^([a-z]+)\s+(\d{1,2})-(\d{1,2})(?:\s+(\d{2,4}))?$/);
  if (md?.[1] && monthMatches(md[1]).length) {
    return [`${md[1]} ${md[2]}`, `${md[3]}${md[4] ? ` ${md[4]}` : ""}`];
  }
  const dm = cleaned.match(/^(\d{1,2})-(\d{1,2})\s+([a-z]+)(?:\s+(\d{2,4}))?$/);
  if (dm?.[3] && monthMatches(dm[3]).length) {
    return [dm[1] || "", `${dm[2]} ${dm[3]}${dm[4] ? ` ${dm[4]}` : ""}`];
  }
  const tokens = cleaned.split(" ").filter(Boolean);
  for (let i = 1; i < tokens.length - 1; i += 1) {
    const t = normalizeToken(tokens[i] || "");
    if (t.length >= 4 && /^[a-z]+$/.test(t) && !monthMatches(t).length && !weekdayMatches(t).length && !matchRelativeDayKeyword(t) && fuzzyWordMatches(t, RANGE_CONNECTOR_FUZZY_KEYS).length) {
      return [tokens.slice(0, i).join(" "), tokens.slice(i + 1).join(" ")];
    }
  }
  const hy = cleaned.match(/^(.*?)\s-\s(.*)$/);
  return hy?.[1] && hy[2] ? [hy[1], hy[2]] : null;
}
function resolveRangePresetBounds(norm, today, dayFavor) {
  const rm = norm.match(
    /^(last|past|previous|prev|next|coming|upcoming)\s+(?:(\d+)\s*([a-z]+)|(.+?)\s+([a-z]+))$/
  );
  if (rm) {
    const amount = parseWordOrInt(rm[2] || rm[4] || "");
    const unit = normalizeDurationUnit(rm[3] || rm[5] || "");
    if (amount && amount >= 1 && unit) {
      const sign = getDirectionOffset(rm[1] || "") === 1 ? 1 : -1;
      const shift = unit === "day" ? { days: sign * (amount - 1) } : unit === "week" ? { days: sign * (amount * 7 - 1) } : unit === "month" ? { months: sign * amount, days: -sign } : { years: sign * amount, days: -sign };
      const other = shiftDate(today, shift);
      return [sign > 0 ? [today, other] : [other, today]];
    }
  }
  const pm = norm.match(
    /^(this|last|past|previous|prev|next|coming|upcoming)\s+(week|wk|month|mo|year|yr|weekend)$/
  );
  if (pm?.[1] && pm[2]) {
    const unit = pm[2] === "weekend" ? "weekend" : pm[2].startsWith("w") ? "week" : pm[2].startsWith("m") ? "month" : "year";
    return [getPeriodRange(unit, getDirectionOffset(pm[1]) ?? 0, today)];
  }
  const qRange = parseQuarterRange(norm, today.year);
  if (qRange) return [qRange];
  if (norm === "ytd" || norm === "year to date")
    return [[{ year: today.year, month: 1, day: 1 }, today]];
  if (norm === "mtd" || norm === "month to date")
    return [[{ year: today.year, month: today.month, day: 1 }, today]];
  if (norm === "wtd" || norm === "week to date") return [[startOfIsoWeek(today), today]];
  const mt = parseMonthTarget(norm, today, dayFavor, false);
  if (mt) {
    return mt.years.map((year) => [
      { year, month: mt.month, day: 1 },
      { year, month: mt.month, day: daysInMonth(year, mt.month) }
    ]);
  }
  return [];
}
function formatRangeLabel(s, e, tz, mode) {
  const hasWd = /^(Past|Upcoming|Today)\s+/.test(s.label) || /^(Past|Upcoming|Today)\s+/.test(e.label);
  const sameDay = s.year === e.year && s.month === e.month && s.day === e.day;
  if (mode === "date") {
    if (hasWd) return `${s.label} to ${e.label}`;
    if (sameDay) return s.label;
    const sm = MONTH_SHORT[s.month - 1] || MONTH_SHORT[0];
    const em = MONTH_SHORT[e.month - 1] || MONTH_SHORT[0];
    if (s.year === e.year && s.month === e.month) return `${sm} ${s.day} \u2013 ${e.day}, ${s.year}`;
    if (s.year === e.year) return `${sm} ${s.day} \u2013 ${em} ${e.day}, ${s.year}`;
    return `${s.label} \u2013 ${e.label}`;
  }
  const suf = ` (${tz})`;
  const strip = (lbl) => lbl.endsWith(suf) ? lbl.slice(0, -suf.length) : lbl;
  const sc = strip(s.label);
  const ec = strip(e.label);
  if (sameDay && !hasWd) {
    const si = sc.indexOf(" - ");
    const ei = ec.indexOf(" - ");
    if (si !== -1 && ei !== -1)
      return `${sc.slice(0, si)} - ${sc.slice(si + 3)} \u2013 ${ec.slice(ei + 3)}${suf}`;
  }
  return `${sc} to ${ec}${suf}`;
}
function buildDateRangeSuggestions(input, options = {}) {
  const norm = normalizeInput(input || "");
  if (!norm) return [];
  const opts = resolveParserOptions({ ...options, includeDefaultOption: false });
  const { min, max, maxOpts, mode, now, timezone } = opts;
  const unbounded = { ...opts, min: null, max: null };
  const leftOpts = { ...unbounded, timeFavor: (
    /** @type {const} */
    "start"
  ) };
  const rightOpts = { ...unbounded, timeFavor: (
    /** @type {const} */
    "end"
  ) };
  const parseAt = (seg, so, y, m, d) => buildPointSuggestions(seg, { ...so, now: anchorDate(y, m, d, timezone) });
  const ranges = [];
  const seen = /* @__PURE__ */ new Set();
  const addPair = (s, e, bonus = 10, swapped = false) => {
    const sc = suggestionComparableValue(s);
    const ec = suggestionComparableValue(e);
    if (Number.isNaN(sc) || Number.isNaN(ec) || sc > ec || !isWithinBounds(s, min, max) || !isWithinBounds(e, min, max)) {
      return false;
    }
    const key = `${s.value}::${e.value}`;
    if (seen.has(key)) return true;
    seen.add(key);
    ranges.push({
      label: formatRangeLabel(s, e, timezone, mode),
      hint: formatRangeDurationHint(s, e, mode, swapped),
      startLabel: s.label,
      endLabel: e.label,
      startValue: s.value,
      endValue: e.value,
      score: s.score + e.score + bonus,
      timezone,
      mode
    });
    return true;
  };
  const today = getCalendarDateInTimeZone(now, timezone);
  const presets = resolveRangePresetBounds(norm, today, opts.dayFavor);
  if (presets.length) {
    presets.forEach(([sd, ed], idx) => {
      const s = buildPointSuggestions(formatISODate(sd), leftOpts)[0];
      const e = buildPointSuggestions(formatISODate(ed), rightOpts)[0];
      if (s && e) addPair(s, e, 20 - idx * 2);
    });
    return ranges.slice(0, maxOpts);
  }
  const split = splitRangeInput(norm);
  if (!split) return [];
  let [leftInput, rightInput] = split;
  let sharedTz = null;
  const rTz = rightInput.match(/\s\(([^()]+)\)$/);
  if (rTz?.[1] && !/\([^()]+\)$/.test(leftInput)) {
    const canonical = resolveCanonicalTimeZone(rTz[1], timezone);
    if (canonical) {
      sharedTz = canonical;
      leftInput = `${leftInput} (${canonical})`;
    }
  }
  const lTime = isTimeOnlySegment(leftInput, leftOpts);
  const rTime = isTimeOnlySegment(rightInput, rightOpts);
  if (rTime && !lTime) {
    for (const s of buildPointSuggestions(leftInput, leftOpts)) {
      const cal = sharedTz && sharedTz !== timezone ? getCalendarDateInTimeZone(new Date(s.value), sharedTz) : s;
      let matched = false;
      for (const e of parseAt(rightInput, rightOpts, cal.year, cal.month, cal.day)) {
        if (addPair(s, e, 12)) matched = true;
      }
      if (!matched) {
        const next = shiftDate(cal, { days: 1 });
        for (const e of parseAt(rightInput, rightOpts, next.year, next.month, next.day))
          addPair(s, e, 10);
      }
    }
  } else if (lTime && !rTime) {
    for (const e of buildPointSuggestions(rightInput, rightOpts)) {
      for (const s of parseAt(leftInput, leftOpts, e.year, e.month, e.day)) addPair(s, e, 12);
    }
  } else if (lTime && rTime) {
    const starts = buildPointSuggestions(leftInput, leftOpts);
    const ends = buildPointSuggestions(rightInput, rightOpts);
    let matched = false;
    for (const s of starts) for (const e of ends) if (addPair(s, e, 10)) matched = true;
    if (!matched) {
      for (const s of starts) {
        const next = shiftDate(s, { days: 1 });
        for (const e of parseAt(rightInput, rightOpts, next.year, next.month, next.day))
          addPair(s, e, 8);
      }
    }
  } else {
    let starts = buildPointSuggestions(leftInput, leftOpts);
    let ends = buildPointSuggestions(rightInput, rightOpts);
    const recover = (known, target, to, dy) => known.flatMap(
      (s) => s.inferredYear ? [] : [...parseAt(target, to, s.year, s.month, 1), ...parseAt(target, to, s.year + dy, 1, 1)]
    );
    if (starts.length && !ends.length) ends = recover(starts, rightInput, rightOpts, 1);
    else if (ends.length && !starts.length) starts = recover(ends, leftInput, leftOpts, -1);
    if (!starts.length || !ends.length) return [];
    const lBare = isBareDaySegment(starts);
    const rBare = isBareDaySegment(ends);
    if (rBare && !lBare) {
      const addBareEnd = (s, e, bonus) => {
        if (s.inferredYear && !e.inferredYear) {
          let ok = false;
          for (const rs of parseAt(leftInput, leftOpts, e.year, 1, 1))
            if (addPair(rs, e, bonus)) ok = true;
          return ok;
        }
        return addPair(s, e, bonus);
      };
      for (const s of starts) {
        if (s.inferredMonth) continue;
        const ctxEnds = parseAt(rightInput, rightOpts, s.year, s.month, 1);
        let matched = false;
        for (const e of ctxEnds) if (addBareEnd(s, e, 14)) matched = true;
        if (!matched && ctxEnds.length) {
          const nm = shiftDate({ year: s.year, month: s.month, day: 1 }, { months: 1 });
          for (const e of parseAt(rightInput, rightOpts, nm.year, nm.month, 1))
            addBareEnd(s, e, 10);
        }
      }
    } else if (lBare && !rBare) {
      for (const e of ends) {
        if (e.inferredMonth) continue;
        for (const s of parseAt(leftInput, leftOpts, e.year, e.month, 1)) addPair(s, e, 14);
      }
    } else {
      const tryYears = (seg, so, y1, y2, fn) => {
        let ok = false;
        for (const c of parseAt(seg, so, y1, 1, 1)) if (fn(c, 16)) ok = true;
        if (!ok) for (const c of parseAt(seg, so, y2, 1, 1)) fn(c, 14);
      };
      for (const s of starts) {
        for (const e of ends) {
          if (isYearlessMonthDay(s) && !e.inferredYear) {
            tryYears(leftInput, leftOpts, e.year, e.year - 1, (rs, b) => addPair(rs, e, b));
            addPair(s, e, 10);
          } else if (!s.inferredYear && isYearlessMonthDay(e)) {
            tryYears(rightInput, rightOpts, s.year, s.year + 1, (re, b) => addPair(s, re, b));
          } else {
            addPair(s, e, 10);
          }
        }
      }
      if (!ranges.length && ends.some(isYearlessMonthDay)) {
        for (const s of starts) {
          for (const re of parseAt(rightInput, rightOpts, s.year + 1, 1, 1)) addPair(s, re, 10);
        }
      }
      const [pS, pE] = [starts[0], ends[0]];
      const sameMonthRev = Boolean(
        pS && pE && pS.year === pE.year && pS.month === pE.month && pS.day > pE.day
      );
      if (!ranges.length || sameMonthRev) {
        const swStarts = buildPointSuggestions(rightInput, leftOpts);
        const swEnds = buildPointSuggestions(leftInput, rightOpts);
        for (const ss of swStarts) {
          for (const se of swEnds) {
            if (sameMonthRev && (ss.year !== se.year || ss.month !== se.month)) continue;
            addPair(ss, se, sameMonthRev ? 14 : -5, true);
          }
        }
      }
    }
  }
  return ranges.sort(
    (a, b) => b.score - a.score || a.startValue.localeCompare(b.startValue) || a.endValue.localeCompare(b.endValue) || a.label.localeCompare(b.label)
  ).slice(0, maxOpts);
}
function isoToDisplayLabel(value, options = {}) {
  if (!value) return "";
  const mode = options.mode || "date";
  const timezone = options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  try {
    if (mode === "date") {
      const p = parseISODate(value);
      if (!p) return "";
      if (options.labelFormatter) {
        return options.labelFormatter({
          ...p,
          hour: 0,
          minute: 0,
          second: 0,
          millisecond: 0,
          timezone,
          mode
        });
      }
      return toDateLabel(p.year, p.month, p.day);
    }
    const msEpoch = Date.parse(value);
    if (Number.isNaN(msEpoch)) return "";
    const z = getZonedParts(msEpoch, timezone);
    const ms = new Date(msEpoch).getUTCMilliseconds();
    if (options.labelFormatter)
      return options.labelFormatter({ ...z, millisecond: ms, timezone, mode });
    return formatDateTimeLabel(
      z.year,
      z.month,
      z.day,
      z.hour,
      z.minute,
      z.second,
      ms,
      timezone,
      Boolean(options.allowSeconds),
      Boolean(options.allowMilliseconds)
    );
  } catch {
    return "";
  }
}
function validateDateInput(input, options = {}) {
  if (!normalizeInput(input || "")) {
    return {
      isValid: !options.required,
      isEmpty: true,
      reason: options.required ? "empty" : null,
      invalidDetail: null,
      message: null,
      suggestions: []
    };
  }
  const parsed = parsePointInput(
    input,
    resolveParserOptions({ ...options, includeDefaultOption: false })
  );
  const isValid = parsed.suggestions.length > 0;
  const invalidDetail = isValid ? null : parsed.invalidDetail;
  const message = invalidDetail === "dst_gap" ? `Invalid time (skipped for daylight saving in ${parsed.invalidTimezone || "selected timezone"})` : invalidDetail === "invalid_date" ? "Invalid calendar date" : invalidDetail === "out_of_bounds" ? "Outside allowed date range" : null;
  return {
    isValid,
    isEmpty: false,
    reason: isValid ? null : "invalid",
    invalidDetail,
    message,
    suggestions: parsed.suggestions
  };
}

// lib/PreactDatefield.jsx
import { Fragment as Fragment2, jsx as jsx4, jsxs as jsxs4 } from "preact/jsx-runtime";
var Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [dir, setDir] = useState5(
    /** @type {string | null} */
    null
  );
  useEffect4(() => {
    if (rootElementRef?.current && target && typeof window !== "undefined") {
      const rootDir = window.getComputedStyle(rootElementRef.current).direction;
      setDir(rootDir !== window.getComputedStyle(target).direction ? rootDir : null);
    }
  }, [rootElementRef, target]);
  if (!target) return null;
  return createPortal(
    dir ? /* @__PURE__ */ jsx4("div", { dir: (
      /** @type {"auto" | "rtl" | "ltr"} */
      dir
    ), style: { direction: dir }, children }) : children,
    target
  );
};
var BASE_POPPER_MODIFIERS = [
  { name: "flip", enabled: true },
  { name: "eventListeners", enabled: true, options: { scroll: true, resize: true } }
];
var dropdownPopperModifiers = [
  ...BASE_POPPER_MODIFIERS,
  {
    name: "referenceElementWidth",
    enabled: true,
    phase: "beforeWrite",
    requires: ["computeStyles"],
    // @ts-ignore
    fn: ({ state }) => {
      state.styles.popper.minWidth = `${state.rects.reference.width}px`;
    },
    // @ts-ignore
    effect: ({ state }) => {
      state.elements.popper.style.minWidth = `${state.elements.reference.offsetWidth}px`;
    }
  }
];
var calendarPopperModifiers = [
  ...BASE_POPPER_MODIFIERS,
  { name: "offset", options: { offset: [0, 4] } }
];
var getPlacement = (el) => window.getComputedStyle(el).direction === "rtl" ? "bottom-end" : "bottom-start";
var preventMouseDown = (e) => e.preventDefault();
var NAV_KEY_METHOD = {
  ArrowDown: "navigateDown",
  ArrowUp: "navigateUp",
  PageDown: "navigatePageDown",
  PageUp: "navigatePageUp",
  Home: "navigateToFirst",
  End: "navigateToLast"
};
var PreactDatefield = ({
  id: idProp,
  name,
  className = "",
  value,
  onChange,
  onBlur: onBlurProp,
  mode = "date",
  timeFavor = "start",
  dayFavor = "past",
  timezone: timezoneProp,
  dateOrder = "auto",
  locale: localeProp,
  allowSeconds = false,
  allowMilliseconds = false,
  minValue,
  maxValue,
  labelFormatter,
  placeholder = "",
  required = false,
  disabled = false,
  formSubmitCompatible = false,
  theme = "system",
  tray = false,
  trayBreakpoint = "768px",
  trayLabel: trayLabelProp,
  showClearButton = false,
  portal,
  rootElementProps,
  inputProps = {},
  maxSuggestions = 10,
  showCalendar = true,
  calendar: calendarProp,
  firstDayOfWeek
}) => {
  const CalendarComponent = showCalendar ? calendarProp || PreactCalendar : null;
  const timezone = timezoneProp || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const locale = localeProp || (typeof navigator !== "undefined" ? navigator.language : void 0) || void 0;
  const resolvedTimeFavor = (
    /** @type {DateBoundaryPreference} */
    timeFavor === "end" ? "end" : "start"
  );
  const autoId = useId2();
  const id = idProp || autoId;
  const [inputValue, setInputValue] = useState5("");
  const [getIsDropdownOpen, setIsDropdownOpen] = useLive(false);
  const [getIsCalendarOpen, setIsCalendarOpen] = useLive(false);
  const [getIsFocused, setIsFocused] = useLive(false);
  const [getIsTrayOpen, setIsTrayOpen] = useLive(false);
  const [hasUserNavigated, setHasUserNavigated] = useState5(false);
  const [announcement, setAnnouncement] = useState5("");
  const [activeDescendantValue, setActiveDescendantValue] = useState5("");
  const [trayLabel, setTrayLabel] = useState5(trayLabelProp || "");
  const [trayActiveInputValue, setTrayActiveInputValue] = useState5("");
  const optionsListboxRef = useRef5(
    /** @type {OptionsListboxRef | null} */
    null
  );
  const inputRef = useRef5(
    /** @type {HTMLInputElement | null} */
    null
  );
  const rootElementRef = useRef5(
    /** @type {HTMLDivElement | null} */
    null
  );
  const dropdownPopperRef = useRef5(
    /** @type {HTMLUListElement | null} */
    null
  );
  const calendarPopperRef = useRef5(
    /** @type {HTMLDivElement | null} */
    null
  );
  const suppressFocusOpenRef = useRef5(false);
  const trayClosedExplicitlyRef = useRef5(false);
  const previousValidValueRef = useRef5(value || "");
  const lastCommittedRef = useRef5({ value: value || "", label: "" });
  useEffect4(() => {
    previousValidValueRef.current = value || "";
    if (!value) lastCommittedRef.current = { value: "", label: "" };
  }, [value]);
  const [isMobileScreen, setIsMobileScreen] = useState5(
    () => tray === "auto" && typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(`(max-width: ${trayBreakpoint})`).matches
  );
  useEffect4(() => {
    if (tray !== "auto" || typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia(`(max-width: ${trayBreakpoint})`);
    setIsMobileScreen(mq.matches);
    const onMatch = (e) => setIsMobileScreen(e.matches);
    mq.addEventListener("change", onMatch);
    return () => mq.removeEventListener("change", onMatch);
  }, [tray, trayBreakpoint]);
  const shouldUseTray = tray === true || tray === "auto" && isMobileScreen;
  const activeInputValue = getIsTrayOpen() ? trayActiveInputValue : inputValue;
  const labelOptions = useMemo3(
    () => ({ mode, timezone, allowSeconds, allowMilliseconds, labelFormatter }),
    [mode, timezone, allowSeconds, allowMilliseconds, labelFormatter]
  );
  const displayLabel = useMemo3(() => isoToDisplayLabel(value, labelOptions), [value, labelOptions]);
  const parserOptions = useMemo3(
    () => ({
      mode,
      timeFavor: resolvedTimeFavor,
      dayFavor,
      timezone,
      dateOrder,
      locale,
      allowSeconds,
      allowMilliseconds,
      minValue,
      maxValue,
      maxOptions: maxSuggestions
    }),
    [
      mode,
      resolvedTimeFavor,
      dayFavor,
      timezone,
      dateOrder,
      locale,
      allowSeconds,
      allowMilliseconds,
      minValue,
      maxValue,
      maxSuggestions
    ]
  );
  const effectivePlaceholder = placeholder || (mode === "datetime" ? 'Try "Mar 6 5pm", "tomorrow 9am", "6:30pm"' : 'Try "Mar 6", "tomorrow", "next Friday"');
  const suggestions = useMemo3(
    () => buildDateSuggestions(activeInputValue, parserOptions),
    [activeInputValue, parserOptions]
  );
  const filteredOptions = useMemo3(
    () => suggestions.map((s) => ({
      label: labelFormatter ? labelFormatter(s) : s.label,
      hint: s.hint,
      value: s.value
    })),
    [suggestions, labelFormatter]
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = useMemo3(
    () => shouldUseTray || !getIsFocused() || !hasEditedInput ? "" : getDateGhostCompletion(inputValue),
    [shouldUseTray, getIsFocused, hasEditedInput, inputValue]
  );
  const noOptionsFound = useMemo3(() => {
    if (suggestions.length > 0 || !activeInputValue.trim()) return "No dates found";
    return validateDateInput(activeInputValue, parserOptions).message || "No dates found";
  }, [suggestions.length, activeInputValue, parserOptions]);
  useLayoutEffect(() => {
    if (trayLabelProp) {
      setTrayLabel(trayLabelProp);
      return;
    }
    const el = typeof document !== "undefined" ? inputRef.current : null;
    if (!el) return;
    const labelledBy = el.getAttribute("aria-labelledby");
    const label = labelledBy && document.getElementById(labelledBy)?.textContent || el.getAttribute("aria-label") || el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent || el.closest("label")?.textContent || el.getAttribute("title") || "";
    setTrayLabel(label.trim());
  }, [trayLabelProp]);
  const isListOpen = shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen();
  const closeDropdown = () => {
    setIsDropdownOpen(false);
    setHasUserNavigated(false);
    if (dropdownPopperRef.current) dropdownPopperRef.current.style.display = "none";
    optionsListboxRef.current?.clearActiveDescendant();
  };
  useLayoutEffect(() => {
    if (getIsDropdownOpen() && !shouldUseTray && rootElementRef.current && dropdownPopperRef.current) {
      const popper = createPopper(rootElementRef.current, dropdownPopperRef.current, {
        placement: getPlacement(rootElementRef.current),
        // @ts-ignore
        modifiers: dropdownPopperModifiers
      });
      dropdownPopperRef.current.style.display = "block";
      return () => popper.destroy();
    }
    if (shouldUseTray && dropdownPopperRef.current) {
      dropdownPopperRef.current.style.display = "none";
    }
  }, [getIsDropdownOpen, shouldUseTray]);
  useLayoutEffect(() => {
    if (!getIsCalendarOpen() || !CalendarComponent) return;
    const popper = !shouldUseTray && rootElementRef.current && calendarPopperRef.current ? createPopper(rootElementRef.current, calendarPopperRef.current, {
      placement: getPlacement(rootElementRef.current),
      // @ts-ignore
      modifiers: calendarPopperModifiers
    }) : null;
    const onOutside = (e) => {
      const t = (
        /** @type {Node | null} */
        e.target
      );
      if (t && !rootElementRef.current?.contains(t) && !calendarPopperRef.current?.contains(t)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("focusin", onOutside);
      popper?.destroy();
    };
  }, [getIsCalendarOpen, CalendarComponent, shouldUseTray, setIsCalendarOpen]);
  const clearCommitted = () => {
    previousValidValueRef.current = "";
    lastCommittedRef.current = { value: "", label: "" };
    setInputValue("");
  };
  const commitValue = (nextValue, fallbackLabel = nextValue, alwaysNotify = true) => {
    const canonicalLabel = isoToDisplayLabel(nextValue, labelOptions) || fallbackLabel;
    previousValidValueRef.current = nextValue;
    lastCommittedRef.current = { value: nextValue, label: canonicalLabel };
    setInputValue(canonicalLabel);
    if (inputRef.current) {
      inputRef.current.value = canonicalLabel;
      inputRef.current.setCustomValidity("");
    }
    setAnnouncement(`Selected ${canonicalLabel}`);
    if (alwaysNotify || nextValue !== value) onChange(nextValue);
  };
  const handleOptionSelect = (selectedValue) => {
    const match = suggestions.find((s) => s.value === selectedValue);
    const fallback = match ? labelFormatter ? labelFormatter(match) : match.label : selectedValue;
    commitValue(selectedValue, fallback, true);
    closeDropdown();
  };
  const openTray = () => {
    if (!shouldUseTray) return;
    setTrayActiveInputValue(displayLabel);
    setIsTrayOpen(true);
    setIsDropdownOpen(false);
    trayClosedExplicitlyRef.current = false;
  };
  const closeTray = () => {
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    trayClosedExplicitlyRef.current = true;
    inputRef.current?.focus();
  };
  const applyEditedInput = (next, moveCaret = false) => {
    lastCommittedRef.current = { value: "", label: "" };
    setHasUserNavigated(false);
    setInputValue(next);
    if (moveCaret && inputRef.current) {
      inputRef.current.value = next;
      inputRef.current.setSelectionRange(next.length, next.length);
    }
    setIsDropdownOpen(true);
  };
  const handleInputChange = (e) => {
    if (shouldUseTray) {
      e.preventDefault();
      openTray();
      return;
    }
    applyEditedInput(e.currentTarget.value);
  };
  const acceptGhostCompletion = () => {
    if (!ghostTail) return false;
    applyEditedInput(inputValue + ghostTail, true);
    return true;
  };
  const handleInputFocus = () => {
    setIsFocused(true);
    setHasUserNavigated(false);
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    if (getIsCalendarOpen()) setIsCalendarOpen(false);
    if (shouldUseTray) {
      if (!trayClosedExplicitlyRef.current) openTray();
      trayClosedExplicitlyRef.current = false;
    } else {
      if (value) inputRef.current?.select();
      setIsDropdownOpen(true);
    }
  };
  const handleInputBlur = () => {
    if (getIsTrayOpen() || getIsCalendarOpen()) return;
    setIsFocused(false);
    closeDropdown();
    const input = inputRef.current;
    const text = input?.value?.trim() || "";
    if (!text) {
      clearCommitted();
      if (value !== "") onChange("");
      input?.setCustomValidity(required ? "Please select a date" : "");
    } else if (text === displayLabel || lastCommittedRef.current.value && text === lastCommittedRef.current.label) {
      input?.setCustomValidity("");
    } else {
      const validation = validateDateInput(text, parserOptions);
      const best = validation.suggestions[0];
      if (best) {
        commitValue(best.value, labelFormatter ? labelFormatter(best) : best.label, false);
      } else if (previousValidValueRef.current) {
        setInputValue(isoToDisplayLabel(previousValidValueRef.current, labelOptions));
        input?.setCustomValidity("");
      } else {
        setInputValue("");
        if (value !== "") onChange("");
        input?.setCustomValidity(required ? validation.message || "Please enter a valid date" : "");
      }
    }
    setAnnouncement("");
    if (onBlurProp && input) onBlurProp(new FocusEvent("blur"));
  };
  const handleNavKey = (e, isEmpty, isTray) => {
    const method = NAV_KEY_METHOD[e.key];
    if (!method) return false;
    const isHomeEnd = e.key === "Home" || e.key === "End";
    if (isHomeEnd && (!e.ctrlKey && !isEmpty || !isTray && !getIsDropdownOpen())) {
      return false;
    }
    e.preventDefault();
    if (!isTray) {
      if (!isHomeEnd) setIsDropdownOpen(true);
      setHasUserNavigated(true);
    }
    optionsListboxRef.current?.[method]();
    return true;
  };
  const handleTrayKeyDown = (e) => {
    if (handleNavKey(e, !trayActiveInputValue, true)) return;
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      optionsListboxRef.current?.selectActive();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (!optionsListboxRef.current?.selectActive() && !trayActiveInputValue.trim()) {
        clearCommitted();
        if (value !== "") onChange("");
        closeTray();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeTray();
    }
  };
  const handleKeyDown = (e) => {
    if (handleNavKey(e, !inputValue, false)) return;
    if (e.key === "ArrowRight") {
      const input = inputRef.current;
      if (ghostTail && input && input.selectionStart === inputValue.length && input.selectionEnd === inputValue.length) {
        e.preventDefault();
        acceptGhostCompletion();
      }
    } else if (e.key === "Tab" && !e.shiftKey && getIsDropdownOpen()) {
      if (hasEditedInput || hasUserNavigated) {
        if (suggestions.length > 0) {
          optionsListboxRef.current?.selectActive();
        } else if (ghostTail) {
          e.preventDefault();
          acceptGhostCompletion();
        }
      }
    } else if (e.key === "Enter" && getIsDropdownOpen()) {
      e.preventDefault();
      optionsListboxRef.current?.selectActive();
    } else if (e.key === "Escape") {
      setInputValue(displayLabel);
      closeDropdown();
    }
  };
  const closeCalendar = (restoreFocus = true) => {
    setIsCalendarOpen(false);
    if (restoreFocus && !shouldUseTray && inputRef.current) {
      suppressFocusOpenRef.current = true;
      inputRef.current.focus();
    }
  };
  const handleCalendarToggle = (e) => {
    e.stopPropagation();
    if (disabled || !CalendarComponent) return;
    if (getIsCalendarOpen()) {
      closeCalendar(true);
    } else {
      closeDropdown();
      if (getIsTrayOpen()) setIsTrayOpen(false);
      setIsCalendarOpen(true);
    }
  };
  const openOrToggleList = (toggle) => {
    if (disabled) return;
    if (getIsCalendarOpen()) setIsCalendarOpen(false);
    if (shouldUseTray) {
      if (toggle && getIsTrayOpen()) closeTray();
      else openTray();
    } else if (toggle && getIsDropdownOpen()) {
      closeDropdown();
    } else {
      if (document.activeElement !== inputRef.current) inputRef.current?.focus();
      setIsDropdownOpen(true);
    }
  };
  const handleClearValue = (e) => {
    e.stopPropagation();
    clearCommitted();
    onChange("");
    setAnnouncement("Date cleared");
    inputRef.current?.setCustomValidity(required ? "Please select a date" : "");
  };
  useEffect4(() => {
    if (!getIsFocused()) setInputValue(displayLabel);
  }, [displayLabel, getIsFocused]);
  const activeDescendantId = activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : void 0;
  const optionsListbox = /* @__PURE__ */ jsx4(
    OptionsListbox_default,
    {
      ref: optionsListboxRef,
      id,
      filteredOptions,
      selectedValue: value || "",
      onOptionSelect: handleOptionSelect,
      onActiveDescendantChange: setActiveDescendantValue,
      onClose: shouldUseTray ? closeTray : closeDropdown,
      noOptionsFound,
      theme,
      isOpen: isListOpen,
      shouldUseTray,
      showTabHint: hasEditedInput || hasUserNavigated,
      setDropdownRef: (el) => {
        dropdownPopperRef.current = el;
      }
    }
  );
  const calendarElement = CalendarComponent && getIsCalendarOpen() ? /* @__PURE__ */ jsx4(
    CalendarComponent,
    {
      id,
      mode,
      value: value || "",
      onChange: (next) => commitValue(next, next, true),
      onClose: () => closeCalendar(true),
      timeFavor: resolvedTimeFavor,
      timezone,
      locale,
      firstDayOfWeek,
      allowSeconds,
      minValue,
      maxValue,
      theme,
      autoFocus: true
    }
  ) : null;
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      className: cx(
        className,
        "PreactDatefield",
        disabled && "PreactDatefield--disabled",
        `PreactDatefield--${theme}`
      ),
      "aria-disabled": disabled,
      onClick: () => openOrToggleList(false),
      id: `${id}-root`,
      ref: rootElementRef,
      ...rootElementProps,
      children: [
        /* @__PURE__ */ jsx4("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: getIsFocused() ? announcement : "" }),
        /* @__PURE__ */ jsxs4(
          "div",
          {
            className: cx("PreactDatefield-field", disabled && "PreactDatefield-field--disabled"),
            onMouseDown: (e) => {
              if (!disabled && e.target !== inputRef.current) e.preventDefault();
            },
            children: [
              /* @__PURE__ */ jsxs4("div", { className: "PreactDatefield-inputWrap", children: [
                /* @__PURE__ */ jsx4(
                  "input",
                  {
                    id,
                    ref: inputRef,
                    type: "text",
                    value: inputValue,
                    placeholder: !shouldUseTray && getIsDropdownOpen() ? effectivePlaceholder : displayLabel || effectivePlaceholder,
                    onChange: handleInputChange,
                    onKeyDown: handleKeyDown,
                    onFocus: handleInputFocus,
                    onBlur: handleInputBlur,
                    className: cx("PreactDatefield-input", disabled && "PreactDatefield-input--disabled"),
                    role: "combobox",
                    "aria-expanded": getIsDropdownOpen(),
                    "aria-haspopup": "listbox",
                    "aria-controls": `${id}-options-listbox`,
                    "aria-activedescendant": activeDescendantId,
                    autocomplete: "off",
                    disabled,
                    required: required && !value,
                    ...inputProps
                  }
                ),
                ghostTail ? /* @__PURE__ */ jsxs4("span", { className: "PreactDatefield-ghost", "aria-hidden": "true", children: [
                  /* @__PURE__ */ jsx4("span", { className: "PreactDatefield-ghostTyped", children: inputValue }),
                  /* @__PURE__ */ jsx4("span", { className: "PreactDatefield-ghostTail", children: ghostTail })
                ] }) : null
              ] }),
              !disabled && showClearButton && value ? /* @__PURE__ */ jsx4(
                "button",
                {
                  type: "button",
                  className: "PreactDatefield-clearButton",
                  "aria-label": "Clear date",
                  onMouseDown: preventMouseDown,
                  onClick: handleClearValue,
                  children: /* @__PURE__ */ jsx4("span", { "aria-hidden": "true", children: "\u2715" })
                }
              ) : null,
              CalendarComponent ? /* @__PURE__ */ jsx4(
                "button",
                {
                  type: "button",
                  disabled,
                  className: cx(
                    "PreactDatefield-calendarButton",
                    getIsCalendarOpen() && "PreactDatefield-calendarButton--open"
                  ),
                  "aria-label": "Open calendar",
                  "aria-expanded": getIsCalendarOpen(),
                  "aria-haspopup": "dialog",
                  onMouseDown: preventMouseDown,
                  onClick: handleCalendarToggle,
                  children: /* @__PURE__ */ jsx4(
                    "svg",
                    {
                      className: "PreactDatefield-calendarIcon",
                      viewBox: "0 0 24 24",
                      width: "18",
                      height: "18",
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ jsx4("path", { d: CALENDAR_ICON_PATH })
                    }
                  )
                }
              ) : null,
              /* @__PURE__ */ jsx4(
                "button",
                {
                  type: "button",
                  tabIndex: -1,
                  "aria-hidden": "true",
                  disabled,
                  className: "PreactDatefield-chevronButton",
                  onMouseDown: preventMouseDown,
                  onClick: (e) => {
                    e.stopPropagation();
                    openOrToggleList(true);
                  },
                  children: /* @__PURE__ */ jsx4(
                    "svg",
                    {
                      className: cx("PreactDatefield-chevron", isListOpen && "PreactDatefield-chevron--open"),
                      viewBox: "0 0 24 24",
                      width: "24",
                      height: "24",
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ jsx4("path", { d: "M7 10l5 5 5-5z" })
                    }
                  )
                }
              ),
              formSubmitCompatible ? /* @__PURE__ */ jsx4("input", { type: "hidden", name, value: value || "" }) : null
            ]
          }
        ),
        /* @__PURE__ */ jsx4(Portal, { parent: portal, rootElementRef, children: /* @__PURE__ */ jsxs4(Fragment2, { children: [
          shouldUseTray ? /* @__PURE__ */ jsx4(
            TraySearchList_default,
            {
              id,
              isOpen: getIsTrayOpen(),
              onClose: closeTray,
              trayLabel,
              theme,
              placeholder: effectivePlaceholder,
              onInputChange: setTrayActiveInputValue,
              initialInputValue: displayLabel,
              onKeyDown: handleTrayKeyDown,
              onOpenCalendar: CalendarComponent ? () => {
                if (disabled) return;
                setIsTrayOpen(false);
                setTrayActiveInputValue("");
                setIsCalendarOpen(true);
              } : void 0,
              activeDescendantId,
              children: optionsListbox
            }
          ) : optionsListbox,
          calendarElement ? shouldUseTray ? (
            // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled by PreactCalendar dialog
            /* @__PURE__ */ jsx4(
              "div",
              {
                ref: calendarPopperRef,
                className: `PreactDatefield-modal PreactDatefield-calendarModal PreactDatefield--${theme}`,
                onClick: (e) => {
                  if (e.target === e.currentTarget) closeCalendar(true);
                },
                children: calendarElement
              }
            )
          ) : /* @__PURE__ */ jsx4("div", { ref: calendarPopperRef, className: "PreactDatefield-calendarPopper", children: calendarElement }) : null
        ] }) })
      ]
    }
  );
};
var PreactDatefield_default = PreactDatefield;
export {
  buildDateRangeSuggestions,
  buildDateSuggestions,
  PreactDatefield_default as default,
  getDateGhostCompletion,
  isoToDisplayLabel,
  validateDateInput
};
//# sourceMappingURL=PreactDatefield.js.map
