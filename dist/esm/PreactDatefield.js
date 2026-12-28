// lib/PreactDatefield.jsx
import { createPopper } from "@popperjs/core";
import { createPortal } from "preact/compat";
import {
  useCallback as useCallback5,
  useEffect as useEffect4,
  useId as useId2,
  useLayoutEffect,
  useMemo as useMemo4,
  useRef as useRef5,
  useState as useState5
} from "preact/hooks";

// lib/OptionsListbox.jsx
import { forwardRef } from "preact/compat";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from "preact/hooks";

// lib/utils.js
function toHTMLId(text) {
  return text.replace(/[^a-zA-Z0-9\-_:.]/g, "");
}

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
    translations,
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
      /** @param {string} optionValue */
      (optionValue) => {
        if (!listRef.current || !optionValue) return;
        const elementId = `${id}-option-${toHTMLId(optionValue)}`;
        const selector = typeof CSS !== "undefined" && typeof CSS.escape === "function" ? `#${CSS.escape(elementId)}` : `[id="${elementId.replace(/"/g, '\\"')}"]`;
        const element = listRef.current.querySelector(selector);
        if (element) {
          const listRect = listRef.current.getBoundingClientRect();
          const itemRect = element.getBoundingClientRect();
          if (itemRect.bottom > listRect.bottom) {
            listRef.current.scrollTop += itemRect.bottom - listRect.bottom;
          } else if (itemRect.top < listRect.top) {
            listRef.current.scrollTop += itemRect.top - listRect.top;
          }
        }
      },
      [id]
    );
    const navigableOptions = useMemo(
      () => filteredOptions.filter((o) => !o.disabled).map((o) => o.value),
      [filteredOptions]
    );
    useImperativeHandle(
      ref,
      () => ({
        navigateDown: () => {
          if (navigableOptions.length === 0) return;
          const currentIndex = activeDescendant ? navigableOptions.indexOf(activeDescendant) : -1;
          const nextIndex = currentIndex === navigableOptions.length - 1 ? 0 : currentIndex + 1;
          const nextValue = navigableOptions[nextIndex];
          if (nextValue !== void 0) {
            setActiveDescendant(nextValue);
            scrollOptionIntoView(nextValue);
          }
        },
        navigateUp: () => {
          if (navigableOptions.length === 0) return;
          const currentIndex = activeDescendant ? navigableOptions.indexOf(activeDescendant) : 0;
          const prevIndex = currentIndex <= 0 ? navigableOptions.length - 1 : currentIndex - 1;
          const prevValue = navigableOptions[prevIndex];
          if (prevValue !== void 0) {
            setActiveDescendant(prevValue);
            scrollOptionIntoView(prevValue);
          }
        },
        navigateToFirst: () => {
          const firstValue = navigableOptions[0];
          if (firstValue !== void 0) {
            setActiveDescendant(firstValue);
            scrollOptionIntoView(firstValue);
          }
        },
        navigateToLast: () => {
          const lastValue = navigableOptions[navigableOptions.length - 1];
          if (lastValue !== void 0) {
            setActiveDescendant(lastValue);
            scrollOptionIntoView(lastValue);
          }
        },
        navigatePageDown: () => {
          if (navigableOptions.length === 0) return;
          const firstOptionEl = listRef.current?.querySelector(".PreactDatefield-option");
          const itemHeight = firstOptionEl?.getBoundingClientRect().height || 0;
          const pageSize = listRef.current && itemHeight > 0 ? Math.max(1, Math.floor(listRef.current.clientHeight / itemHeight)) : 10;
          const currentIndex = activeDescendant ? navigableOptions.indexOf(activeDescendant) : -1;
          const targetIndex = Math.min(currentIndex + pageSize, navigableOptions.length - 1);
          const targetValue = navigableOptions[targetIndex];
          if (targetValue !== void 0) {
            setActiveDescendant(targetValue);
            scrollOptionIntoView(targetValue);
          }
        },
        navigatePageUp: () => {
          if (navigableOptions.length === 0) return;
          const firstOptionEl = listRef.current?.querySelector(".PreactDatefield-option");
          const itemHeight = firstOptionEl?.getBoundingClientRect().height || 0;
          const pageSize = listRef.current && itemHeight > 0 ? Math.max(1, Math.floor(listRef.current.clientHeight / itemHeight)) : 10;
          const currentIndex = activeDescendant ? navigableOptions.indexOf(activeDescendant) : navigableOptions.length;
          const targetIndex = Math.max(currentIndex - pageSize, 0);
          const targetValue = navigableOptions[targetIndex];
          if (targetValue !== void 0) {
            setActiveDescendant(targetValue);
            scrollOptionIntoView(targetValue);
          }
        },
        selectActive: () => {
          if (!activeDescendant) return false;
          const option = filteredOptions.find((o) => o.value === activeDescendant);
          if (option && !option.disabled) {
            onOptionSelect(option.value);
            onClose?.();
            return true;
          }
          return false;
        },
        getActiveDescendant: () => activeDescendant,
        setActiveDescendant: (value) => {
          setActiveDescendant(value);
          scrollOptionIntoView(value);
        },
        clearActiveDescendant: () => setActiveDescendant("")
      }),
      [
        activeDescendant,
        navigableOptions,
        scrollOptionIntoView,
        filteredOptions,
        onOptionSelect,
        onClose
      ]
    );
    useEffect(() => {
      if (!isOpen) {
        setActiveDescendant("");
      } else {
        setActiveDescendant(navigableOptions[0] || "");
      }
    }, [isOpen, navigableOptions]);
    useEffect(() => {
      onActiveDescendantChange?.(activeDescendant);
    }, [activeDescendant, onActiveDescendantChange]);
    const handleListRef = useCallback(
      /** @param {HTMLUListElement | null} el */
      (el) => {
        listRef.current = el;
        if (setDropdownRef && !shouldUseTray) {
          setDropdownRef(el);
        }
      },
      [setDropdownRef, shouldUseTray]
    );
    if (!isOpen) {
      return null;
    }
    return (
      // biome-ignore lint/a11y/useFocusableInteractive: listbox focus stays on the combobox input via aria-activedescendant
      /* @__PURE__ */ jsxs(
        "ul",
        {
          className: [
            "PreactDatefield-options",
            `PreactDatefield--${theme}`,
            shouldUseTray ? "PreactDatefield-options--tray" : ""
          ].filter(Boolean).join(" "),
          role: "listbox",
          id: `${id}-options-listbox`,
          ref: handleListRef,
          onMouseDown: shouldUseTray ? void 0 : (e) => e.preventDefault(),
          children: [
            filteredOptions.map((option) => {
              const isActive = activeDescendant === option.value;
              const isSelected = Boolean(selectedValue && selectedValue === option.value);
              const isDisabled = option.disabled;
              const optionClasses = [
                "PreactDatefield-option",
                isActive ? "PreactDatefield-option--active" : "",
                isSelected ? "PreactDatefield-option--selected" : "",
                isDisabled ? "PreactDatefield-option--disabled" : ""
              ].filter(Boolean).join(" ");
              return /* @__PURE__ */ jsxs(
                "li",
                {
                  id: `${id}-option-${toHTMLId(option.value)}`,
                  className: optionClasses,
                  role: "option",
                  tabIndex: -1,
                  "aria-selected": isSelected,
                  "aria-disabled": isDisabled,
                  onMouseEnter: () => !isDisabled && setActiveDescendant(option.value),
                  onMouseDown: (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (isDisabled) return;
                    onOptionSelect(option.value);
                    onClose?.();
                  },
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionLabel", children: option.label }),
                    option.hint ? /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionHint", children: option.hint }) : null,
                    !shouldUseTray && showTabHint && isActive ? /* @__PURE__ */ jsxs("kbd", { className: "PreactDatefield-optionTabHint", children: [
                      /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionTabIcon", children: "\u21E5" }),
                      translations.tabSelectHint || "Tab"
                    ] }) : null,
                    isSelected && translations.selectedOption ? /* @__PURE__ */ jsx(
                      "span",
                      {
                        className: "PreactDatefield-srOnly",
                        "aria-atomic": "true",
                        "data-reader": "selected",
                        "aria-hidden": !isActive,
                        children: translations.selectedOption
                      }
                    ) : null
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
                children: translations.noOptionsFound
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
import { useCallback as useCallback2, useEffect as useEffect2, useId, useMemo as useMemo2, useRef as useRef2, useState as useState2 } from "preact/hooks";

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
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "preact/jsx-runtime";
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
  const today = useMemo2(() => getTodayInTimezone(timezone, now), [timezone, now]);
  const parsedSingle = useMemo2(
    () => selectionMode === "single" ? isoToCalendarParts(value, mode, timezone) : null,
    [selectionMode, value, mode, timezone]
  );
  const parsedRange = useMemo2(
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
  const [pendingRangeStart, setPendingRangeStart] = useState2(
    /** @type {PlainDate | null} */
    null
  );
  const [hoveredDate, setHoveredDate] = useState2(
    /** @type {PlainDate | null} */
    null
  );
  const [announcement, setAnnouncement] = useState2("");
  const [timeError, setTimeError] = useState2("");
  const defaultHour = timeFavor === "end" ? 23 : 0;
  const defaultMinute = timeFavor === "end" ? 59 : 0;
  const defaultSecond = timeFavor === "end" ? 59 : 0;
  const [timeParts, setTimeParts] = useState2(() => ({
    hour: parsedSingle ? parsedSingle.hour : defaultHour,
    minute: parsedSingle ? parsedSingle.minute : defaultMinute,
    second: parsedSingle ? parsedSingle.second : defaultSecond
  }));
  useEffect2(() => {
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
  const dayButtonRefs = useRef2(
    /** @type {Map<string, HTMLButtonElement>} */
    /* @__PURE__ */ new Map()
  );
  const shouldFocusGridRef = useRef2(autoFocus);
  useEffect2(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    const btn = dayButtonRefs.current.get(formatISODate(focusedDate));
    btn?.focus({ preventScroll: true });
  }, [focusedDate]);
  const minDate = useMemo2(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = useMemo2(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const isDateDisabled = useCallback2(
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
  const weekdays = useMemo2(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
  );
  const monthNames = useMemo2(() => getLocalizedMonths(locale), [locale]);
  const yearOptions = useMemo2(() => {
    const minY = minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100;
    const maxY = maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20;
    const start = Math.min(minY, viewMonth.year);
    const end = Math.max(maxY, viewMonth.year);
    const list = [];
    for (let y = start; y <= end; y += 1) list.push(y);
    return list;
  }, [minDate, maxDate, today.year, viewMonth.year]);
  const displayedMonths = useMemo2(() => {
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
  const moveFocusTo = useCallback2(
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
  const shiftViewMonth = useCallback2(
    /** @param {number} deltaMonths */
    (deltaMonths) => {
      const next = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, deltaMonths);
      setViewMonth({ year: next.year, month: next.month });
      setFocusedDate((prev) => addMonths(prev, deltaMonths));
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    },
    [viewMonth, locale]
  );
  const commitDateTime = useCallback2(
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
  const handleSelectDay = useCallback2(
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
  const handleGridKeyDown = useCallback2(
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
  const updateTime = useCallback2(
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
  const activeRange = useMemo2(() => {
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
  return /* @__PURE__ */ jsxs2(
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
                onChange: (e) => {
                  const nextMonth = Number(e.currentTarget.value);
                  setViewMonth((v) => ({ ...v, month: nextMonth }));
                  setFocusedDate((d) => ({
                    year: viewMonth.year,
                    month: nextMonth,
                    day: Math.min(d.day, new Date(Date.UTC(viewMonth.year, nextMonth, 0)).getUTCDate())
                  }));
                },
                children: monthNames.map((name, idx) => /* @__PURE__ */ jsx2("option", { value: idx + 1, children: name }, name))
              }
            ),
            /* @__PURE__ */ jsx2(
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
            className: `PreactCalendar-months ${monthCount > 1 ? "PreactCalendar-months--multi" : ""}`,
            children: displayedMonths.map((monthObj) => {
              const headingId = `${id}-calendar-heading-${monthObj.offset}`;
              return /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-month", children: [
                monthCount > 1 ? /* @__PURE__ */ jsx2("div", { id: headingId, className: "PreactCalendar-monthHeading", children: monthObj.label }) : /* @__PURE__ */ jsx2("div", { id: headingId, className: "PreactDatefield-srOnly", children: monthObj.label }),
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
                        return /* @__PURE__ */ jsx2("td", { className: "PreactCalendar-cell", children: /* @__PURE__ */ jsx2(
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
        mode === "datetime" && selectionMode === "single" ? /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeSection", children: [
          /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeRow", children: [
            /* @__PURE__ */ jsx2("span", { className: "PreactCalendar-timeLabel", children: "Time" }),
            /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeControls", children: [
              /* @__PURE__ */ jsx2(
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
                  children: HOURS_12.map((h) => /* @__PURE__ */ jsx2("option", { value: h, children: String(h).padStart(2, "0") }, h))
                }
              ),
              /* @__PURE__ */ jsx2("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
              /* @__PURE__ */ jsx2(
                "select",
                {
                  className: "PreactCalendar-timeSelect",
                  "aria-label": "Minute",
                  value: timeParts.minute,
                  onChange: (e) => {
                    updateTime({ ...timeParts, minute: Number(e.currentTarget.value) });
                  },
                  children: SIXTY_UNITS.map((m) => /* @__PURE__ */ jsx2("option", { value: m, children: String(m).padStart(2, "0") }, m))
                }
              ),
              allowSeconds ? /* @__PURE__ */ jsxs2(Fragment, { children: [
                /* @__PURE__ */ jsx2("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                /* @__PURE__ */ jsx2(
                  "select",
                  {
                    className: "PreactCalendar-timeSelect",
                    "aria-label": "Second",
                    value: timeParts.second,
                    onChange: (e) => {
                      updateTime({ ...timeParts, second: Number(e.currentTarget.value) });
                    },
                    children: SIXTY_UNITS.map((s) => /* @__PURE__ */ jsx2("option", { value: s, children: String(s).padStart(2, "0") }, s))
                  }
                )
              ] }) : null,
              /* @__PURE__ */ jsx2(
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
          timeError ? /* @__PURE__ */ jsx2("div", { className: "PreactCalendar-timeError", role: "alert", children: timeError }) : null
        ] }) : null,
        /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-footer", children: [
          /* @__PURE__ */ jsx2(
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
          mode === "datetime" && onClose ? /* @__PURE__ */ jsx2(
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

// lib/TraySearchList.jsx
import { useCallback as useCallback4, useEffect as useEffect3, useRef as useRef4, useState as useState4 } from "preact/hooks";

// lib/hooks.js
import { useCallback as useCallback3, useMemo as useMemo3, useRef as useRef3, useState as useState3 } from "preact/hooks";
function useLive(initialValue) {
  const [refreshValue, forceRefresh] = useState3(0);
  const ref = useRef3(initialValue);
  let hasValueChanged = false;
  const getValue = useMemo3(() => {
    hasValueChanged = true;
    return () => ref.current;
  }, [refreshValue]);
  const setValue = useCallback3(
    /** @param {T} value */
    (value) => {
      if (value !== ref.current) {
        ref.current = value;
        forceRefresh((x) => x + 1);
      }
    },
    []
  );
  return [getValue, setValue, hasValueChanged];
}
var isTouchDevice = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;
var visualViewportInitialHeight = typeof window !== "undefined" ? window.visualViewport?.height ?? 0 : 0;
function subscribeToVirtualKeyboard({ visibleCallback, heightCallback }) {
  if (!isTouchDevice || typeof window === "undefined" || !window.visualViewport) return null;
  let isVisible = false;
  const handleViewportResize = () => {
    if (!window.visualViewport) return;
    const heightDiff = visualViewportInitialHeight - window.visualViewport.height;
    const isVisibleNow = heightDiff > 150;
    if (isVisible !== isVisibleNow) {
      isVisible = isVisibleNow;
      visibleCallback?.(isVisible);
    }
    heightCallback?.(heightDiff, isVisible);
  };
  window.visualViewport.addEventListener("resize", handleViewportResize, { passive: true });
  return () => {
    window.visualViewport?.removeEventListener("resize", handleViewportResize);
  };
}

// lib/TraySearchList.jsx
import { jsx as jsx3, jsxs as jsxs3 } from "preact/jsx-runtime";
var TraySearchList = ({
  id,
  isOpen,
  onClose,
  trayLabel,
  theme,
  translations,
  onInputChange,
  initialInputValue = "",
  onKeyDown,
  onOpenCalendar,
  activeDescendantId,
  children
}) => {
  const [trayInputValue, setTrayInputValue] = useState4("");
  const [virtualKeyboardHeight, setVirtualKeyboardHeight] = useState4(0);
  const trayInputRef = useRef4(
    /** @type {HTMLInputElement | null} */
    null
  );
  const trayModalRef = useRef4(
    /** @type {HTMLDivElement | null} */
    null
  );
  const initialInputValueRef = useRef4(initialInputValue);
  initialInputValueRef.current = initialInputValue;
  const originalOverflowRef = useRef4("");
  const virtualKeyboardHeightAdjustSubscription = useRef4(
    /** @type {function | null} */
    null
  );
  const virtualKeyboardExplicitlyClosedRef = useRef4(false);
  const isMountRef = useRef4(true);
  const readonlyResetTimeoutRef = useRef4(
    /** @type {ReturnType<typeof setTimeout> | null} */
    null
  );
  const handleTrayInputChange = useCallback4(
    /**
     * @param {import('preact/compat').ChangeEvent<HTMLInputElement>} e
     */
    (e) => {
      const value = e.currentTarget.value;
      setTrayInputValue(value);
      onInputChange(value);
    },
    [onInputChange]
  );
  const preventKeyboardReopenOnOptionTap = useCallback4(() => {
    const input = trayInputRef.current;
    if (!input) return;
    const shouldTemporarilyDisableInput = virtualKeyboardExplicitlyClosedRef.current === true && document.activeElement === input;
    if (!shouldTemporarilyDisableInput) return;
    input.setAttribute("readonly", "readonly");
    if (readonlyResetTimeoutRef.current) {
      clearTimeout(readonlyResetTimeoutRef.current);
    }
    readonlyResetTimeoutRef.current = setTimeout(() => {
      input.removeAttribute("readonly");
      readonlyResetTimeoutRef.current = null;
    }, 10);
  }, []);
  useEffect3(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      if (!isOpen) return;
    }
    if (isOpen) {
      const initial = initialInputValueRef.current || "";
      setTrayInputValue(initial);
      const scrollingElement = (
        /** @type {HTMLElement} */
        document.scrollingElement || document.documentElement
      );
      originalOverflowRef.current = scrollingElement.style.overflow;
      scrollingElement.style.overflow = "hidden";
      if (!virtualKeyboardHeightAdjustSubscription.current) {
        virtualKeyboardHeightAdjustSubscription.current = subscribeToVirtualKeyboard({
          heightCallback(keyboardHeight, isVisible) {
            setVirtualKeyboardHeight(isVisible ? keyboardHeight : 0);
            virtualKeyboardExplicitlyClosedRef.current = !isVisible;
          }
        });
      }
      if (trayInputRef.current) {
        trayInputRef.current.focus();
        if (initial) {
          trayInputRef.current.select();
        }
      }
      return () => {
        scrollingElement.style.overflow = originalOverflowRef.current;
        virtualKeyboardHeightAdjustSubscription.current?.();
        virtualKeyboardHeightAdjustSubscription.current = null;
        virtualKeyboardExplicitlyClosedRef.current = false;
        if (readonlyResetTimeoutRef.current) {
          clearTimeout(readonlyResetTimeoutRef.current);
          readonlyResetTimeoutRef.current = null;
        }
        trayInputRef.current?.removeAttribute("readonly");
      };
    }
    setTrayInputValue("");
    setVirtualKeyboardHeight(0);
  }, [isOpen]);
  if (!isOpen) {
    return null;
  }
  return (
    // I couldn't use native <dialog> element because trying to focus input right
    // after dialog.close() doesn't seem to work on Chrome (Android).
    /* @__PURE__ */ jsx3(
      "div",
      {
        ref: trayModalRef,
        className: `PreactDatefield-modal ${`PreactDatefield--${theme}`}`,
        style: { display: isOpen ? null : "none" },
        onClick: (e) => {
          if (e.target === trayModalRef.current) {
            onClose();
          }
        },
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            onClose();
          }
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": trayLabel ? `${id}-tray-label` : void 0,
        tabIndex: -1,
        children: /* @__PURE__ */ jsxs3("div", { className: `PreactDatefield-tray ${`PreactDatefield--${theme}`}`, children: [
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
                className: `PreactDatefield-trayInputWrap ${!trayLabel ? "PreactDatefield-trayInputWrap--noLabel" : ""}`,
                children: [
                  /* @__PURE__ */ jsx3(
                    "input",
                    {
                      id: `${id}-tray-input`,
                      ref: trayInputRef,
                      type: "text",
                      value: trayInputValue,
                      placeholder: translations.searchPlaceholder,
                      onChange: handleTrayInputChange,
                      onKeyDown: (e) => {
                        onKeyDown?.(e);
                        if (e.key === "Escape" && !e.defaultPrevented) {
                          onClose();
                        }
                      },
                      className: "PreactDatefield-trayInput",
                      role: "combobox",
                      "aria-expanded": "true",
                      "aria-haspopup": "listbox",
                      "aria-controls": `${id}-options-listbox`,
                      "aria-activedescendant": activeDescendantId || void 0,
                      "aria-label": trayLabel || translations.searchPlaceholder,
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
                          children: /* @__PURE__ */ jsx3("path", { d: "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z" })
                        }
                      )
                    }
                  ) : null
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx3(
            "div",
            {
              onMouseDownCapture: preventKeyboardReopenOnOptionTap,
              onTouchStartCapture: preventKeyboardReopenOnOptionTap,
              children
            }
          ),
          virtualKeyboardHeight > 0 && /* @__PURE__ */ jsx3(
            "div",
            {
              className: "PreactDatefield-virtualKeyboardSpacer",
              style: { height: `${virtualKeyboardHeight}px` },
              "aria-hidden": "true"
            }
          )
        ] })
      }
    )
  );
};
var TraySearchList_default = TraySearchList;

// lib/dateParser.js
var MONTH_KEYS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december"
];
var MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
var MONTH_SHORT_KEYS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec"
];
var WEEKDAY_KEYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
var WEEKDAY_LABELS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
var WEEKDAY_ALIASES = [
  ["sun"],
  ["mon"],
  ["tue", "tues"],
  ["wed", "weds"],
  ["thu", "thur", "thurs"],
  ["fri"],
  ["sat"]
];
var timeZoneFormatterCache = /* @__PURE__ */ new Map();
function normalizeInput(input) {
  return input.toLowerCase().replace(/[,]+/g, " ").replace(/\s+/g, " ").trim();
}
function normalizeToken(token) {
  return token.toLowerCase().replace(/,/g, "").replace(/^[.]+|[.]+$/g, "");
}
function toInt(token) {
  if (!/^\d+$/.test(token)) return null;
  const value = Number(token);
  return Number.isNaN(value) ? null : value;
}
function toDayNumber(token) {
  const asInt = toInt(token);
  if (asInt !== null) return asInt >= 1 && asInt <= 31 ? asInt : null;
  const ordinalMatch = token.toLowerCase().match(/^(\d{1,2})([a-z]{1,4})$/);
  if (!ordinalMatch) return null;
  const suffix = ordinalMatch[2] || "";
  if (suffix === "a" || suffix === "am" || suffix === "p" || suffix === "pm") return null;
  const day = Number(ordinalMatch[1]);
  if (Number.isNaN(day) || day < 1 || day > 31) return null;
  return day;
}
function pad2(value, size = 2) {
  return String(value).padStart(size, "0");
}
function isValidDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}
function daysInMonth2(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}
function monthMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < MONTH_KEYS.length; i += 1) {
    const full = MONTH_KEYS[i] || "";
    const short = MONTH_SHORT_KEYS[i] || "";
    if (full.startsWith(token) || short.startsWith(token)) {
      out.push({ month: i + 1, partial: token !== full && token !== short, matchPenalty: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  for (const match of fuzzyWordMatches(token, MONTH_KEYS)) {
    out.push({ month: match.index + 1, partial: true, matchPenalty: match.distance + 1 });
  }
  return out;
}
function weekdayMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < WEEKDAY_KEYS.length; i += 1) {
    const full = WEEKDAY_KEYS[i] || "";
    const aliases = WEEKDAY_ALIASES[i] || [];
    let matches = full.startsWith(token);
    for (const alias of aliases) {
      if (alias.startsWith(token)) {
        matches = true;
        break;
      }
    }
    if (!matches) continue;
    const isExact = full === token || aliases.includes(token);
    out.push({ weekday: i, partial: !isExact, matchPenalty: 0 });
  }
  if (out.length || token.length < 4) return out;
  for (const match of fuzzyWordMatches(token, WEEKDAY_KEYS)) {
    out.push({ weekday: match.index, partial: true, matchPenalty: match.distance + 1 });
  }
  return out;
}
var QWERTY_COORDS = (
  /** @type {Record<string, [number, number]>} */
  {}
);
["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((row, r) => {
  for (let c = 0; c < row.length; c += 1) {
    const ch = row[c];
    if (ch) QWERTY_COORDS[ch] = [r, c + r * 0.5];
  }
});
function qwertySubstitutionCost(a, b) {
  if (a === b) return 0;
  const posA = QWERTY_COORDS[a];
  const posB = QWERTY_COORDS[b];
  if (!posA || !posB) return 1;
  const dr = posA[0] - posB[0];
  const dc = posA[1] - posB[1];
  return dr * dr + dc * dc <= 1.5 ? 0.5 : 1;
}
function maxTypoDistance(keyLength) {
  return keyLength >= 8 ? 2 : 1;
}
function damerauLevenshtein(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const matrix = new Float32Array(rows * cols);
  for (let i = 0; i < rows; i += 1) matrix[i * cols] = i;
  for (let j = 0; j < cols; j += 1) matrix[j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cell = i * cols + j;
      const substitutionCost = qwertySubstitutionCost(a[i - 1] || "", b[j - 1] || "");
      let dist = Math.min(
        (matrix[cell - cols] ?? 0) + 1,
        (matrix[cell - 1] ?? 0) + 1,
        (matrix[cell - cols - 1] ?? 0) + substitutionCost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dist = Math.min(dist, (matrix[cell - cols * 2 - 2] ?? 0) + 1);
      }
      matrix[cell] = dist;
    }
  }
  return matrix[rows * cols - 1] ?? 0;
}
function fuzzyWordMatches(token, keys) {
  const out = [];
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (!key) continue;
    const distance = damerauLevenshtein(token, key);
    if (distance > maxTypoDistance(key.length)) continue;
    out.push({ index: i, distance });
  }
  out.sort((a, b) => a.distance - b.distance || a.index - b.index);
  return out;
}
function parseMeridiem(token) {
  const normalized = normalizeToken(token).replace(/\./g, "");
  if (normalized === "a" || normalized === "am") return "am";
  if (normalized === "p" || normalized === "pm") return "pm";
  return null;
}
function resolveDateOrder(dateOrder, locale) {
  if (dateOrder && dateOrder !== "auto") return dateOrder;
  if (!locale) return "DMY";
  const parts = new Intl.DateTimeFormat(locale).formatToParts(new Date(Date.UTC(2006, 0, 2))).filter((part) => part.type === "year" || part.type === "month" || part.type === "day").map((part) => part.type);
  const joined = parts.join("-");
  if (joined === "month-day-year") return "MDY";
  if (joined === "day-month-year") return "DMY";
  if (joined === "year-month-day") return "YMD";
  return "DMY";
}
function normalizeYear(year, referenceYear) {
  if (year >= 1e3 && year <= 9999) return year;
  if (year >= 0 && year <= 99) {
    const baseCentury = Math.floor(referenceYear / 100) * 100;
    const candidate = baseCentury + year;
    return candidate > referenceYear + 20 ? candidate - 100 : candidate;
  }
  return null;
}
function getPairMonthDay(first, second, resolvedOrder) {
  if (first < 1 || second < 1 || first > 31 || second > 31) return [];
  if (first > 12 && second > 12) return [];
  if (first > 12) return [{ month: second, day: first, ambiguousOrder: false, orderPenalty: 0 }];
  if (second > 12) return [{ month: first, day: second, ambiguousOrder: false, orderPenalty: 0 }];
  const order = resolvedOrder === "DMY" ? "DMY" : "MDY";
  if (order === "DMY") {
    return [
      { month: second, day: first, ambiguousOrder: true, orderPenalty: 0 },
      { month: first, day: second, ambiguousOrder: true, orderPenalty: 1 }
    ];
  }
  return [
    { month: first, day: second, ambiguousOrder: true, orderPenalty: 0 },
    { month: second, day: first, ambiguousOrder: true, orderPenalty: 1 }
  ];
}
function parseTimeFields(hourRaw, minuteRaw, secondRaw, millisecondRaw, meridiem, allowSeconds, allowMilliseconds) {
  const hourBase = Number(hourRaw);
  const minute = minuteRaw ? Number(minuteRaw) : 0;
  const second = secondRaw ? Number(secondRaw) : 0;
  const millisecond = millisecondRaw ? Number(millisecondRaw.padEnd(3, "0").slice(0, 3)) : 0;
  if ([hourBase, minute, second, millisecond].some((value) => Number.isNaN(value))) return [];
  if (minute < 0 || minute > 59) return [];
  if (second < 0 || second > 59) return [];
  if (millisecond < 0 || millisecond > 999) return [];
  if (!allowSeconds && !allowMilliseconds && secondRaw) return [];
  if (!allowMilliseconds && millisecondRaw) return [];
  const hadSeconds = Boolean(secondRaw);
  const hadMilliseconds = Boolean(millisecondRaw);
  if (meridiem) {
    if (hourBase < 1 || hourBase > 12) return [];
    const hour = meridiem === "pm" ? hourBase % 12 + 12 : hourBase % 12;
    return [
      { hour, minute, second, millisecond, assumedMeridiem: false, hadSeconds, hadMilliseconds }
    ];
  }
  if (hourBase < 0 || hourBase > 23) return [];
  if (hourBase >= 13 || hourBase === 0) {
    return [
      {
        hour: hourBase,
        minute,
        second,
        millisecond,
        assumedMeridiem: false,
        hadSeconds,
        hadMilliseconds
      }
    ];
  }
  return [
    {
      hour: hourBase % 12,
      minute,
      second,
      millisecond,
      assumedMeridiem: true,
      hadSeconds,
      hadMilliseconds
    },
    {
      hour: hourBase % 12 + 12,
      minute,
      second,
      millisecond,
      assumedMeridiem: true,
      hadSeconds,
      hadMilliseconds
    }
  ];
}
function parseTimeCandidates(tokens, allowSeconds, allowMilliseconds) {
  const out = [];
  const consumed = /* @__PURE__ */ new Set();
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    let match = token.match(
      /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?(a(?:\.?m)?|p(?:\.?m)?)$/
    );
    if (match) {
      const meridiem = match[5]?.startsWith("a") ? "am" : "pm";
      const parsed2 = parseTimeFields(
        match[1] || "",
        match[2],
        match[3],
        match[4],
        meridiem,
        allowSeconds,
        allowMilliseconds
      );
      if (parsed2.length) {
        consumed.add(i);
        for (const item of parsed2) out.push({ ...item, usedIndices: /* @__PURE__ */ new Set([i]) });
      }
      continue;
    }
    const nextMeridiem = i + 1 < tokens.length ? parseMeridiem(tokens[i + 1] || "") : null;
    match = token.match(/^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?$/);
    if (match && nextMeridiem) {
      const parsed2 = parseTimeFields(
        match[1] || "",
        match[2],
        match[3],
        match[4],
        nextMeridiem,
        allowSeconds,
        allowMilliseconds
      );
      if (parsed2.length) {
        consumed.add(i);
        consumed.add(i + 1);
        for (const item of parsed2) out.push({ ...item, usedIndices: /* @__PURE__ */ new Set([i, i + 1]) });
      }
      continue;
    }
    match = token.match(/^(\d{1,2}):(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?$/);
    if (!match) continue;
    const parsed = parseTimeFields(
      match[1] || "",
      match[2],
      match[3],
      match[4],
      null,
      allowSeconds,
      allowMilliseconds
    );
    if (!parsed.length) continue;
    consumed.add(i);
    for (const item of parsed) out.push({ ...item, usedIndices: /* @__PURE__ */ new Set([i]) });
  }
  return out;
}
function buildYearOnlyDate(timeFavor) {
  if (timeFavor === "end") return { month: 12, day: 31, boundary: "endOfYear" };
  return { month: 1, day: 1, boundary: "startOfYear" };
}
function getCalendarDateInTimeZone(date, timezone) {
  try {
    const parts = getZonedParts2(date.getTime(), timezone);
    if (parts.year && parts.month && parts.day) {
      const weekday = new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).getUTCDay();
      return { year: parts.year, month: parts.month, day: parts.day, weekday };
    }
  } catch (_error) {
  }
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay()
  };
}
function getWeekdayDate(today, targetWeekday, dayFavor) {
  const currentWeekday = today.weekday;
  if (dayFavor === "past") {
    const delta2 = (currentWeekday - targetWeekday + 7) % 7;
    return shiftDate(today, { days: -delta2 });
  }
  let delta = (targetWeekday - currentWeekday + 7) % 7;
  if (delta === 0) delta = 7;
  return shiftDate(today, { days: delta });
}
function shiftDate(date, delta) {
  const years = delta.years || 0;
  const months = delta.months || 0;
  const days = delta.days || 0;
  const shifted = new Date(Date.UTC(date.year, date.month - 1, 1));
  shifted.setUTCFullYear(shifted.getUTCFullYear() + years);
  shifted.setUTCMonth(shifted.getUTCMonth() + months);
  shifted.setUTCDate(
    Math.min(date.day, daysInMonth2(shifted.getUTCFullYear(), shifted.getUTCMonth() + 1))
  );
  if (days) {
    shifted.setUTCDate(shifted.getUTCDate() + days);
  }
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate()
  };
}
var RELATIVE_DAY_KEYS = ["today", "tomorrow", "yesterday"];
var RELATIVE_DAY_SHORTHANDS = (
  /** @type {Record<string, number>} */
  {
    today: 0,
    tdy: 0,
    "2day": 0,
    tomorrow: 1,
    tmr: 1,
    tmrw: 1,
    tmrrw: 1,
    "2mrw": 1,
    tomrrow: 1,
    tomorow: 1,
    yesterday: -1,
    yest: -1,
    ydy: -1,
    ystrdy: -1,
    yestrday: -1,
    yesturday: -1
  }
);
var WEEKDAY_DIRECTION_KEYS = [
  "last",
  "past",
  "previous",
  "next",
  "coming",
  "upcoming",
  "following"
];
function matchRelativeDayKeyword(token) {
  if (!token) return null;
  if (Object.hasOwn(RELATIVE_DAY_SHORTHANDS, token)) {
    return { days: RELATIVE_DAY_SHORTHANDS[token] ?? 0, partial: false };
  }
  if (!/^[a-z]+$/.test(token)) return null;
  if (token.length >= 3) {
    if ("today".startsWith(token)) return { days: 0, partial: true };
    if ("tomorrow".startsWith(token)) return { days: 1, partial: true };
    if ("yesterday".startsWith(token)) return { days: -1, partial: true };
  }
  if (token.length >= 4) {
    const fuzzy = fuzzyWordMatches(token, RELATIVE_DAY_KEYS)[0];
    if (fuzzy) {
      const days = fuzzy.index === 0 ? 0 : fuzzy.index === 1 ? 1 : -1;
      return { days, partial: true };
    }
  }
  return null;
}
function matchWeekdayDirection(token) {
  if (token === "this") return "this";
  if (token === "last" || token === "past" || token === "previous" || token === "prev") {
    return "past";
  }
  if (token === "next" || token === "coming" || token === "upcoming" || token === "following") {
    return "future";
  }
  if (token.length >= 4 && /^[a-z]+$/.test(token)) {
    const fuzzy = fuzzyWordMatches(token, WEEKDAY_DIRECTION_KEYS)[0];
    if (fuzzy) {
      const matched = WEEKDAY_DIRECTION_KEYS[fuzzy.index];
      if (matched === "last" || matched === "past" || matched === "previous") return "past";
      if (matched === "next" || matched === "coming" || matched === "upcoming" || matched === "following") {
        return "future";
      }
    }
  }
  return null;
}
function parseDurationDelta(amount, unit, sign) {
  if (Number.isNaN(amount) || amount < 0) return null;
  if (unit === "d" || unit === "day" || unit === "days") return { days: sign * amount };
  if (unit === "w" || unit === "wk" || unit === "wks" || unit === "week" || unit === "weeks") {
    return { days: sign * amount * 7 };
  }
  if (unit === "mo" || unit === "mos" || unit === "month" || unit === "months") {
    return { months: sign * amount };
  }
  if (unit === "y" || unit === "yr" || unit === "yrs" || unit === "year" || unit === "years") {
    return { years: sign * amount };
  }
  return null;
}
function startOfIsoWeek(date) {
  const mondayOffset = (date.weekday + 6) % 7;
  return shiftDate(date, { days: -mondayOffset });
}
function parseRelativeDateCandidates(tokens, consumedTimeIndices, today, dayFavor) {
  const remainingTokens = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumedTimeIndices.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (token) remainingTokens.push({ index: i, token });
  }
  if (!remainingTokens.length) return [];
  const allIndices = new Set(remainingTokens.map((item) => item.index));
  if (remainingTokens.length === 1 && remainingTokens[0]) {
    const keyword = matchRelativeDayKeyword(remainingTokens[0].token);
    if (keyword) {
      return [
        {
          ...shiftDate(today, { days: keyword.days }),
          usedIndices: /* @__PURE__ */ new Set([remainingTokens[0].index]),
          explicitYear: true,
          explicitMonth: true,
          explicitDay: true,
          ambiguousOrder: false,
          orderPenalty: 0,
          partialMonth: keyword.partial,
          boundary: "none",
          weekday: null
        }
      ];
    }
  }
  const joinedPhrase = remainingTokens.map((item) => item.token).join(" ");
  if (joinedPhrase === "day after tomorrow" || joinedPhrase === "the day after tomorrow" || joinedPhrase === "day before yesterday" || joinedPhrase === "the day before yesterday") {
    const days = joinedPhrase.includes("after") ? 2 : -2;
    return [
      {
        ...shiftDate(today, { days }),
        usedIndices: allIndices,
        explicitYear: true,
        explicitMonth: true,
        explicitDay: true,
        ambiguousOrder: false,
        orderPenalty: 0,
        partialMonth: false,
        boundary: "none",
        weekday: null
      }
    ];
  }
  if (remainingTokens.length === 2) {
    const [modifier, targetToken] = remainingTokens;
    const direction = modifier ? matchWeekdayDirection(modifier.token) : null;
    if (direction && modifier && targetToken) {
      const unitToken = targetToken.token;
      if (unitToken === "week" || unitToken === "wk" || unitToken === "month" || unitToken === "mo" || unitToken === "year" || unitToken === "yr") {
        const dates = [];
        const weekStart = startOfIsoWeek(today);
        if (unitToken === "week" || unitToken === "wk") {
          if (direction === "this") {
            dates.push(weekStart);
          } else if (direction === "future") {
            dates.push(shiftDate(today, { days: 7 }), shiftDate(weekStart, { days: 7 }));
          } else {
            dates.push(shiftDate(today, { days: -7 }), shiftDate(weekStart, { days: -7 }));
          }
        } else if (unitToken === "month" || unitToken === "mo") {
          if (direction === "this") {
            dates.push({ year: today.year, month: today.month, day: 1 });
          } else if (direction === "future") {
            const plusOne = shiftDate(today, { months: 1 });
            dates.push(plusOne, { year: plusOne.year, month: plusOne.month, day: 1 });
          } else {
            const minusOne = shiftDate(today, { months: -1 });
            dates.push(minusOne, { year: minusOne.year, month: minusOne.month, day: 1 });
          }
        } else if (unitToken === "year" || unitToken === "yr") {
          if (direction === "this") {
            dates.push({ year: today.year, month: 1, day: 1 });
          } else if (direction === "future") {
            dates.push(shiftDate(today, { years: 1 }), { year: today.year + 1, month: 1, day: 1 });
          } else {
            dates.push(shiftDate(today, { years: -1 }), { year: today.year - 1, month: 1, day: 1 });
          }
        }
        const deduped = [];
        const seenDate = /* @__PURE__ */ new Set();
        for (const d of dates) {
          const key = toDateValue(d.year, d.month, d.day);
          if (seenDate.has(key)) continue;
          seenDate.add(key);
          deduped.push(d);
        }
        return deduped.map((d, idx) => ({
          ...d,
          usedIndices: allIndices,
          explicitYear: true,
          explicitMonth: true,
          explicitDay: true,
          ambiguousOrder: false,
          orderPenalty: idx,
          partialMonth: false,
          boundary: "none",
          weekday: null
        }));
      }
      const matches = weekdayMatches(targetToken.token);
      if (matches.length) {
        const out = [];
        const todayIsoOffset = (today.weekday + 6) % 7;
        for (const weekdayItem of matches) {
          let candidates = [];
          if (direction === "this") {
            const targetIsoOffset = (weekdayItem.weekday + 6) % 7;
            const sameWeek = shiftDate(today, { days: targetIsoOffset - todayIsoOffset });
            if (weekdayItem.weekday === today.weekday) {
              candidates = [today];
            } else if (targetIsoOffset > todayIsoOffset) {
              candidates = [sameWeek];
            } else {
              const upcoming = getWeekdayDate(today, weekdayItem.weekday, "future");
              candidates = dayFavor === "future" ? [upcoming, sameWeek] : [sameWeek, upcoming];
            }
          } else if (direction === "future") {
            if (weekdayItem.weekday === today.weekday) {
              candidates = [shiftDate(today, { days: 7 })];
            } else {
              const nearest = getWeekdayDate(today, weekdayItem.weekday, "future");
              candidates = [nearest, shiftDate(nearest, { days: 7 })];
            }
          } else if (weekdayItem.weekday === today.weekday) {
            candidates = [shiftDate(today, { days: -7 })];
          } else {
            const nearest = getWeekdayDate(today, weekdayItem.weekday, "past");
            candidates = [nearest, shiftDate(nearest, { days: -7 })];
          }
          for (let idx = 0; idx < candidates.length; idx += 1) {
            const candidate = candidates[idx];
            if (!candidate) continue;
            out.push({
              ...candidate,
              usedIndices: /* @__PURE__ */ new Set([modifier.index, targetToken.index]),
              explicitYear: false,
              explicitMonth: false,
              explicitDay: false,
              ambiguousOrder: false,
              orderPenalty: weekdayItem.matchPenalty + idx,
              partialMonth: weekdayItem.partial,
              boundary: "none",
              weekday: weekdayItem.weekday
            });
          }
        }
        return out;
      }
    }
  }
  let amount = null;
  let unit = "";
  let sign = -1;
  if (remainingTokens.length === 2 && remainingTokens[1]?.token === "ago") {
    const match = remainingTokens[0]?.token.match(/^(\d+)([a-z]+)$/);
    if (match) {
      amount = Number(match[1]);
      unit = match[2] || "";
      sign = -1;
    }
  } else if (remainingTokens.length === 3 && remainingTokens[2]?.token === "ago") {
    amount = toInt(remainingTokens[0]?.token || "");
    unit = remainingTokens[1]?.token || "";
    sign = -1;
  } else if (remainingTokens.length === 2 && remainingTokens[0]?.token === "in") {
    const match = remainingTokens[1]?.token.match(/^(\d+)([a-z]+)$/);
    if (match) {
      amount = Number(match[1]);
      unit = match[2] || "";
      sign = 1;
    }
  } else if (remainingTokens.length === 3 && remainingTokens[0]?.token === "in") {
    amount = toInt(remainingTokens[1]?.token || "");
    unit = remainingTokens[2]?.token || "";
    sign = 1;
  } else if (remainingTokens.length === 3 && remainingTokens[1]?.token === "from" && (remainingTokens[2]?.token === "now" || remainingTokens[2]?.token === "today")) {
    const match = remainingTokens[0]?.token.match(/^(\d+)([a-z]+)$/);
    if (match) {
      amount = Number(match[1]);
      unit = match[2] || "";
      sign = 1;
    }
  } else if (remainingTokens.length === 4 && remainingTokens[2]?.token === "from" && (remainingTokens[3]?.token === "now" || remainingTokens[3]?.token === "today")) {
    amount = toInt(remainingTokens[0]?.token || "");
    unit = remainingTokens[1]?.token || "";
    sign = 1;
  } else if (remainingTokens.length === 2 && (remainingTokens[1]?.token === "later" || remainingTokens[1]?.token === "ahead")) {
    const match = remainingTokens[0]?.token.match(/^(\d+)([a-z]+)$/);
    if (match) {
      amount = Number(match[1]);
      unit = match[2] || "";
      sign = 1;
    }
  } else if (remainingTokens.length === 3 && (remainingTokens[2]?.token === "later" || remainingTokens[2]?.token === "ahead")) {
    amount = toInt(remainingTokens[0]?.token || "");
    unit = remainingTokens[1]?.token || "";
    sign = 1;
  }
  if (amount === null) return [];
  const delta = parseDurationDelta(amount, unit, sign);
  if (!delta) return [];
  return [
    {
      ...shiftDate(today, delta),
      usedIndices: allIndices,
      explicitYear: true,
      explicitMonth: true,
      explicitDay: true,
      ambiguousOrder: false,
      orderPenalty: 0,
      partialMonth: false,
      boundary: "none",
      weekday: null
    }
  ];
}
function addDateCandidate(list, year, month, day, usedIndices, explicitYear, explicitMonth, explicitDay, ambiguousOrder, orderPenalty, partialMonth, boundary, weekday = null, diagnostics = void 0) {
  if (!isValidDate(year, month, day)) {
    if (diagnostics) diagnostics.sawInvalidCalendarDate = true;
    return;
  }
  list.push({
    year,
    month,
    day,
    usedIndices,
    explicitYear,
    explicitMonth,
    explicitDay,
    ambiguousOrder,
    orderPenalty,
    partialMonth,
    boundary,
    weekday
  });
}
function parseDateCandidates(tokens, consumedTimeIndices, today, resolvedOrder, timeFavor, dayFavor, diagnostics = void 0) {
  const relativeCandidates = parseRelativeDateCandidates(
    tokens,
    consumedTimeIndices,
    today,
    dayFavor
  );
  if (relativeCandidates.length) return relativeCandidates;
  const out = [];
  const todayUTC = Date.UTC(today.year, today.month - 1, today.day);
  const pushCandidate = (year, month, day, usedIndices, explicitYear, explicitMonth, explicitDay, ambiguousOrder, orderPenalty, partialMonth, boundary, weekday = null) => {
    addDateCandidate(
      out,
      year,
      month,
      day,
      usedIndices,
      explicitYear,
      explicitMonth,
      explicitDay,
      ambiguousOrder,
      orderPenalty,
      partialMonth,
      boundary,
      weekday,
      diagnostics
    );
  };
  const pushYearlessMonthDay = (month, day, usedIndices, ambiguousOrder, basePenalty, partialMonth) => {
    const validThisYear = isValidDate(today.year, month, day);
    const hasPassed = validThisYear && Date.UTC(today.year, month - 1, day) < todayUTC;
    if (!hasPassed) {
      pushCandidate(
        today.year,
        month,
        day,
        usedIndices,
        false,
        true,
        true,
        ambiguousOrder,
        basePenalty,
        partialMonth,
        "none"
      );
      return;
    }
    if (dayFavor === "future") {
      pushCandidate(
        today.year + 1,
        month,
        day,
        usedIndices,
        false,
        true,
        true,
        ambiguousOrder,
        basePenalty,
        partialMonth,
        "none"
      );
      pushCandidate(
        today.year,
        month,
        day,
        usedIndices,
        false,
        true,
        true,
        ambiguousOrder,
        basePenalty + 1.5,
        partialMonth,
        "none"
      );
    } else {
      pushCandidate(
        today.year,
        month,
        day,
        usedIndices,
        false,
        true,
        true,
        ambiguousOrder,
        basePenalty,
        partialMonth,
        "none"
      );
      pushCandidate(
        today.year + 1,
        month,
        day,
        usedIndices,
        false,
        true,
        true,
        ambiguousOrder,
        basePenalty + 1.5,
        partialMonth,
        "none"
      );
    }
  };
  const separated = [];
  const namedSeparated = [];
  const monthWordTokens = [];
  const numericTokens = [];
  const dayTokens = [];
  const weekdayTokens = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumedTimeIndices.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    const separatedMatch = token.match(/^(\d{1,4})[\/.-](\d{1,2})(?:[\/.-](\d{1,4}))?$/);
    if (separatedMatch) {
      separated.push({
        index: i,
        a: Number(separatedMatch[1]),
        b: Number(separatedMatch[2]),
        c: separatedMatch[3] ? Number(separatedMatch[3]) : null
      });
      continue;
    }
    const namedSepMatch = token.match(/^([a-z0-9]+)[\/.-]([a-z0-9]+)(?:[\/.-]([a-z0-9]+))?$/);
    if (namedSepMatch) {
      const parts = [namedSepMatch[1] || "", namedSepMatch[2] || ""];
      if (namedSepMatch[3]) parts.push(namedSepMatch[3]);
      if (parts.some((p) => /^[a-z]+$/.test(p) && monthMatches(p).length > 0)) {
        namedSeparated.push({ index: i, parts });
        continue;
      }
    }
    const months = monthMatches(token);
    if (months.length) {
      monthWordTokens.push({ index: i, tokenLength: token.length, months });
    }
    const weekdays = weekdayMatches(token);
    if (weekdays.length) {
      weekdayTokens.push({ index: i, weekdays });
    }
    if (months.length || weekdays.length) {
      continue;
    }
    const day = toDayNumber(token);
    if (day !== null) dayTokens.push({ index: i, value: day });
    const numeric = toInt(token);
    if (numeric !== null) numericTokens.push({ index: i, value: numeric, length: token.length });
  }
  for (const item of separated) {
    const { a, b, c, index } = item;
    if (c !== null) {
      if (a >= 1e3 && a <= 9999) {
        pushCandidate(a, b, c, /* @__PURE__ */ new Set([index]), true, true, true, false, 0, false, "none");
        continue;
      }
      const normalizedYear = normalizeYear(c, today.year);
      if (normalizedYear !== null) {
        const pairs2 = getPairMonthDay(a, b, resolvedOrder);
        for (const pair of pairs2) {
          pushCandidate(
            normalizedYear,
            pair.month,
            pair.day,
            /* @__PURE__ */ new Set([index]),
            true,
            true,
            true,
            pair.ambiguousOrder,
            pair.orderPenalty,
            false,
            "none"
          );
        }
      }
      continue;
    }
    if (a >= 1e3 && a <= 9999 && b >= 1 && b <= 12) {
      const day = timeFavor === "end" ? daysInMonth2(a, b) : 1;
      pushCandidate(
        a,
        b,
        day,
        /* @__PURE__ */ new Set([index]),
        true,
        true,
        false,
        false,
        0,
        false,
        timeFavor === "end" ? "endOfMonth" : "startOfMonth"
      );
      continue;
    }
    const pairs = getPairMonthDay(a, b, resolvedOrder);
    for (const pair of pairs) {
      pushYearlessMonthDay(
        pair.month,
        pair.day,
        /* @__PURE__ */ new Set([index]),
        pair.ambiguousOrder,
        pair.orderPenalty,
        false
      );
    }
  }
  for (const item of namedSeparated) {
    const { parts, index } = item;
    const monthPartIdx = parts.findIndex((p) => /^[a-z]+$/.test(p) && monthMatches(p).length > 0);
    if (monthPartIdx === -1) continue;
    const months = monthMatches(parts[monthPartIdx] || "");
    const otherParts = parts.map((p, idx) => ({ raw: p, idx })).filter((entry) => entry.idx !== monthPartIdx);
    const numEntries = otherParts.map((entry) => ({
      idx: entry.idx,
      raw: entry.raw,
      num: toInt(entry.raw),
      day: toDayNumber(entry.raw)
    }));
    if (numEntries.some((e) => e.num === null && e.day === null)) continue;
    if (numEntries.length === 1 && numEntries[0]) {
      const entry = numEntries[0];
      if (entry.day !== null && entry.raw.length <= 4 && (entry.num === null || entry.num <= 31)) {
        for (const m of months) {
          pushYearlessMonthDay(
            m.month,
            entry.day,
            /* @__PURE__ */ new Set([index]),
            false,
            m.matchPenalty,
            m.partial
          );
        }
      } else if (diagnostics && entry.num !== null && (entry.num === 0 || entry.num >= 32 && entry.num < 1e3)) {
        diagnostics.sawInvalidCalendarDate = true;
      }
      continue;
    }
    if (numEntries.length === 2 && numEntries[0] && numEntries[1]) {
      const [e1, e2] = numEntries;
      const interpretations = [];
      const addInterp = (dayEntry, yearEntry, penalty) => {
        if (dayEntry.day === null || yearEntry.num === null) return;
        const normalizedYear = yearEntry.raw.length === 4 || yearEntry.raw.length === 2 ? normalizeYear(yearEntry.num, today.year) : null;
        if (normalizedYear === null) return;
        interpretations.push({ day: dayEntry.day, year: normalizedYear, penalty });
      };
      if (e1.raw.length === 4 && e1.num !== null && e1.num >= 1e3) {
        addInterp(e2, e1, 0);
      } else if (e2.raw.length === 4 && e2.num !== null && e2.num >= 1e3) {
        addInterp(e1, e2, 0);
      } else {
        addInterp(e1, e2, resolvedOrder === "YMD" ? 1 : 0);
        addInterp(e2, e1, resolvedOrder === "YMD" ? 0 : 1);
      }
      if (!interpretations.length && diagnostics) {
        diagnostics.sawInvalidCalendarDate = true;
      }
      for (const m of months) {
        for (const interp of interpretations) {
          pushCandidate(
            interp.year,
            m.month,
            interp.day,
            /* @__PURE__ */ new Set([index]),
            true,
            true,
            true,
            false,
            m.matchPenalty + interp.penalty,
            m.partial,
            "none"
          );
        }
      }
    }
  }
  const dayNumbers = dayTokens;
  const yearNumbers = numericTokens.filter((token) => token.value >= 1e3 && token.value <= 9999).map((token) => ({ index: token.index, value: token.value, isShort: false }));
  const shortYearNumbers = numericTokens.filter((token) => token.length === 2 && token.value >= 0 && token.value <= 99).map((token) => ({
    index: token.index,
    value: normalizeYear(token.value, today.year) ?? 2e3 + token.value,
    isShort: true
  }));
  const candidateYearNumbers = [...yearNumbers, ...shortYearNumbers];
  if (monthWordTokens.length && dayNumbers.length) {
    for (const monthToken of monthWordTokens) {
      for (const monthItem of monthToken.months) {
        for (const dayToken of dayNumbers) {
          const years = candidateYearNumbers.filter((token) => token.index !== dayToken.index);
          if (years.length) {
            for (const yearToken of years) {
              let positionPenalty = 0;
              if (yearToken.isShort) {
                if (monthToken.index < yearToken.index && yearToken.index < dayToken.index) {
                  positionPenalty = 2;
                } else if (yearToken.index < dayToken.index) {
                  positionPenalty = resolvedOrder === "YMD" ? 0 : 1;
                } else if (resolvedOrder === "YMD" && dayToken.index < yearToken.index) {
                  positionPenalty = 1;
                }
              }
              pushCandidate(
                yearToken.value,
                monthItem.month,
                dayToken.value,
                /* @__PURE__ */ new Set([monthToken.index, dayToken.index, yearToken.index]),
                true,
                true,
                true,
                false,
                monthItem.matchPenalty + positionPenalty,
                monthItem.partial,
                "none"
              );
            }
            continue;
          }
          pushYearlessMonthDay(
            monthItem.month,
            dayToken.value,
            /* @__PURE__ */ new Set([monthToken.index, dayToken.index]),
            false,
            monthItem.matchPenalty,
            monthItem.partial
          );
        }
      }
    }
  } else if (monthWordTokens.length && !dayNumbers.length) {
    const hasZero = numericTokens.some((token) => token.value === 0);
    const hasOutOfRangeDay = numericTokens.some((token) => token.value >= 32 && token.value < 1e3);
    if (hasZero || yearNumbers.length > 0 && hasOutOfRangeDay) {
      if (diagnostics) diagnostics.sawInvalidCalendarDate = true;
    } else if (!separated.length && !namedSeparated.length && !hasOutOfRangeDay && numericTokens.length === yearNumbers.length) {
      for (const monthToken of monthWordTokens) {
        if (monthToken.tokenLength < 3) continue;
        for (const monthItem of monthToken.months) {
          if (monthItem.partial) continue;
          const targetYears = [];
          if (yearNumbers.length > 0) {
            for (const yTok of yearNumbers) {
              targetYears.push({
                year: yTok.value,
                explicitYear: true,
                yearIndex: yTok.index,
                penalty: 0
              });
            }
          } else if (monthItem.month < today.month) {
            if (dayFavor === "future") {
              targetYears.push(
                { year: today.year + 1, explicitYear: false, yearIndex: null, penalty: 0 },
                { year: today.year, explicitYear: false, yearIndex: null, penalty: 2 }
              );
            } else {
              targetYears.push(
                { year: today.year, explicitYear: false, yearIndex: null, penalty: 0 },
                { year: today.year + 1, explicitYear: false, yearIndex: null, penalty: 2 }
              );
            }
          } else {
            targetYears.push({
              year: today.year,
              explicitYear: false,
              yearIndex: null,
              penalty: 0
            });
          }
          for (const entry of targetYears) {
            const usedIndices = /* @__PURE__ */ new Set([
              monthToken.index,
              ...entry.yearIndex !== null ? [entry.yearIndex] : []
            ]);
            const endDay = daysInMonth2(entry.year, monthItem.month);
            const boundaries = timeFavor === "end" ? [
              { day: endDay, boundary: (
                /** @type {const} */
                "endOfMonth"
              ), offset: 0 },
              { day: 1, boundary: (
                /** @type {const} */
                "startOfMonth"
              ), offset: 0.5 }
            ] : [
              { day: 1, boundary: (
                /** @type {const} */
                "startOfMonth"
              ), offset: 0 },
              { day: endDay, boundary: (
                /** @type {const} */
                "endOfMonth"
              ), offset: 0.5 }
            ];
            for (const b of boundaries) {
              pushCandidate(
                entry.year,
                monthItem.month,
                b.day,
                usedIndices,
                entry.explicitYear,
                true,
                false,
                false,
                monthItem.matchPenalty + entry.penalty + b.offset,
                false,
                b.boundary
              );
            }
          }
        }
      }
    }
  }
  if (!monthWordTokens.length && !separated.length && !namedSeparated.length) {
    const yearOnly = yearNumbers.length === 1 ? yearNumbers[0] : null;
    if (yearOnly && dayNumbers.length === 0 && numericTokens.length === 1) {
      const boundaryDate = buildYearOnlyDate(timeFavor);
      pushCandidate(
        yearOnly.value,
        boundaryDate.month,
        boundaryDate.day,
        /* @__PURE__ */ new Set([yearOnly.index]),
        true,
        false,
        false,
        false,
        0,
        false,
        boundaryDate.boundary
      );
    }
    const nonYear = numericTokens.filter((token) => token.value < 1e3);
    if (nonYear.length >= 2) {
      const first = nonYear[0];
      const second = nonYear[1];
      const firstYear = yearNumbers[0] || (nonYear.length >= 3 ? shortYearNumbers.find(
        (token) => token.index !== first?.index && token.index !== second?.index
      ) || null : null);
      if (first && second) {
        const pairs = getPairMonthDay(first.value, second.value, resolvedOrder);
        for (const pair of pairs) {
          if (firstYear) {
            pushCandidate(
              firstYear.value,
              pair.month,
              pair.day,
              /* @__PURE__ */ new Set([first.index, second.index, firstYear.index]),
              true,
              true,
              true,
              pair.ambiguousOrder,
              pair.orderPenalty,
              false,
              "none"
            );
          } else {
            pushYearlessMonthDay(
              pair.month,
              pair.day,
              /* @__PURE__ */ new Set([first.index, second.index]),
              pair.ambiguousOrder,
              pair.orderPenalty,
              false
            );
          }
        }
      }
    }
    if (dayNumbers.length) {
      const firstDay = dayNumbers[0];
      const firstYear = yearNumbers[0] || null;
      if (firstDay) {
        pushCandidate(
          firstYear ? firstYear.value : today.year,
          today.month,
          firstDay.value,
          /* @__PURE__ */ new Set([firstDay.index, ...firstYear ? [firstYear.index] : []]),
          Boolean(firstYear),
          false,
          true,
          false,
          0,
          false,
          "none"
        );
      }
    }
  }
  if (!separated.length && !namedSeparated.length && !numericTokens.length && !dayNumbers.length && weekdayTokens.length) {
    const currentWeekday = today.weekday;
    for (const weekdayToken of weekdayTokens) {
      for (const weekdayItem of weekdayToken.weekdays) {
        const pastDate = getWeekdayDate(today, weekdayItem.weekday, "past");
        const upcomingDate = getWeekdayDate(today, weekdayItem.weekday, "future");
        const candidates = weekdayItem.weekday === currentWeekday ? dayFavor === "future" ? [upcomingDate, today, shiftDate(today, { days: -7 })] : [shiftDate(today, { days: -7 }), today, upcomingDate] : dayFavor === "future" ? [upcomingDate, pastDate] : [pastDate, upcomingDate];
        for (let orderPenalty = 0; orderPenalty < candidates.length; orderPenalty += 1) {
          const candidate = candidates[orderPenalty];
          if (!candidate) continue;
          pushCandidate(
            candidate.year,
            candidate.month,
            candidate.day,
            /* @__PURE__ */ new Set([weekdayToken.index]),
            false,
            false,
            false,
            false,
            orderPenalty + weekdayItem.matchPenalty,
            weekdayItem.partial,
            "none",
            weekdayItem.weekday
          );
        }
      }
    }
  }
  if (diagnostics && (separated.length > 0 || namedSeparated.length > 0) && out.length === 0) {
    diagnostics.sawInvalidCalendarDate = true;
  }
  return out;
}
function scoreCandidate(candidate, explicitTime, assumedMeridiem, ignoredTokenCount, mode) {
  let score = 100;
  score += candidate.explicitYear ? 9 : -9;
  score += candidate.explicitMonth ? 8 : -8;
  score += candidate.explicitDay ? 8 : -8;
  if (explicitTime) score += 12;
  if (mode === "datetime" && !explicitTime) score -= 4;
  if (candidate.ambiguousOrder) score -= 3;
  score -= candidate.orderPenalty * 2;
  if (candidate.partialMonth) score -= 2;
  if (assumedMeridiem) score -= 2;
  if (candidate.boundary !== "none") score -= 2;
  score -= ignoredTokenCount * 2;
  return score;
}
function toTimeLabel(hour, minute, second, millisecond, includeSeconds, includeMilliseconds) {
  const meridiem = hour >= 12 ? "PM" : "AM";
  const clockHour = hour % 12 || 12;
  let text = `${clockHour}:${pad2(minute)} ${meridiem}`;
  if (includeSeconds) text = `${clockHour}:${pad2(minute)}:${pad2(second)} ${meridiem}`;
  if (includeMilliseconds)
    text = `${clockHour}:${pad2(minute)}:${pad2(second)}.${pad2(millisecond, 3)} ${meridiem}`;
  return text;
}
function toDateLabel(year, month, day) {
  const monthName = MONTH_SHORT[month - 1] || MONTH_SHORT[0];
  return `${monthName} ${day}, ${year}`;
}
function toParsedDateLabel(parsedDate, today) {
  const base = toDateLabel(parsedDate.year, parsedDate.month, parsedDate.day);
  if (parsedDate.weekday == null) return base;
  const weekday = WEEKDAY_LABELS[parsedDate.weekday];
  const todayUTC = Date.UTC(today.year, today.month - 1, today.day);
  const candidateUTC = Date.UTC(parsedDate.year, parsedDate.month - 1, parsedDate.day);
  const prefix = candidateUTC < todayUTC ? "Past" : candidateUTC > todayUTC ? "Upcoming" : "Today";
  return `${prefix} ${weekday}, ${base}`;
}
function toDateValue(year, month, day) {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}
function getTimeZoneFormatter(timezone) {
  const cached = timeZoneFormatterCache.get(timezone);
  if (cached) return cached;
  const formatter = new Intl.DateTimeFormat("en-CA", {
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
  timeZoneFormatterCache.set(timezone, formatter);
  return formatter;
}
function getZonedParts2(epochMs, timezone) {
  const formatter = getTimeZoneFormatter(timezone);
  const parts = {};
  for (const part of formatter.formatToParts(new Date(epochMs))) {
    if (part.type === "year") parts.year = Number(part.value);
    else if (part.type === "month") parts.month = Number(part.value);
    else if (part.type === "day") parts.day = Number(part.value);
    else if (part.type === "hour") parts.hour = Number(part.value);
    else if (part.type === "minute") parts.minute = Number(part.value);
    else if (part.type === "second") parts.second = Number(part.value);
  }
  return {
    year: parts.year || 0,
    month: parts.month || 0,
    day: parts.day || 0,
    hour: parts.hour || 0,
    minute: parts.minute || 0,
    second: parts.second || 0
  };
}
function getOffsetMs(epochMs, timezone) {
  const baseMs = Math.trunc(epochMs / 1e3) * 1e3;
  const parts = getZonedParts2(baseMs, timezone);
  const asUTC = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second
  );
  return asUTC - baseMs;
}
function zonedDateTimeToUTCISOString(year, month, day, hour, minute, second, millisecond, timezone) {
  const desiredLocalAsUTC = Date.UTC(year, month - 1, day, hour, minute, second, 0);
  let guess = desiredLocalAsUTC;
  for (let i = 0; i < 3; i += 1) {
    const next = desiredLocalAsUTC - getOffsetMs(guess, timezone);
    if (next === guess) break;
    guess = next;
  }
  const finalEpoch = guess + millisecond;
  const resolved = getZonedParts2(finalEpoch, timezone);
  const isExact = resolved.year === year && resolved.month === month && resolved.day === day && resolved.hour === hour && resolved.minute === minute && resolved.second === second;
  if (!isExact) return null;
  return new Date(finalEpoch).toISOString();
}
function resolveZonedDateTime(year, month, day, hour, minute, second, millisecond, timezone, options = {}) {
  const allowGapShift = Boolean(options.allowGapShift);
  try {
    const exactIso = zonedDateTimeToUTCISOString(
      year,
      month,
      day,
      hour,
      minute,
      second,
      millisecond,
      timezone
    );
    if (exactIso) {
      return {
        iso: exactIso,
        dstGap: false,
        shifted: false,
        parts: { year, month, day, hour, minute, second, millisecond }
      };
    }
    if (!allowGapShift) {
      return { iso: null, dstGap: true, shifted: false, parts: null };
    }
    const desiredLocalAsUTC = Date.UTC(year, month - 1, day, hour, minute, second, 0);
    const offsetBefore = getOffsetMs(desiredLocalAsUTC - 6 * 3600 * 1e3, timezone);
    const shiftedEpoch = desiredLocalAsUTC - offsetBefore + millisecond;
    const resolved = getZonedParts2(shiftedEpoch, timezone);
    return {
      iso: new Date(shiftedEpoch).toISOString(),
      dstGap: false,
      shifted: true,
      parts: {
        year: resolved.year,
        month: resolved.month,
        day: resolved.day,
        hour: resolved.hour,
        minute: resolved.minute,
        second: resolved.second,
        millisecond
      }
    };
  } catch (_error) {
    return {
      iso: new Date(
        Date.UTC(year, month - 1, day, hour, minute, second, millisecond)
      ).toISOString(),
      dstGap: false,
      shifted: false,
      parts: { year, month, day, hour, minute, second, millisecond }
    };
  }
}
function toComparableValue(value, mode) {
  if (!value) return null;
  if (mode === "date") {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (!isValidDate(year, month, day)) return null;
    return Date.UTC(year, month - 1, day);
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.getTime();
}
function suggestionComparableValue(suggestion) {
  return suggestion.mode === "date" ? Date.UTC(suggestion.year, suggestion.month - 1, suggestion.day) : new Date(suggestion.value).getTime();
}
function isWithinBounds(suggestion, minComparable, maxComparable, bounds) {
  const value = suggestionComparableValue(suggestion);
  if (Number.isNaN(value)) return false;
  if (minComparable !== null) {
    if (bounds === "exclusive" ? value <= minComparable : value < minComparable) return false;
  }
  if (maxComparable !== null) {
    if (bounds === "exclusive" ? value >= maxComparable : value > maxComparable) return false;
  }
  return true;
}
function formatRelativeHint(year, month, day, valueIso, inferredTime, today, now, mode) {
  const diffDays = Math.round(
    (Date.UTC(year, month - 1, day) - Date.UTC(today.year, today.month - 1, today.day)) / 864e5
  );
  if (mode === "datetime" && diffDays === 0 && !inferredTime) {
    const ms = Date.parse(valueIso);
    if (!Number.isNaN(ms)) {
      const diffMins = Math.round((ms - now.getTime()) / 6e4);
      if (diffMins === 0) return "now";
      const absMins = Math.abs(diffMins);
      if (absMins < 60) {
        return diffMins > 0 ? `in ${absMins} min` : `${absMins} min ago`;
      }
      const hours = Math.round(absMins / 60);
      const label2 = hours === 1 ? "1 hour" : `${hours} hours`;
      return diffMins > 0 ? `in ${label2}` : `${label2} ago`;
    }
  }
  if (diffDays === 0) return "today";
  if (diffDays === 1) return "tomorrow";
  if (diffDays === -1) return "yesterday";
  const absDays = Math.abs(diffDays);
  if (absDays < 30) {
    return diffDays > 0 ? `in ${absDays} days` : `${absDays} days ago`;
  }
  if (absDays < 365) {
    const months = Math.max(1, Math.min(11, Math.round(absDays / 30.4375)));
    const label2 = months === 1 ? "1 month" : `${months} months`;
    return diffDays > 0 ? `in ${label2}` : `${label2} ago`;
  }
  const years = Math.max(1, Math.round(absDays / 365.25));
  const label = years === 1 ? "1 year" : `${years} years`;
  return diffDays > 0 ? `in ${label}` : `${label} ago`;
}
function formatRangeDurationHint(startSuggestion, endSuggestion, mode, swapped = false) {
  let base = "";
  if (mode === "datetime" && !startSuggestion.inferredTime && !endSuggestion.inferredTime) {
    const startMs = Date.parse(startSuggestion.value);
    const endMs = Date.parse(endSuggestion.value);
    if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs >= startMs) {
      const totalMins = Math.round((endMs - startMs) / 6e4);
      if (totalMins < 48 * 60) {
        if (totalMins < 60) {
          base = `${totalMins} min`;
        } else {
          const hours = Math.floor(totalMins / 60);
          const remMins = totalMins % 60;
          if (remMins === 0) {
            base = hours === 1 ? "1 hour" : `${hours} hours`;
          } else {
            base = `${hours}h ${remMins}m`;
          }
        }
      }
    }
  }
  if (!base) {
    const startUTC = Date.UTC(startSuggestion.year, startSuggestion.month - 1, startSuggestion.day);
    const endUTC = Date.UTC(endSuggestion.year, endSuggestion.month - 1, endSuggestion.day);
    const days = Math.max(1, Math.round((endUTC - startUTC) / 864e5) + 1);
    if (days === 1) {
      base = "1 day";
    } else if (days <= 31) {
      base = `${days} days`;
    } else if (days < 365) {
      const months = Math.max(1, Math.round(days / 30.4375));
      base = months === 1 ? "~1 month" : `~${months} months`;
    } else {
      const years = Math.max(1, Math.round(days / 365.25));
      base = years === 1 ? "~1 year" : `~${years} years`;
    }
  }
  return swapped ? `${base} (swapped)` : base;
}
function buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now) {
  const { year, month, day } = getCalendarDateInTimeZone(defaultDate, timezone);
  const today = getCalendarDateInTimeZone(now, timezone);
  if (mode === "date") {
    const value2 = toDateValue(year, month, day);
    return {
      label: toDateLabel(year, month, day),
      hint: formatRelativeHint(year, month, day, value2, true, today, now, mode),
      value: value2,
      score: -1e3,
      timezone,
      mode,
      inferredBoundary: "none",
      inferredYear: true,
      inferredMonth: true,
      inferredDay: true,
      inferredTime: true,
      year,
      month,
      day,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    };
  }
  const isEnd = timeFavor === "end";
  const hour = isEnd ? 23 : 0;
  const minute = isEnd ? 59 : 0;
  const second = isEnd ? 59 : 0;
  const millisecond = isEnd ? 999 : 0;
  const inferredBoundary = isEnd ? "endOfDay" : "startOfDay";
  const resolved = resolveZonedDateTime(
    year,
    month,
    day,
    hour,
    minute,
    second,
    millisecond,
    timezone,
    { allowGapShift: true }
  );
  const parts = resolved.parts || { year, month, day, hour, minute, second, millisecond };
  const value = resolved.iso || new Date(Date.UTC(year, month - 1, day, hour, minute, second, millisecond)).toISOString();
  return {
    label: `${toDateLabel(year, month, day)} - ${isEnd ? "end of day" : "start of day"} (${timezone})`,
    hint: formatRelativeHint(parts.year, parts.month, parts.day, value, true, today, now, mode),
    value,
    score: -1e3,
    timezone,
    mode,
    inferredBoundary,
    inferredYear: true,
    inferredMonth: true,
    inferredDay: true,
    inferredTime: true,
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
    millisecond: parts.millisecond
  };
}
function resolveParserOptions(options = {}) {
  const mode = options.mode || "date";
  const timeFavor = options.timeFavor === "end" ? "end" : "start";
  const dayFavor = options.dayFavor === "future" ? "future" : "past";
  const now = options.now || /* @__PURE__ */ new Date();
  const defaultDate = options.defaultDate || now;
  const includeDefaultOption = options.includeDefaultOption !== false;
  const timezone = options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const resolvedOrder = resolveDateOrder(options.dateOrder || "DMY", options.locale);
  const allowSeconds = Boolean(options.allowSeconds);
  const allowMilliseconds = Boolean(options.allowMilliseconds);
  const bounds = options.bounds === "exclusive" ? "exclusive" : "inclusive";
  const minComparable = toComparableValue(options.minValue, mode);
  const maxComparable = toComparableValue(options.maxValue, mode);
  const maxOptions = Math.max(1, options.maxOptions || 10);
  return {
    mode,
    timeFavor,
    dayFavor,
    now,
    defaultDate,
    includeDefaultOption,
    timezone,
    resolvedOrder,
    allowSeconds,
    allowMilliseconds,
    bounds,
    minComparable,
    maxComparable,
    maxOptions
  };
}
function resolveCanonicalTimeZone(rawTz, fallbackTimezone) {
  if (!rawTz) return null;
  if (rawTz.toLowerCase() === fallbackTimezone.toLowerCase()) return fallbackTimezone;
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: rawTz }).resolvedOptions().timeZone;
  } catch (_error) {
    return null;
  }
}
function extractExplicitDisplayHints(tokens, defaultTimezone) {
  const consumedIndices = /* @__PURE__ */ new Set();
  let explicitBoundary = null;
  let sourceTimezone = defaultTimezone;
  if (tokens.length > 0) {
    const lastIndex = tokens.length - 1;
    const lastToken = tokens[lastIndex] || "";
    const tzMatch = lastToken.match(/^\(([^()]+)\)$/);
    if (tzMatch?.[1]) {
      const canonical = resolveCanonicalTimeZone(tzMatch[1], defaultTimezone);
      if (canonical) {
        sourceTimezone = canonical;
        consumedIndices.add(lastIndex);
      }
    }
  }
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumedIndices.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (token === "eod") {
      explicitBoundary = "endOfDay";
      consumedIndices.add(i);
      if (i > 0 && tokens[i - 1] === "-") consumedIndices.add(i - 1);
      break;
    }
    if (token === "sod") {
      explicitBoundary = "startOfDay";
      consumedIndices.add(i);
      if (i > 0 && tokens[i - 1] === "-") consumedIndices.add(i - 1);
      break;
    }
    if (i + 2 >= tokens.length) continue;
    if (consumedIndices.has(i + 1) || consumedIndices.has(i + 2)) {
      continue;
    }
    const first = token;
    const second = normalizeToken(tokens[i + 1] || "");
    const third = normalizeToken(tokens[i + 2] || "");
    if (second !== "of") continue;
    if (first === "start" && third === "day") explicitBoundary = "startOfDay";
    else if (first === "end" && third === "day") explicitBoundary = "endOfDay";
    else if (first === "start" && third === "month") explicitBoundary = "startOfMonth";
    else if (first === "end" && third === "month") explicitBoundary = "endOfMonth";
    else if (first === "start" && third === "year") explicitBoundary = "startOfYear";
    else if (first === "end" && third === "year") explicitBoundary = "endOfYear";
    else continue;
    consumedIndices.add(i);
    consumedIndices.add(i + 1);
    consumedIndices.add(i + 2);
    if (i > 0 && tokens[i - 1] === "-") consumedIndices.add(i - 1);
    break;
  }
  return { consumedIndices, explicitBoundary, sourceTimezone };
}
function parseISODateTimeSuggestion(normalizedInput, options) {
  const match = normalizedInput.match(
    /^(\d{4})-(\d{2})-(\d{2})t(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(z|[+-]\d{2}:?\d{2})?$/
  );
  if (!match) return { matched: false, suggestion: null, invalidDetail: null };
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = match[6] ? Number(match[6]) : 0;
  const millisecond = match[7] ? Number(match[7].padEnd(3, "0").slice(0, 3)) : 0;
  const offsetRaw = match[8] || null;
  if (!isValidDate(year, month, day)) {
    return { matched: true, suggestion: null, invalidDetail: "invalid_date" };
  }
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59) {
    return { matched: true, suggestion: null, invalidDetail: null };
  }
  const { mode, timezone, allowSeconds, allowMilliseconds, minComparable, maxComparable, bounds } = options;
  const hasInvertedBounds = minComparable !== null && maxComparable !== null && (bounds === "exclusive" ? minComparable >= maxComparable : minComparable > maxComparable);
  let suggestion;
  if (offsetRaw) {
    let offsetMs = 0;
    if (offsetRaw !== "z") {
      const sign = offsetRaw[0] === "-" ? -1 : 1;
      const digits = offsetRaw.slice(1).replace(":", "");
      const offsetHours = Number(digits.slice(0, 2));
      const offsetMinutes = Number(digits.slice(2, 4));
      if (offsetHours > 23 || offsetMinutes > 59) {
        return { matched: true, suggestion: null, invalidDetail: null };
      }
      offsetMs = sign * (offsetHours * 60 + offsetMinutes) * 60 * 1e3;
    }
    const epochMs = Date.UTC(year, month - 1, day, hour, minute, second, millisecond) - offsetMs;
    const zoned = getZonedParts2(epochMs, timezone);
    const ms = new Date(epochMs).getUTCMilliseconds();
    const today = getCalendarDateInTimeZone(options.now, timezone);
    if (mode === "date") {
      const value = toDateValue(zoned.year, zoned.month, zoned.day);
      suggestion = {
        label: toDateLabel(zoned.year, zoned.month, zoned.day),
        hint: formatRelativeHint(
          zoned.year,
          zoned.month,
          zoned.day,
          value,
          true,
          today,
          options.now,
          mode
        ),
        value,
        score: 140,
        timezone,
        mode,
        inferredBoundary: "none",
        inferredYear: false,
        inferredMonth: false,
        inferredDay: false,
        inferredTime: true,
        year: zoned.year,
        month: zoned.month,
        day: zoned.day,
        hour: 0,
        minute: 0,
        second: 0,
        millisecond: 0
      };
    } else {
      const includeSeconds = (allowSeconds || allowMilliseconds) && (zoned.second !== 0 || ms !== 0);
      const includeMs = allowMilliseconds && ms !== 0;
      const value = new Date(epochMs).toISOString();
      suggestion = {
        label: `${toDateLabel(zoned.year, zoned.month, zoned.day)} - ${toTimeLabel(
          zoned.hour,
          zoned.minute,
          zoned.second,
          ms,
          includeSeconds,
          includeMs
        )} (${timezone})`,
        hint: formatRelativeHint(
          zoned.year,
          zoned.month,
          zoned.day,
          value,
          false,
          today,
          options.now,
          mode
        ),
        value,
        score: 140,
        timezone,
        mode,
        inferredBoundary: "none",
        inferredYear: false,
        inferredMonth: false,
        inferredDay: false,
        inferredTime: false,
        year: zoned.year,
        month: zoned.month,
        day: zoned.day,
        hour: zoned.hour,
        minute: zoned.minute,
        second: zoned.second,
        millisecond: ms
      };
    }
  } else if (mode === "date") {
    const today = getCalendarDateInTimeZone(options.now, timezone);
    const value = toDateValue(year, month, day);
    suggestion = {
      label: toDateLabel(year, month, day),
      hint: formatRelativeHint(year, month, day, value, true, today, options.now, mode),
      value,
      score: 140,
      timezone,
      mode,
      inferredBoundary: "none",
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: true,
      year,
      month,
      day,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    };
  } else {
    const today = getCalendarDateInTimeZone(options.now, timezone);
    const resolved = resolveZonedDateTime(
      year,
      month,
      day,
      hour,
      minute,
      second,
      millisecond,
      timezone,
      { allowGapShift: false }
    );
    if (!resolved.iso) {
      return { matched: true, suggestion: null, invalidDetail: resolved.dstGap ? "dst_gap" : null };
    }
    const includeSeconds = (allowSeconds || allowMilliseconds) && (second !== 0 || millisecond !== 0);
    const includeMs = allowMilliseconds && millisecond !== 0;
    suggestion = {
      label: `${toDateLabel(year, month, day)} - ${toTimeLabel(
        hour,
        minute,
        second,
        millisecond,
        includeSeconds,
        includeMs
      )} (${timezone})`,
      hint: formatRelativeHint(year, month, day, resolved.iso, false, today, options.now, mode),
      value: resolved.iso,
      score: 140,
      timezone,
      mode,
      inferredBoundary: "none",
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: false,
      year,
      month,
      day,
      hour,
      minute,
      second,
      millisecond
    };
  }
  const inBounds = !hasInvertedBounds && isWithinBounds(suggestion, minComparable, maxComparable, bounds);
  return {
    matched: true,
    suggestion: inBounds ? suggestion : null,
    invalidDetail: inBounds ? null : "out_of_bounds"
  };
}
function parsePointInput(input, options) {
  const normalizedInput = normalizeInput(input || "");
  const {
    mode,
    timeFavor,
    dayFavor,
    now,
    defaultDate,
    includeDefaultOption,
    timezone,
    resolvedOrder,
    allowSeconds,
    allowMilliseconds,
    bounds,
    minComparable,
    maxComparable,
    maxOptions
  } = options;
  const hasInvertedBounds = minComparable !== null && maxComparable !== null && (bounds === "exclusive" ? minComparable >= maxComparable : minComparable > maxComparable);
  if (!normalizedInput) {
    if (!includeDefaultOption || hasInvertedBounds) {
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    }
    const defaultSuggestion = buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now);
    return {
      suggestions: isWithinBounds(defaultSuggestion, minComparable, maxComparable, bounds) ? [defaultSuggestion] : [],
      invalidDetail: null,
      invalidTimezone: null
    };
  }
  const isoResult = parseISODateTimeSuggestion(normalizedInput, options);
  if (isoResult.matched) {
    return {
      suggestions: isoResult.suggestion ? [isoResult.suggestion] : [],
      invalidDetail: isoResult.invalidDetail,
      invalidTimezone: isoResult.invalidDetail === "dst_gap" ? timezone : null
    };
  }
  const tokens = normalizedInput.split(" ").filter(Boolean);
  const {
    consumedIndices: hintIndices,
    explicitBoundary,
    sourceTimezone
  } = extractExplicitDisplayHints(tokens, timezone);
  const effectiveTimeFavor = explicitBoundary === "endOfDay" || explicitBoundary === "endOfMonth" || explicitBoundary === "endOfYear" ? "end" : explicitBoundary === "startOfDay" || explicitBoundary === "startOfMonth" || explicitBoundary === "startOfYear" ? "start" : timeFavor;
  const timeCandidates = parseTimeCandidates(tokens, allowSeconds, allowMilliseconds);
  const consumedIndices = new Set(hintIndices);
  for (const time of timeCandidates) {
    for (const index of time.usedIndices) {
      consumedIndices.add(index);
      if (index > 0 && tokens[index - 1] === "-") consumedIndices.add(index - 1);
    }
  }
  const today = getCalendarDateInTimeZone(now, timezone);
  const diagnostics = { sawInvalidCalendarDate: false };
  let dateCandidates = parseDateCandidates(
    tokens,
    consumedIndices,
    today,
    resolvedOrder,
    effectiveTimeFavor,
    dayFavor,
    diagnostics
  );
  if (!dateCandidates.length && mode === "datetime" && (timeCandidates.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")) {
    dateCandidates = [
      {
        year: today.year,
        month: today.month,
        day: today.day,
        usedIndices: /* @__PURE__ */ new Set(),
        explicitYear: false,
        explicitMonth: false,
        explicitDay: false,
        ambiguousOrder: false,
        orderPenalty: 0,
        partialMonth: false,
        boundary: "none",
        weekday: null
      }
    ];
  }
  if (!dateCandidates.length) {
    return {
      suggestions: [],
      invalidDetail: diagnostics.sawInvalidCalendarDate ? "invalid_date" : null,
      invalidTimezone: null
    };
  }
  const suggestions = [];
  const seen = /* @__PURE__ */ new Set();
  let sawDstGap = false;
  for (const dateCandidate of dateCandidates) {
    if (mode === "date") {
      const usedIndices2 = /* @__PURE__ */ new Set([...dateCandidate.usedIndices, ...hintIndices]);
      const ignoredTokenCount2 = Math.max(0, tokens.length - usedIndices2.size);
      const score2 = scoreCandidate(dateCandidate, false, false, ignoredTokenCount2, mode);
      const value2 = toDateValue(dateCandidate.year, dateCandidate.month, dateCandidate.day);
      if (seen.has(value2)) continue;
      seen.add(value2);
      const relHint = formatRelativeHint(
        dateCandidate.year,
        dateCandidate.month,
        dateCandidate.day,
        value2,
        true,
        today,
        now,
        mode
      );
      const boundaryPrefix = dateCandidate.boundary === "startOfMonth" ? "start of month" : dateCandidate.boundary === "endOfMonth" ? "end of month" : dateCandidate.boundary === "startOfYear" ? "start of year" : dateCandidate.boundary === "endOfYear" ? "end of year" : "";
      suggestions.push({
        label: toParsedDateLabel(dateCandidate, today),
        hint: boundaryPrefix ? `${boundaryPrefix} \xB7 ${relHint}` : relHint,
        value: value2,
        score: score2,
        timezone,
        mode,
        inferredBoundary: dateCandidate.boundary,
        inferredYear: !dateCandidate.explicitYear,
        inferredMonth: !dateCandidate.explicitMonth,
        inferredDay: !dateCandidate.explicitDay,
        inferredTime: true,
        year: dateCandidate.year,
        month: dateCandidate.month,
        day: dateCandidate.day,
        hour: 0,
        minute: 0,
        second: 0,
        millisecond: 0
      });
      continue;
    }
    if (timeCandidates.length) {
      for (const timeCandidate of timeCandidates) {
        const usedIndices2 = /* @__PURE__ */ new Set([
          ...dateCandidate.usedIndices,
          ...timeCandidate.usedIndices,
          ...hintIndices
        ]);
        for (const index of timeCandidate.usedIndices) {
          if (index > 0 && tokens[index - 1] === "-") usedIndices2.add(index - 1);
        }
        const ignoredTokenCount2 = Math.max(0, tokens.length - usedIndices2.size);
        const score2 = scoreCandidate(
          dateCandidate,
          true,
          timeCandidate.assumedMeridiem,
          ignoredTokenCount2,
          mode
        );
        const resolved2 = resolveZonedDateTime(
          dateCandidate.year,
          dateCandidate.month,
          dateCandidate.day,
          timeCandidate.hour,
          timeCandidate.minute,
          timeCandidate.second,
          timeCandidate.millisecond,
          sourceTimezone,
          { allowGapShift: false }
        );
        if (!resolved2.iso) {
          if (resolved2.dstGap) sawDstGap = true;
          continue;
        }
        const value2 = resolved2.iso;
        if (seen.has(value2)) continue;
        seen.add(value2);
        let displayYear2 = dateCandidate.year;
        let displayMonth2 = dateCandidate.month;
        let displayDay2 = dateCandidate.day;
        let displayHour2 = timeCandidate.hour;
        let displayMinute2 = timeCandidate.minute;
        let displaySecond2 = timeCandidate.second;
        let displayMillisecond2 = timeCandidate.millisecond;
        let displayDateLabel = toParsedDateLabel(dateCandidate, today);
        if (sourceTimezone !== timezone) {
          const epochMs = Date.parse(value2);
          if (!Number.isNaN(epochMs)) {
            const zoned = getZonedParts2(epochMs, timezone);
            displayYear2 = zoned.year;
            displayMonth2 = zoned.month;
            displayDay2 = zoned.day;
            displayHour2 = zoned.hour;
            displayMinute2 = zoned.minute;
            displaySecond2 = zoned.second;
            displayMillisecond2 = new Date(epochMs).getUTCMilliseconds();
            displayDateLabel = toDateLabel(displayYear2, displayMonth2, displayDay2);
          }
        }
        const label2 = `${displayDateLabel} - ${toTimeLabel(
          displayHour2,
          displayMinute2,
          displaySecond2,
          displayMillisecond2,
          timeCandidate.hadSeconds,
          timeCandidate.hadMilliseconds
        )} (${timezone})`;
        suggestions.push({
          label: label2,
          hint: formatRelativeHint(
            displayYear2,
            displayMonth2,
            displayDay2,
            value2,
            false,
            today,
            now,
            mode
          ),
          value: value2,
          score: score2,
          timezone,
          mode,
          inferredBoundary: "none",
          inferredYear: !dateCandidate.explicitYear,
          inferredMonth: !dateCandidate.explicitMonth,
          inferredDay: !dateCandidate.explicitDay,
          inferredTime: false,
          year: displayYear2,
          month: displayMonth2,
          day: displayDay2,
          hour: displayHour2,
          minute: displayMinute2,
          second: displaySecond2,
          millisecond: displayMillisecond2
        });
      }
      continue;
    }
    const resolvedBoundary = explicitBoundary || (dateCandidate.boundary === "none" ? effectiveTimeFavor === "end" ? "endOfDay" : "startOfDay" : dateCandidate.boundary);
    const isEnd = resolvedBoundary === "endOfDay" || resolvedBoundary === "endOfMonth" || resolvedBoundary === "endOfYear";
    const isYearBoundary = resolvedBoundary === "startOfYear" || resolvedBoundary === "endOfYear";
    const hour = isEnd ? 23 : 0;
    const minute = isEnd ? 59 : 0;
    const second = isEnd ? 59 : 0;
    const millisecond = isEnd ? 999 : 0;
    const inferredBoundary = resolvedBoundary;
    const usedIndices = /* @__PURE__ */ new Set([...dateCandidate.usedIndices, ...hintIndices]);
    const ignoredTokenCount = Math.max(0, tokens.length - usedIndices.size);
    const score = scoreCandidate(dateCandidate, false, false, ignoredTokenCount, mode);
    const resolved = resolveZonedDateTime(
      dateCandidate.year,
      dateCandidate.month,
      dateCandidate.day,
      hour,
      minute,
      second,
      millisecond,
      sourceTimezone,
      { allowGapShift: true }
    );
    if (!resolved.iso) continue;
    const value = resolved.iso;
    if (seen.has(value)) continue;
    seen.add(value);
    const boundaryLabel = inferredBoundary === "startOfDay" ? "start of day" : inferredBoundary === "endOfDay" ? "end of day" : inferredBoundary === "startOfMonth" ? "start of month" : inferredBoundary === "endOfMonth" ? "end of month" : inferredBoundary === "startOfYear" ? "start of year" : "end of year";
    let label = `${toParsedDateLabel(dateCandidate, today)} - ${boundaryLabel} (${timezone})`;
    let displayYear = resolved.parts?.year ?? dateCandidate.year;
    let displayMonth = resolved.parts?.month ?? dateCandidate.month;
    let displayDay = resolved.parts?.day ?? dateCandidate.day;
    let displayHour = resolved.parts?.hour ?? hour;
    let displayMinute = resolved.parts?.minute ?? minute;
    let displaySecond = resolved.parts?.second ?? second;
    let displayMillisecond = resolved.parts?.millisecond ?? millisecond;
    if (sourceTimezone !== timezone) {
      const epochMs = Date.parse(value);
      if (!Number.isNaN(epochMs)) {
        const zoned = getZonedParts2(epochMs, timezone);
        displayYear = zoned.year;
        displayMonth = zoned.month;
        displayDay = zoned.day;
        displayHour = zoned.hour;
        displayMinute = zoned.minute;
        displaySecond = zoned.second;
        displayMillisecond = new Date(epochMs).getUTCMilliseconds();
        const includeSeconds = (allowSeconds || allowMilliseconds) && (displaySecond !== 0 || displayMillisecond !== 0);
        const includeMs = allowMilliseconds && displayMillisecond !== 0;
        label = `${toDateLabel(displayYear, displayMonth, displayDay)} - ${toTimeLabel(
          displayHour,
          displayMinute,
          displaySecond,
          displayMillisecond,
          includeSeconds,
          includeMs
        )} (${timezone})`;
      }
    }
    suggestions.push({
      label,
      hint: formatRelativeHint(
        displayYear,
        displayMonth,
        displayDay,
        value,
        true,
        today,
        now,
        mode
      ),
      value,
      score: isYearBoundary ? score + 1 : score,
      timezone,
      mode,
      inferredBoundary,
      inferredYear: !dateCandidate.explicitYear,
      inferredMonth: !dateCandidate.explicitMonth,
      inferredDay: !dateCandidate.explicitDay,
      inferredTime: !explicitBoundary,
      year: displayYear,
      month: displayMonth,
      day: displayDay,
      hour: displayHour,
      minute: displayMinute,
      second: displaySecond,
      millisecond: displayMillisecond
    });
  }
  const boundedSuggestions = hasInvertedBounds ? [] : suggestions.filter(
    (suggestion) => isWithinBounds(suggestion, minComparable, maxComparable, bounds)
  );
  boundedSuggestions.sort(
    (a, b) => b.score - a.score || a.year - b.year || a.month - b.month || a.day - b.day || a.hour - b.hour || a.minute - b.minute || a.second - b.second || a.millisecond - b.millisecond || a.label.localeCompare(b.label)
  );
  const sliced = boundedSuggestions.slice(0, maxOptions);
  let invalidDetail = null;
  let invalidTimezone = null;
  if (sliced.length === 0) {
    if (suggestions.length > 0) {
      invalidDetail = "out_of_bounds";
    } else if (sawDstGap) {
      invalidDetail = "dst_gap";
      invalidTimezone = sourceTimezone;
    } else if (diagnostics.sawInvalidCalendarDate) {
      invalidDetail = "invalid_date";
    }
  }
  return {
    suggestions: sliced,
    invalidDetail,
    invalidTimezone
  };
}
function buildPointSuggestions(input, options) {
  return parsePointInput(input, options).suggestions;
}
function buildDateSuggestions(input, options = {}) {
  return buildPointSuggestions(input, resolveParserOptions(options));
}
function anchorDate(year, month, day, timezone) {
  try {
    const iso = zonedDateTimeToUTCISOString(year, month, day, 12, 0, 0, 0, timezone);
    if (iso) return new Date(iso);
  } catch (_error) {
  }
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0, 0));
}
function isTimeOnlySegment(input, options) {
  if (options.mode !== "datetime") return false;
  const normalized = normalizeInput(input || "");
  if (!normalized) return false;
  if (parseISODateTimeSuggestion(normalized, options).matched) return false;
  const tokens = normalized.split(" ").filter(Boolean);
  const { consumedIndices: hintIndices, explicitBoundary } = extractExplicitDisplayHints(
    tokens,
    options.timezone
  );
  const timeCandidates = parseTimeCandidates(
    tokens,
    options.allowSeconds,
    options.allowMilliseconds
  );
  const hasDayBoundaryHint = explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay";
  if (!timeCandidates.length && !hasDayBoundaryHint) return false;
  const consumed = new Set(hintIndices);
  for (const time of timeCandidates) {
    for (const index of time.usedIndices) consumed.add(index);
  }
  const dateCandidates = parseDateCandidates(
    tokens,
    consumed,
    getCalendarDateInTimeZone(options.now, options.timezone),
    options.resolvedOrder,
    options.timeFavor,
    options.dayFavor
  );
  return dateCandidates.length === 0;
}
function isBareDaySegment(suggestions) {
  return suggestions.length > 0 && suggestions.every((s) => s.inferredMonth && !s.inferredDay);
}
function isCalendarMonthDayWithoutYear(suggestion) {
  return suggestion.inferredYear && !suggestion.inferredMonth;
}
var GHOST_GENERAL_WORDS = [
  "today",
  "tomorrow",
  "yesterday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
  "last",
  "past",
  "previous",
  "next",
  "coming",
  "upcoming",
  "following",
  "this",
  "from",
  "between"
];
var GHOST_UNIT_WORDS = ["days", "weeks", "months", "years"];
function getDateGhostCompletion(input) {
  if (!input || /\s$/.test(input)) return "";
  const match = input.match(/^(.*?)([a-zA-Z]+)$/);
  if (!match) return "";
  const prefixText = (match[1] || "").trim().toLowerCase();
  const rawWord = match[2] || "";
  const word = rawWord.toLowerCase();
  const prevTokens = prefixText ? prefixText.split(/\s+/).filter(Boolean) : [];
  const prevToken = prevTokens[prevTokens.length - 1] || "";
  let candidates = [];
  let minLength = 2;
  if (/^\d+$/.test(prevToken)) {
    const num = Number(prevToken);
    if (num === 1) {
      candidates = ["day", "week", "month", "year", ...MONTH_KEYS];
    } else if (num <= 31) {
      candidates = [...GHOST_UNIT_WORDS, ...MONTH_KEYS];
    } else {
      candidates = GHOST_UNIT_WORDS;
    }
    minLength = 1;
  } else if (prevToken === "last" || prevToken === "past" || prevToken === "next" || prevToken === "coming" || prevToken === "previous" || prevToken === "upcoming" || prevToken === "following" || prevToken === "this") {
    candidates = [...WEEKDAY_KEYS, "week", "weekend", "month", "year"];
    minLength = 2;
  } else if (prevToken === "day" || prevToken === "days" || prevToken === "week" || prevToken === "weeks" || prevToken === "month" || prevToken === "months" || prevToken === "year" || prevToken === "years") {
    candidates = ["ago", "from"];
    minLength = 1;
  } else if (prevToken === "from") {
    candidates = ["now", "today"];
    minLength = 1;
  } else {
    candidates = GHOST_GENERAL_WORDS;
    minLength = 2;
  }
  if (word.length < minLength) return "";
  if (candidates.includes(word)) return "";
  let best = "";
  for (const candidate of candidates) {
    if (!candidate.startsWith(word) || candidate === word) continue;
    if (!best || candidate.length < best.length) {
      best = candidate;
    }
  }
  if (!best) return "";
  const tail = best.slice(word.length);
  const isAllUpper = rawWord.length > 1 && rawWord === rawWord.toUpperCase();
  return isAllUpper ? tail.toUpperCase() : tail;
}
var RANGE_CONNECTOR_FUZZY_KEYS = ["until", "through", "upto"];
function splitRangeInput(normalizedInput) {
  const betweenMatch = normalizedInput.match(/^between\s+(.+?)\s+and\s+(.+)$/);
  if (betweenMatch?.[1] && betweenMatch[2]) {
    return { leftInput: betweenMatch[1], rightInput: betweenMatch[2] };
  }
  const cleaned = normalizedInput.replace(/^from\s+/, "");
  const directMatch = cleaned.match(
    /^(.*?)\s(?:to|until|til|till|through|thru|upto|->)\s(.*)$|^(.*?)\sup to\s(.*)$|^(.*?)\s[–—]\s(.*)$|^(.*?)\s*\.\.\s*(.*)$/
  );
  if (directMatch) {
    const leftInput = directMatch[1] || directMatch[3] || directMatch[5] || directMatch[7] || "";
    const rightInput = directMatch[2] || directMatch[4] || directMatch[6] || directMatch[8] || "";
    if (leftInput && rightInput) return { leftInput, rightInput };
  }
  const yearSpanMatch = cleaned.match(/^(\d{4})-(\d{4})$/);
  if (yearSpanMatch?.[1] && yearSpanMatch[2]) {
    return { leftInput: yearSpanMatch[1], rightInput: yearSpanMatch[2] };
  }
  const monthDaySpanMatch = cleaned.match(/^([a-z]+)\s+(\d{1,2})-(\d{1,2})(?:\s+(\d{2,4}))?$/);
  if (monthDaySpanMatch?.[1] && monthMatches(monthDaySpanMatch[1]).length) {
    const yearSuffix = monthDaySpanMatch[4] ? ` ${monthDaySpanMatch[4]}` : "";
    return {
      leftInput: `${monthDaySpanMatch[1]} ${monthDaySpanMatch[2]}`,
      rightInput: `${monthDaySpanMatch[3]}${yearSuffix}`
    };
  }
  const daySpanMonthMatch = cleaned.match(/^(\d{1,2})-(\d{1,2})\s+([a-z]+)(?:\s+(\d{2,4}))?$/);
  if (daySpanMonthMatch?.[3] && monthMatches(daySpanMonthMatch[3]).length) {
    const yearSuffix = daySpanMonthMatch[4] ? ` ${daySpanMonthMatch[4]}` : "";
    return {
      leftInput: daySpanMonthMatch[1] || "",
      rightInput: `${daySpanMonthMatch[2]} ${daySpanMonthMatch[3]}${yearSuffix}`
    };
  }
  const tokens = cleaned.split(" ").filter(Boolean);
  for (let i = 1; i < tokens.length - 1; i += 1) {
    const token = normalizeToken(tokens[i] || "");
    if (token.length < 4 || !/^[a-z]+$/.test(token)) continue;
    if (monthMatches(token).length || weekdayMatches(token).length || matchRelativeDayKeyword(token)) {
      continue;
    }
    const fuzzy = fuzzyWordMatches(token, RANGE_CONNECTOR_FUZZY_KEYS)[0];
    if (fuzzy) {
      return {
        leftInput: tokens.slice(0, i).join(" "),
        rightInput: tokens.slice(i + 1).join(" ")
      };
    }
  }
  const hyphenMatch = cleaned.match(/^(.*?)\s-\s(.*)$/);
  if (hyphenMatch?.[1] && hyphenMatch[2]) {
    return { leftInput: hyphenMatch[1], rightInput: hyphenMatch[2] };
  }
  return null;
}
function resolveRangePresetBounds(normalizedInput, today, dayFavor) {
  const rollingMatch = normalizedInput.match(
    /^(last|past|previous|prev|next|coming|upcoming)\s+(\d+)\s*(d|day|days|w|wk|wks|week|weeks|mo|mos|month|months|y|yr|yrs|year|years)$/
  );
  if (rollingMatch) {
    const dir = rollingMatch[1] || "";
    const amount = Number(rollingMatch[2]);
    const unit = rollingMatch[3] || "";
    if (!amount || amount < 1) return [];
    const isForward = dir === "next" || dir === "coming" || dir === "upcoming";
    if (isForward) {
      const shift2 = unit === "d" || unit === "day" || unit === "days" ? { days: amount - 1 } : unit === "w" || unit === "wk" || unit === "wks" || unit === "week" || unit === "weeks" ? { days: amount * 7 - 1 } : unit === "mo" || unit === "mos" || unit === "month" || unit === "months" ? { months: amount, days: -1 } : { years: amount, days: -1 };
      return [{ startDate: today, endDate: shiftDate(today, shift2) }];
    }
    const shift = unit === "d" || unit === "day" || unit === "days" ? { days: -(amount - 1) } : unit === "w" || unit === "wk" || unit === "wks" || unit === "week" || unit === "weeks" ? { days: -(amount * 7 - 1) } : unit === "mo" || unit === "mos" || unit === "month" || unit === "months" ? { months: -amount, days: 1 } : { years: -amount, days: 1 };
    return [{ startDate: shiftDate(today, shift), endDate: today }];
  }
  const periodMatch = normalizedInput.match(
    /^(this|last|past|previous|prev|next|coming|upcoming)\s+(week|wk|month|mo|year|yr|weekend)$/
  );
  if (periodMatch) {
    const mod = periodMatch[1] || "";
    const period = periodMatch[2] || "";
    const offset = mod === "this" ? 0 : mod === "next" || mod === "coming" || mod === "upcoming" ? 1 : -1;
    const weekStart = startOfIsoWeek(today);
    if (period === "week" || period === "wk") {
      const startDate = shiftDate(weekStart, { days: offset * 7 });
      return [{ startDate, endDate: shiftDate(startDate, { days: 6 }) }];
    }
    if (period === "weekend") {
      const thisSaturday = shiftDate(weekStart, { days: 5 });
      const startDate = shiftDate(thisSaturday, { days: offset * 7 });
      return [{ startDate, endDate: shiftDate(startDate, { days: 1 }) }];
    }
    if (period === "month" || period === "mo") {
      const target = shiftDate(
        { year: today.year, month: today.month, day: 1 },
        { months: offset }
      );
      return [
        {
          startDate: { year: target.year, month: target.month, day: 1 },
          endDate: {
            year: target.year,
            month: target.month,
            day: daysInMonth2(target.year, target.month)
          }
        }
      ];
    }
    if (period === "year" || period === "yr") {
      const targetYear = today.year + offset;
      return [
        {
          startDate: { year: targetYear, month: 1, day: 1 },
          endDate: { year: targetYear, month: 12, day: 31 }
        }
      ];
    }
  }
  const quarterMatch = normalizedInput.match(/^(?:q([1-4])(?:\s+(\d{2,4}))?|(\d{4})\s+q([1-4]))$/);
  if (quarterMatch) {
    const quarter = Number(quarterMatch[1] || quarterMatch[4]);
    const rawYear = quarterMatch[2] || quarterMatch[3];
    const year = rawYear ? normalizeYear(Number(rawYear), today.year) : today.year;
    if (year !== null && quarter >= 1 && quarter <= 4) {
      const startMonth = (quarter - 1) * 3 + 1;
      const endMonth = startMonth + 2;
      return [
        {
          startDate: { year, month: startMonth, day: 1 },
          endDate: { year, month: endMonth, day: daysInMonth2(year, endMonth) }
        }
      ];
    }
  }
  if (normalizedInput === "ytd" || normalizedInput === "year to date") {
    return [{ startDate: { year: today.year, month: 1, day: 1 }, endDate: today }];
  }
  if (normalizedInput === "mtd" || normalizedInput === "month to date") {
    return [{ startDate: { year: today.year, month: today.month, day: 1 }, endDate: today }];
  }
  if (normalizedInput === "wtd" || normalizedInput === "week to date") {
    return [{ startDate: startOfIsoWeek(today), endDate: today }];
  }
  const monthOnlyMatch = normalizedInput.match(
    /^(?:([a-z]{3,})(?:\s+(\d{4}))?|(\d{4})\s+([a-z]{3,}))$/
  );
  if (monthOnlyMatch) {
    const monthToken = monthOnlyMatch[1] || monthOnlyMatch[4] || "";
    const explicitYearRaw = monthOnlyMatch[2] || monthOnlyMatch[3] || "";
    const exactMonths = monthMatches(monthToken).filter((m) => !m.partial);
    if (exactMonths.length === 1 && exactMonths[0]) {
      const month = exactMonths[0].month;
      const years = explicitYearRaw ? [Number(explicitYearRaw)] : month < today.month ? dayFavor === "future" ? [today.year + 1, today.year] : [today.year, today.year + 1] : [today.year];
      return years.map((year) => ({
        startDate: { year, month, day: 1 },
        endDate: { year, month, day: daysInMonth2(year, month) }
      }));
    }
  }
  return [];
}
function formatRangeLabel(startSuggestion, endSuggestion, timezone, mode) {
  const hasWeekdayPrefix = /^(Past|Upcoming|Today)\s+/.test(startSuggestion.label) || /^(Past|Upcoming|Today)\s+/.test(endSuggestion.label);
  if (mode === "date") {
    if (hasWeekdayPrefix) {
      return `${startSuggestion.label} to ${endSuggestion.label}`;
    }
    if (startSuggestion.year === endSuggestion.year && startSuggestion.month === endSuggestion.month && startSuggestion.day === endSuggestion.day) {
      return startSuggestion.label;
    }
    const startMonth = MONTH_SHORT[startSuggestion.month - 1] || MONTH_SHORT[0];
    const endMonth = MONTH_SHORT[endSuggestion.month - 1] || MONTH_SHORT[0];
    if (startSuggestion.year === endSuggestion.year && startSuggestion.month === endSuggestion.month) {
      return `${startMonth} ${startSuggestion.day} \u2013 ${endSuggestion.day}, ${startSuggestion.year}`;
    }
    if (startSuggestion.year === endSuggestion.year) {
      return `${startMonth} ${startSuggestion.day} \u2013 ${endMonth} ${endSuggestion.day}, ${startSuggestion.year}`;
    }
    return `${startSuggestion.label} \u2013 ${endSuggestion.label}`;
  }
  const tzSuffix = ` (${timezone})`;
  const startCore = startSuggestion.label.endsWith(tzSuffix) ? startSuggestion.label.slice(0, -tzSuffix.length) : startSuggestion.label;
  const endCore = endSuggestion.label.endsWith(tzSuffix) ? endSuggestion.label.slice(0, -tzSuffix.length) : endSuggestion.label;
  const sameCalendarDay = startSuggestion.year === endSuggestion.year && startSuggestion.month === endSuggestion.month && startSuggestion.day === endSuggestion.day;
  if (sameCalendarDay && !hasWeekdayPrefix) {
    const startSep = startCore.indexOf(" - ");
    const endSep = endCore.indexOf(" - ");
    if (startSep !== -1 && endSep !== -1) {
      const datePart = startCore.slice(0, startSep);
      const startTimePart = startCore.slice(startSep + 3);
      const endTimePart = endCore.slice(endSep + 3);
      return `${datePart} - ${startTimePart} \u2013 ${endTimePart}${tzSuffix}`;
    }
  }
  return `${startCore} to ${endCore}${tzSuffix}`;
}
function buildDateRangeSuggestions(input, options = {}) {
  const normalizedInput = normalizeInput(input || "");
  if (!normalizedInput) return [];
  const parserOptions = resolveParserOptions({ ...options, includeDefaultOption: false });
  const { bounds, minComparable, maxComparable, maxOptions, mode, now, timezone } = parserOptions;
  const today = getCalendarDateInTimeZone(now, timezone);
  const presetBoundsList = resolveRangePresetBounds(normalizedInput, today, parserOptions.dayFavor);
  if (presetBoundsList.length > 0) {
    const presetResults = [];
    for (let idx = 0; idx < presetBoundsList.length; idx += 1) {
      const item = presetBoundsList[idx];
      if (!item) continue;
      const { startDate, endDate } = item;
      const startOptions = buildPointSuggestions(
        toDateValue(startDate.year, startDate.month, startDate.day),
        {
          ...parserOptions,
          minComparable: null,
          maxComparable: null,
          timeFavor: "start"
        }
      );
      const endOptions = buildPointSuggestions(
        toDateValue(endDate.year, endDate.month, endDate.day),
        {
          ...parserOptions,
          minComparable: null,
          maxComparable: null,
          timeFavor: "end"
        }
      );
      const startSuggestion = startOptions[0];
      const endSuggestion = endOptions[0];
      if (!startSuggestion || !endSuggestion) continue;
      const startComparable = suggestionComparableValue(startSuggestion);
      const endComparable = suggestionComparableValue(endSuggestion);
      if (Number.isNaN(startComparable) || Number.isNaN(endComparable) || startComparable > endComparable) {
        continue;
      }
      if (!isWithinBounds(startSuggestion, minComparable, maxComparable, bounds) || !isWithinBounds(endSuggestion, minComparable, maxComparable, bounds)) {
        continue;
      }
      presetResults.push({
        label: formatRangeLabel(startSuggestion, endSuggestion, timezone, mode),
        hint: formatRangeDurationHint(startSuggestion, endSuggestion, mode),
        startLabel: startSuggestion.label,
        endLabel: endSuggestion.label,
        startValue: startSuggestion.value,
        endValue: endSuggestion.value,
        score: startSuggestion.score + endSuggestion.score + 20 - idx * 2,
        timezone,
        mode
      });
    }
    return presetResults.slice(0, maxOptions);
  }
  const split = splitRangeInput(normalizedInput);
  if (!split) return [];
  let { leftInput, rightInput } = split;
  let sharedSourceTimezone = null;
  const rightTzMatch = rightInput.match(/\s\(([^()]+)\)$/);
  if (rightTzMatch?.[1] && !/\([^()]+\)$/.test(leftInput)) {
    const canonical = resolveCanonicalTimeZone(rightTzMatch[1], timezone);
    if (canonical) {
      sharedSourceTimezone = canonical;
      leftInput = `${leftInput} (${canonical})`;
    }
  }
  const unboundedOptions = {
    ...parserOptions,
    minComparable: null,
    maxComparable: null
  };
  const leftOptions = { ...unboundedOptions, timeFavor: (
    /** @type {const} */
    "start"
  ) };
  const rightOptions = { ...unboundedOptions, timeFavor: (
    /** @type {const} */
    "end"
  ) };
  const ranges = [];
  const seen = /* @__PURE__ */ new Set();
  const addRangePair = (startSuggestion, endSuggestion, scoreBonus = 10, swapped = false) => {
    const startComparable = suggestionComparableValue(startSuggestion);
    const endComparable = suggestionComparableValue(endSuggestion);
    if (Number.isNaN(startComparable) || Number.isNaN(endComparable) || startComparable > endComparable) {
      return false;
    }
    if (!isWithinBounds(startSuggestion, minComparable, maxComparable, bounds) || !isWithinBounds(endSuggestion, minComparable, maxComparable, bounds)) {
      return false;
    }
    const key = `${startSuggestion.value}::${endSuggestion.value}`;
    if (seen.has(key)) return true;
    seen.add(key);
    ranges.push({
      label: formatRangeLabel(startSuggestion, endSuggestion, timezone, mode),
      hint: formatRangeDurationHint(startSuggestion, endSuggestion, mode, swapped),
      startLabel: startSuggestion.label,
      endLabel: endSuggestion.label,
      startValue: startSuggestion.value,
      endValue: endSuggestion.value,
      score: startSuggestion.score + endSuggestion.score + scoreBonus,
      timezone,
      mode
    });
    return true;
  };
  const leftIsTimeOnly = isTimeOnlySegment(leftInput, leftOptions);
  const rightIsTimeOnly = isTimeOnlySegment(rightInput, rightOptions);
  if (rightIsTimeOnly && !leftIsTimeOnly) {
    const startSuggestions = buildPointSuggestions(leftInput, leftOptions);
    for (const startSuggestion of startSuggestions) {
      const anchorCal = sharedSourceTimezone && sharedSourceTimezone !== timezone ? getCalendarDateInTimeZone(new Date(startSuggestion.value), sharedSourceTimezone) : startSuggestion;
      const sameDayEnds = buildPointSuggestions(rightInput, {
        ...rightOptions,
        now: anchorDate(anchorCal.year, anchorCal.month, anchorCal.day, timezone)
      });
      let matchedSameDay = false;
      for (const endSuggestion of sameDayEnds) {
        if (addRangePair(startSuggestion, endSuggestion, 12)) matchedSameDay = true;
      }
      if (!matchedSameDay) {
        const nextDay = shiftDate(anchorCal, { days: 1 });
        const nextDayEnds = buildPointSuggestions(rightInput, {
          ...rightOptions,
          now: anchorDate(nextDay.year, nextDay.month, nextDay.day, timezone)
        });
        for (const endSuggestion of nextDayEnds) {
          addRangePair(startSuggestion, endSuggestion, 10);
        }
      }
    }
  } else if (leftIsTimeOnly && !rightIsTimeOnly) {
    const endSuggestions = buildPointSuggestions(rightInput, rightOptions);
    for (const endSuggestion of endSuggestions) {
      const sameDayStarts = buildPointSuggestions(leftInput, {
        ...leftOptions,
        now: anchorDate(endSuggestion.year, endSuggestion.month, endSuggestion.day, timezone)
      });
      for (const startSuggestion of sameDayStarts) {
        addRangePair(startSuggestion, endSuggestion, 12);
      }
    }
  } else if (leftIsTimeOnly && rightIsTimeOnly) {
    const startSuggestions = buildPointSuggestions(leftInput, leftOptions);
    const endSuggestions = buildPointSuggestions(rightInput, rightOptions);
    let matchedSameDay = false;
    for (const startSuggestion of startSuggestions) {
      for (const endSuggestion of endSuggestions) {
        if (addRangePair(startSuggestion, endSuggestion, 10)) matchedSameDay = true;
      }
    }
    if (!matchedSameDay) {
      for (const startSuggestion of startSuggestions) {
        const nextDay = shiftDate(startSuggestion, { days: 1 });
        const nextDayEnds = buildPointSuggestions(rightInput, {
          ...rightOptions,
          now: anchorDate(nextDay.year, nextDay.month, nextDay.day, timezone)
        });
        for (const endSuggestion of nextDayEnds) {
          addRangePair(startSuggestion, endSuggestion, 8);
        }
      }
    }
  } else {
    let startSuggestions = buildPointSuggestions(leftInput, leftOptions);
    let endSuggestions = buildPointSuggestions(rightInput, rightOptions);
    if (startSuggestions.length > 0 && endSuggestions.length === 0) {
      const recoveredEnds = [];
      for (const startSuggestion of startSuggestions) {
        if (startSuggestion.inferredYear) continue;
        recoveredEnds.push(
          ...buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(startSuggestion.year, startSuggestion.month, 1, timezone)
          }),
          ...buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(startSuggestion.year + 1, 1, 1, timezone)
          })
        );
      }
      endSuggestions = recoveredEnds;
    } else if (endSuggestions.length > 0 && startSuggestions.length === 0) {
      const recoveredStarts = [];
      for (const endSuggestion of endSuggestions) {
        if (endSuggestion.inferredYear) continue;
        recoveredStarts.push(
          ...buildPointSuggestions(leftInput, {
            ...leftOptions,
            now: anchorDate(endSuggestion.year, endSuggestion.month, 1, timezone)
          }),
          ...buildPointSuggestions(leftInput, {
            ...leftOptions,
            now: anchorDate(endSuggestion.year - 1, 1, 1, timezone)
          })
        );
      }
      startSuggestions = recoveredStarts;
    }
    if (!startSuggestions.length || !endSuggestions.length) return [];
    const leftIsBareDay = isBareDaySegment(startSuggestions);
    const rightIsBareDay = isBareDaySegment(endSuggestions);
    if (rightIsBareDay && !leftIsBareDay) {
      for (const startSuggestion of startSuggestions) {
        if (startSuggestion.inferredMonth) continue;
        const contextualEnds = buildPointSuggestions(rightInput, {
          ...rightOptions,
          now: anchorDate(startSuggestion.year, startSuggestion.month, 1, timezone)
        });
        let matchedSameMonth = false;
        for (const endSuggestion of contextualEnds) {
          if (startSuggestion.inferredYear && !endSuggestion.inferredYear) {
            const reanchoredStarts = buildPointSuggestions(leftInput, {
              ...leftOptions,
              now: anchorDate(endSuggestion.year, 1, 1, timezone)
            });
            for (const reanchoredStart of reanchoredStarts) {
              if (addRangePair(reanchoredStart, endSuggestion, 14)) matchedSameMonth = true;
            }
          } else if (addRangePair(startSuggestion, endSuggestion, 14)) {
            matchedSameMonth = true;
          }
        }
        if (!matchedSameMonth && contextualEnds.length > 0) {
          const nextMonth = shiftDate(
            { year: startSuggestion.year, month: startSuggestion.month, day: 1 },
            { months: 1 }
          );
          const nextMonthEnds = buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(nextMonth.year, nextMonth.month, 1, timezone)
          });
          for (const endSuggestion of nextMonthEnds) {
            if (startSuggestion.inferredYear && !endSuggestion.inferredYear) {
              const reanchoredStarts = buildPointSuggestions(leftInput, {
                ...leftOptions,
                now: anchorDate(endSuggestion.year, 1, 1, timezone)
              });
              for (const reanchoredStart of reanchoredStarts) {
                addRangePair(reanchoredStart, endSuggestion, 10);
              }
            } else {
              addRangePair(startSuggestion, endSuggestion, 10);
            }
          }
        }
      }
    } else if (leftIsBareDay && !rightIsBareDay) {
      for (const endSuggestion of endSuggestions) {
        if (endSuggestion.inferredMonth) continue;
        const contextualStarts = buildPointSuggestions(leftInput, {
          ...leftOptions,
          now: anchorDate(endSuggestion.year, endSuggestion.month, 1, timezone)
        });
        for (const startSuggestion of contextualStarts) {
          addRangePair(startSuggestion, endSuggestion, 14);
        }
      }
    } else {
      for (const startSuggestion of startSuggestions) {
        for (const endSuggestion of endSuggestions) {
          if (isCalendarMonthDayWithoutYear(startSuggestion) && !endSuggestion.inferredYear) {
            const sameYearStarts = buildPointSuggestions(leftInput, {
              ...leftOptions,
              now: anchorDate(endSuggestion.year, 1, 1, timezone)
            });
            let matchedSharedYear = false;
            for (const reanchoredStart of sameYearStarts) {
              if (addRangePair(reanchoredStart, endSuggestion, 16)) matchedSharedYear = true;
            }
            if (!matchedSharedYear) {
              const priorYearStarts = buildPointSuggestions(leftInput, {
                ...leftOptions,
                now: anchorDate(endSuggestion.year - 1, 1, 1, timezone)
              });
              for (const reanchoredStart of priorYearStarts) {
                addRangePair(reanchoredStart, endSuggestion, 14);
              }
            }
            addRangePair(startSuggestion, endSuggestion, 10);
            continue;
          }
          if (!startSuggestion.inferredYear && isCalendarMonthDayWithoutYear(endSuggestion)) {
            const sameYearEnds = buildPointSuggestions(rightInput, {
              ...rightOptions,
              now: anchorDate(startSuggestion.year, 1, 1, timezone)
            });
            let matchedSharedYear = false;
            for (const reanchoredEnd of sameYearEnds) {
              if (addRangePair(startSuggestion, reanchoredEnd, 16)) matchedSharedYear = true;
            }
            if (!matchedSharedYear) {
              const nextYearEnds = buildPointSuggestions(rightInput, {
                ...rightOptions,
                now: anchorDate(startSuggestion.year + 1, 1, 1, timezone)
              });
              for (const reanchoredEnd of nextYearEnds) {
                addRangePair(startSuggestion, reanchoredEnd, 14);
              }
            }
            continue;
          }
          addRangePair(startSuggestion, endSuggestion, 10);
        }
      }
      if (ranges.length === 0) {
        for (const startSuggestion of startSuggestions) {
          if (!endSuggestions.some(isCalendarMonthDayWithoutYear)) continue;
          const rolledEnds = buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(startSuggestion.year + 1, 1, 1, timezone)
          });
          for (const rolledEnd of rolledEnds) {
            addRangePair(startSuggestion, rolledEnd, 10);
          }
        }
      }
      const primaryStart = startSuggestions[0];
      const primaryEnd = endSuggestions[0];
      const sameMonthReversed = Boolean(
        primaryStart && primaryEnd && primaryStart.year === primaryEnd.year && primaryStart.month === primaryEnd.month && primaryStart.day > primaryEnd.day
      );
      if (ranges.length === 0 || sameMonthReversed) {
        const swappedStarts = buildPointSuggestions(rightInput, leftOptions);
        const swappedEnds = buildPointSuggestions(leftInput, rightOptions);
        const swapBonus = sameMonthReversed ? 14 : -5;
        for (const swappedStart of swappedStarts) {
          for (const swappedEnd of swappedEnds) {
            if (sameMonthReversed && (swappedStart.year !== swappedEnd.year || swappedStart.month !== swappedEnd.month)) {
              continue;
            }
            addRangePair(swappedStart, swappedEnd, swapBonus, true);
          }
        }
      }
    }
  }
  ranges.sort(
    (a, b) => b.score - a.score || a.startValue.localeCompare(b.startValue) || a.endValue.localeCompare(b.endValue) || a.label.localeCompare(b.label)
  );
  return ranges.slice(0, maxOptions);
}
function isoToDisplayLabel(value, options = {}) {
  if (!value) return "";
  const mode = options.mode || "date";
  const timezone = options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const allowSeconds = Boolean(options.allowSeconds);
  const allowMilliseconds = Boolean(options.allowMilliseconds);
  try {
    if (mode === "date") {
      const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (!match) return "";
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      if (!isValidDate(year, month, day)) return "";
      const parts2 = {
        year,
        month,
        day,
        hour: 0,
        minute: 0,
        second: 0,
        millisecond: 0,
        timezone,
        mode
      };
      if (options.labelFormatter) return options.labelFormatter(parts2);
      return toDateLabel(year, month, day);
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const zonedParts = getZonedParts2(date.getTime(), timezone);
    const ms = date.getUTCMilliseconds();
    const parts = {
      year: zonedParts.year,
      month: zonedParts.month,
      day: zonedParts.day,
      hour: zonedParts.hour,
      minute: zonedParts.minute,
      second: zonedParts.second,
      millisecond: ms,
      timezone,
      mode
    };
    if (options.labelFormatter) return options.labelFormatter(parts);
    const dateStr = toDateLabel(zonedParts.year, zonedParts.month, zonedParts.day);
    const includeSeconds = (allowSeconds || allowMilliseconds) && (zonedParts.second !== 0 || ms !== 0);
    const includeMs = allowMilliseconds && ms !== 0;
    const timeStr = toTimeLabel(
      zonedParts.hour,
      zonedParts.minute,
      zonedParts.second,
      ms,
      includeSeconds,
      includeMs
    );
    return `${dateStr} - ${timeStr} (${timezone})`;
  } catch (_error) {
    return "";
  }
}
function validateDateInput(input, options = {}) {
  const normalizedInput = normalizeInput(input || "");
  const isEmpty = normalizedInput.length === 0;
  if (isEmpty) {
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
    resolveParserOptions({
      mode: options.mode,
      timeFavor: options.timeFavor,
      dayFavor: options.dayFavor,
      timezone: options.timezone,
      now: options.now,
      locale: options.locale,
      dateOrder: options.dateOrder,
      allowSeconds: options.allowSeconds,
      allowMilliseconds: options.allowMilliseconds,
      minValue: options.minValue,
      maxValue: options.maxValue,
      bounds: options.bounds,
      maxOptions: options.maxOptions,
      includeDefaultOption: false
    })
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
var defaultTranslations = {
  searchPlaceholder: 'Try "Mar 6", "tomorrow", "next Friday"',
  noOptionsFound: "No dates found",
  clearValue: "Clear date",
  tabSelectHint: "Tab"
};
var Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [dir, setDir] = useState5(
    /** @type {string|null} */
    null
  );
  useEffect4(() => {
    if (rootElementRef?.current && target && typeof window !== "undefined") {
      const rootDir = window.getComputedStyle(rootElementRef.current).direction;
      const parentDir = window.getComputedStyle(target).direction;
      if (rootDir !== parentDir) {
        setDir(rootDir);
      } else {
        setDir(null);
      }
    }
  }, [rootElementRef, target]);
  if (!target) return null;
  const wrappedChildren = dir ? /* @__PURE__ */ jsx4("div", { dir: (
    /** @type {"auto" | "rtl" | "ltr"} */
    dir
  ), style: { direction: dir }, children }) : children;
  return createPortal(wrappedChildren, target);
};
var dropdownPopperModifiers = [
  {
    name: "flip",
    enabled: true
  },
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
  },
  {
    name: "eventListeners",
    enabled: true,
    options: {
      scroll: true,
      resize: true
    }
  }
];
var calendarPopperModifiers = [
  {
    name: "flip",
    enabled: true
  },
  {
    name: "offset",
    options: {
      offset: [0, 4]
    }
  },
  {
    name: "eventListeners",
    enabled: true,
    options: {
      scroll: true,
      resize: true
    }
  }
];
function renderChevronIcon(isOpen) {
  return /* @__PURE__ */ jsx4(
    "svg",
    {
      className: `PreactDatefield-chevron ${isOpen ? "PreactDatefield-chevron--open" : ""}`,
      viewBox: "0 0 24 24",
      width: "24",
      height: "24",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsx4("path", { d: "M7 10l5 5 5-5z" })
    }
  );
}
function renderCalendarIcon() {
  return /* @__PURE__ */ jsx4(
    "svg",
    {
      className: "PreactDatefield-calendarIcon",
      viewBox: "0 0 24 24",
      width: "18",
      height: "18",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsx4("path", { d: "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z" })
    }
  );
}
function suggestionsToOptions(suggestions, labelFormatter) {
  return suggestions.map((s) => ({
    label: labelFormatter ? labelFormatter(s) : s.label,
    hint: s.hint,
    value: s.value
  }));
}
var PreactDatefield = ({
  id: idProp,
  name,
  className = "",
  value,
  onChange,
  onBlur: onBlurProp,
  mode = "date",
  timeFavor,
  favor,
  dayFavor = "past",
  timezone: timezoneProp,
  dateOrder = "auto",
  locale: localeProp,
  allowSeconds = false,
  allowMilliseconds = false,
  minValue,
  maxValue,
  bounds = "inclusive",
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
    timeFavor === "end" || timeFavor == null && favor === "end" ? "end" : "start"
  );
  const autoId = useId2();
  const id = idProp || autoId;
  const [inputValue, setInputValue] = useState5("");
  const [getIsDropdownOpen, setIsDropdownOpen] = useLive(false);
  const [getIsCalendarOpen, setIsCalendarOpen] = useLive(false);
  const [getIsFocused, setIsFocused] = useLive(false);
  const [hasUserNavigated, setHasUserNavigated] = useState5(false);
  const [announcement, setAnnouncement] = useState5("");
  const optionsListboxRef = useRef5(
    /** @type {OptionsListboxRef | null} */
    null
  );
  const [activeDescendantValue, setActiveDescendantValue] = useState5("");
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
  const dropdownClosedExplicitlyRef = useRef5(false);
  const readonlyResetTimeoutRef = useRef5(
    /** @type {ReturnType<typeof setTimeout> | null} */
    null
  );
  const [getTrayLabel, setTrayLabel] = useLive(trayLabelProp);
  const previousValidValueRef = useRef5(value || "");
  const lastCommittedRef = useRef5({ value: value || "", label: "" });
  useEffect4(() => {
    previousValidValueRef.current = value || "";
    if (!value) {
      lastCommittedRef.current = { value: "", label: "" };
    }
  }, [value]);
  const [getIsTrayOpen, setIsTrayOpen] = useLive(false);
  const trayClosedExplicitlyRef = useRef5(false);
  const [isMobileScreen, setIsMobileScreen] = useState5(() => {
    if (tray === "auto" && typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia(`(max-width: ${trayBreakpoint})`).matches;
    }
    return false;
  });
  const [trayActiveInputValue, setTrayActiveInputValue] = useState5("");
  useEffect4(() => {
    if (tray === "auto" && typeof window !== "undefined" && typeof window.matchMedia === "function") {
      const mediaQuery = window.matchMedia(`(max-width: ${trayBreakpoint})`);
      setIsMobileScreen(mediaQuery.matches);
      const handleChange = (e) => setIsMobileScreen(e.matches);
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [tray, trayBreakpoint]);
  const shouldUseTray = tray === true || tray === "auto" && isMobileScreen;
  const activeInputValue = getIsTrayOpen() ? trayActiveInputValue : inputValue;
  const displayLabel = useMemo4(
    () => isoToDisplayLabel(value, { mode, timezone, allowSeconds, allowMilliseconds, labelFormatter }),
    [value, mode, timezone, allowSeconds, allowMilliseconds, labelFormatter]
  );
  const parserOptions = useMemo4(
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
      bounds,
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
      bounds,
      maxSuggestions
    ]
  );
  const defaultSearchPlaceholder = mode === "datetime" ? 'Try "Mar 6 5pm", "tomorrow 9am", "6:30pm"' : 'Try "Mar 6", "tomorrow", "next Friday"';
  const effectivePlaceholder = placeholder || defaultSearchPlaceholder;
  const suggestions = useMemo4(
    () => buildDateSuggestions(activeInputValue, parserOptions),
    [activeInputValue, parserOptions]
  );
  const filteredOptions = useMemo4(
    () => suggestionsToOptions(suggestions, labelFormatter),
    [suggestions, labelFormatter]
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = useMemo4(() => {
    if (shouldUseTray || !getIsFocused() || !hasEditedInput) return "";
    return getDateGhostCompletion(inputValue);
  }, [shouldUseTray, getIsFocused, hasEditedInput, inputValue]);
  const listboxTranslations = useMemo4(() => {
    const base = { ...defaultTranslations, searchPlaceholder: effectivePlaceholder };
    if (suggestions.length > 0 || !activeInputValue.trim()) {
      return base;
    }
    const validation = validateDateInput(activeInputValue, parserOptions);
    if (validation.message) {
      return { ...base, noOptionsFound: validation.message };
    }
    return base;
  }, [effectivePlaceholder, suggestions.length, activeInputValue, parserOptions]);
  const computeEffectiveTrayLabel = useCallback5(() => {
    if (trayLabelProp) return trayLabelProp;
    if (typeof document === "undefined" || !inputRef.current) return "";
    const inputElement = inputRef.current;
    const ariaLabelledBy = inputElement.getAttribute("aria-labelledby");
    if (ariaLabelledBy) {
      const labelElement = document.getElementById(ariaLabelledBy);
      if (labelElement) return labelElement.textContent?.trim() || "";
    }
    const ariaLabel = inputElement.getAttribute("aria-label");
    if (ariaLabel) return ariaLabel.trim();
    if (inputElement.id) {
      const labelElement = document.querySelector(`label[for="${inputElement.id}"]`);
      if (labelElement) return labelElement.textContent?.trim() || "";
    }
    const wrappingLabel = inputElement.closest("label");
    if (wrappingLabel) return wrappingLabel.textContent?.trim() || "";
    const title = inputElement.getAttribute("title");
    if (title) return title.trim();
    return "";
  }, [trayLabelProp]);
  useLayoutEffect(() => {
    setTrayLabel(computeEffectiveTrayLabel());
  }, [setTrayLabel, computeEffectiveTrayLabel]);
  const isListOpen = shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen();
  const handleActiveDescendantChange = useCallback5(
    /** @param {string} val */
    (val) => setActiveDescendantValue(val),
    []
  );
  const closeDropdown = useCallback5(
    (closedExplicitly = false) => {
      setIsDropdownOpen(false);
      setHasUserNavigated(false);
      if (dropdownPopperRef.current) {
        dropdownPopperRef.current.style.display = "none";
      }
      if (closedExplicitly) {
        dropdownClosedExplicitlyRef.current = true;
      }
      optionsListboxRef.current?.clearActiveDescendant();
    },
    [setIsDropdownOpen]
  );
  useLayoutEffect(() => {
    if (getIsDropdownOpen() && !shouldUseTray && rootElementRef.current && dropdownPopperRef.current) {
      const computedDir = window.getComputedStyle(rootElementRef.current).direction;
      const placement = computedDir === "rtl" ? "bottom-end" : "bottom-start";
      const popperInstance = createPopper(rootElementRef.current, dropdownPopperRef.current, {
        placement,
        // @ts-ignore
        modifiers: dropdownPopperModifiers
      });
      dropdownPopperRef.current.style.display = "block";
      return () => popperInstance.destroy();
    }
    if (shouldUseTray && dropdownPopperRef.current) {
      dropdownPopperRef.current.style.display = "none";
    }
  }, [getIsDropdownOpen, shouldUseTray]);
  useLayoutEffect(() => {
    if (!getIsCalendarOpen() || !CalendarComponent) return;
    let popperInstance = null;
    if (!shouldUseTray && rootElementRef.current && calendarPopperRef.current) {
      const computedDir = window.getComputedStyle(rootElementRef.current).direction;
      const placement = computedDir === "rtl" ? "bottom-end" : "bottom-start";
      popperInstance = createPopper(rootElementRef.current, calendarPopperRef.current, {
        placement,
        // @ts-ignore
        modifiers: calendarPopperModifiers
      });
    }
    const handleOutsideInteraction = (e) => {
      const target = (
        /** @type {Node | null} */
        e.target
      );
      if (!target) return;
      if (rootElementRef.current?.contains(target) || calendarPopperRef.current?.contains(target)) {
        return;
      }
      setIsCalendarOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideInteraction);
    document.addEventListener("focusin", handleOutsideInteraction);
    return () => {
      document.removeEventListener("mousedown", handleOutsideInteraction);
      document.removeEventListener("focusin", handleOutsideInteraction);
      popperInstance?.destroy();
    };
  }, [getIsCalendarOpen, CalendarComponent, shouldUseTray, setIsCalendarOpen]);
  const handleOptionSelect = useCallback5(
    /** @param {string} selectedValue */
    (selectedValue) => {
      const match = suggestions.find((s) => s.value === selectedValue);
      const canonicalLabel = isoToDisplayLabel(selectedValue, {
        mode,
        timezone,
        allowSeconds,
        allowMilliseconds,
        labelFormatter
      }) || (match ? labelFormatter ? labelFormatter(match) : match.label : selectedValue);
      previousValidValueRef.current = selectedValue;
      lastCommittedRef.current = { value: selectedValue, label: canonicalLabel };
      setInputValue(canonicalLabel);
      if (inputRef.current) {
        inputRef.current.value = canonicalLabel;
        inputRef.current.setCustomValidity("");
      }
      setAnnouncement(`Selected ${canonicalLabel}`);
      onChange(selectedValue);
      closeDropdown();
    },
    [
      onChange,
      suggestions,
      mode,
      timezone,
      allowSeconds,
      allowMilliseconds,
      labelFormatter,
      closeDropdown
    ]
  );
  const virtualKeyboardExplicitlyClosedRef = useRef5(null);
  const virtualKeyboardDismissSubscription = useRef5(
    /** @type {function | null} */
    null
  );
  useEffect4(() => {
    return () => {
      virtualKeyboardDismissSubscription.current?.();
      virtualKeyboardDismissSubscription.current = null;
      if (readonlyResetTimeoutRef.current) {
        clearTimeout(readonlyResetTimeoutRef.current);
        readonlyResetTimeoutRef.current = null;
      }
    };
  }, []);
  const focusInputWithVirtualKeyboardGuard = useCallback5(
    /**
     * @param {Object} params
     * @param {HTMLInputElement | null} params.input
     * @param {boolean} [params.shouldPreventKeyboardReopen]
     * @param {boolean} [params.forceOpenKeyboard]
     */
    (params) => {
      const { input, shouldPreventKeyboardReopen = false, forceOpenKeyboard = false } = params;
      if (!input) return;
      const shouldTemporarilyDisableInput = shouldPreventKeyboardReopen && !forceOpenKeyboard;
      if (shouldTemporarilyDisableInput) {
        input.setAttribute("readonly", "readonly");
      }
      input.focus();
      if (shouldTemporarilyDisableInput) {
        if (readonlyResetTimeoutRef.current) {
          clearTimeout(readonlyResetTimeoutRef.current);
        }
        readonlyResetTimeoutRef.current = setTimeout(() => {
          input.removeAttribute("readonly");
          readonlyResetTimeoutRef.current = null;
        }, 10);
      }
    },
    []
  );
  const focusInput = useCallback5(
    (forceOpenKeyboard = false) => {
      focusInputWithVirtualKeyboardGuard({
        input: inputRef.current,
        shouldPreventKeyboardReopen: getIsFocused() && virtualKeyboardExplicitlyClosedRef.current === true,
        forceOpenKeyboard
      });
    },
    [getIsFocused, focusInputWithVirtualKeyboardGuard]
  );
  const openTray = useCallback5(() => {
    if (!shouldUseTray) return;
    setTrayActiveInputValue(displayLabel);
    setIsTrayOpen(true);
    setIsDropdownOpen(false);
    trayClosedExplicitlyRef.current = false;
  }, [shouldUseTray, displayLabel, setIsDropdownOpen, setIsTrayOpen]);
  const closeTray = useCallback5(() => {
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    trayClosedExplicitlyRef.current = true;
    focusInput(true);
  }, [setIsTrayOpen, focusInput]);
  const handleInputChange = useCallback5(
    /** @param {import('preact/compat').ChangeEvent<HTMLInputElement>} e */
    (e) => {
      if (shouldUseTray) {
        e.preventDefault();
        openTray();
        return;
      }
      lastCommittedRef.current = { value: "", label: "" };
      setHasUserNavigated(false);
      setInputValue(e.currentTarget.value);
      dropdownClosedExplicitlyRef.current = false;
      setIsDropdownOpen(true);
    },
    [setIsDropdownOpen, shouldUseTray, openTray]
  );
  const acceptGhostCompletion = useCallback5(() => {
    if (!ghostTail) return false;
    const nextValue = inputValue + ghostTail;
    lastCommittedRef.current = { value: "", label: "" };
    setHasUserNavigated(false);
    setInputValue(nextValue);
    if (inputRef.current) {
      inputRef.current.value = nextValue;
      const end = nextValue.length;
      inputRef.current.setSelectionRange(end, end);
    }
    dropdownClosedExplicitlyRef.current = false;
    setIsDropdownOpen(true);
    return true;
  }, [ghostTail, inputValue, setIsDropdownOpen]);
  const handleTrayInputChange = useCallback5(
    /** @param {string} val */
    (val) => setTrayActiveInputValue(val),
    []
  );
  const handleInputFocus = useCallback5(() => {
    setIsFocused(true);
    setHasUserNavigated(false);
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    if (getIsCalendarOpen()) {
      setIsCalendarOpen(false);
    }
    if (shouldUseTray) {
      if (!trayClosedExplicitlyRef.current) openTray();
      trayClosedExplicitlyRef.current = false;
    } else {
      if (value && inputRef.current) {
        inputRef.current.select();
      }
      setIsDropdownOpen(true);
      dropdownClosedExplicitlyRef.current = false;
      if (!virtualKeyboardDismissSubscription.current) {
        virtualKeyboardDismissSubscription.current = subscribeToVirtualKeyboard({
          visibleCallback(isVisible) {
            virtualKeyboardExplicitlyClosedRef.current = !isVisible;
          }
        });
      }
    }
  }, [
    setIsFocused,
    getIsCalendarOpen,
    setIsCalendarOpen,
    setIsDropdownOpen,
    openTray,
    shouldUseTray,
    value
  ]);
  const handleInputBlur = useCallback5(() => {
    if (getIsTrayOpen() || getIsCalendarOpen()) return;
    setIsFocused(false);
    closeDropdown();
    dropdownClosedExplicitlyRef.current = false;
    const text = inputRef.current?.value?.trim() || "";
    const input = inputRef.current;
    if (!text) {
      previousValidValueRef.current = "";
      lastCommittedRef.current = { value: "", label: "" };
      if (value !== "") onChange("");
      if (input) {
        input.setCustomValidity(required ? "Please select a date" : "");
      }
      setInputValue("");
    } else if (text === displayLabel || lastCommittedRef.current.value && text === lastCommittedRef.current.label) {
      if (input) input.setCustomValidity("");
    } else {
      const validation = validateDateInput(text, parserOptions);
      const best = validation.suggestions[0];
      if (best) {
        const bestLabel = isoToDisplayLabel(best.value, {
          mode,
          timezone,
          allowSeconds,
          allowMilliseconds,
          labelFormatter
        }) || (labelFormatter ? labelFormatter(best) : best.label);
        previousValidValueRef.current = best.value;
        lastCommittedRef.current = { value: best.value, label: bestLabel };
        if (best.value !== value) {
          onChange(best.value);
        }
        setInputValue(bestLabel);
        if (input) input.setCustomValidity("");
        setAnnouncement(`Selected ${bestLabel}`);
      } else {
        if (previousValidValueRef.current) {
          const prevLabel = isoToDisplayLabel(previousValidValueRef.current, {
            mode,
            timezone,
            allowSeconds,
            allowMilliseconds,
            labelFormatter
          });
          setInputValue(prevLabel);
          if (input) input.setCustomValidity("");
        } else {
          setInputValue("");
          if (value !== "") onChange("");
          if (input) {
            input.setCustomValidity(
              required ? validation.message || "Please enter a valid date" : ""
            );
          }
        }
      }
    }
    setAnnouncement("");
    if (!shouldUseTray) {
      virtualKeyboardDismissSubscription.current?.();
      virtualKeyboardDismissSubscription.current = null;
      virtualKeyboardExplicitlyClosedRef.current = null;
    }
    if (onBlurProp && inputRef.current) {
      onBlurProp(new FocusEvent("blur"));
    }
  }, [
    getIsTrayOpen,
    getIsCalendarOpen,
    setIsFocused,
    closeDropdown,
    shouldUseTray,
    value,
    onChange,
    required,
    displayLabel,
    parserOptions,
    labelFormatter,
    mode,
    timezone,
    allowSeconds,
    allowMilliseconds,
    onBlurProp
  ]);
  const handleTrayKeyDown = useCallback5(
    /** @param {import('preact/compat').KeyboardEvent<HTMLInputElement>} e */
    (e) => {
      if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        optionsListboxRef.current?.selectActive();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = optionsListboxRef.current?.selectActive();
        if (!selected && !trayActiveInputValue.trim()) {
          previousValidValueRef.current = "";
          lastCommittedRef.current = { value: "", label: "" };
          setInputValue("");
          if (value !== "") onChange("");
          closeTray();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        optionsListboxRef.current?.navigateDown();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        optionsListboxRef.current?.navigateUp();
      } else if (e.key === "Home" && (e.ctrlKey || !trayActiveInputValue)) {
        e.preventDefault();
        optionsListboxRef.current?.navigateToFirst();
      } else if (e.key === "End" && (e.ctrlKey || !trayActiveInputValue)) {
        e.preventDefault();
        optionsListboxRef.current?.navigateToLast();
      } else if (e.key === "PageDown") {
        e.preventDefault();
        optionsListboxRef.current?.navigatePageDown();
      } else if (e.key === "PageUp") {
        e.preventDefault();
        optionsListboxRef.current?.navigatePageUp();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeTray();
      }
    },
    [trayActiveInputValue, value, onChange, closeTray]
  );
  const handleKeyDown = useCallback5(
    /** @param {import('preact/compat').KeyboardEvent<HTMLInputElement>} e */
    (e) => {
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
      } else if (e.key === "Enter") {
        if (getIsDropdownOpen()) {
          e.preventDefault();
          optionsListboxRef.current?.selectActive();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setIsDropdownOpen(true);
        setHasUserNavigated(true);
        dropdownClosedExplicitlyRef.current = false;
        optionsListboxRef.current?.navigateDown();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIsDropdownOpen(true);
        setHasUserNavigated(true);
        dropdownClosedExplicitlyRef.current = false;
        optionsListboxRef.current?.navigateUp();
      } else if (e.key === "Escape") {
        setInputValue(displayLabel);
        closeDropdown(true);
      } else if (e.key === "Home" && (e.ctrlKey || !inputValue) && getIsDropdownOpen()) {
        e.preventDefault();
        setHasUserNavigated(true);
        optionsListboxRef.current?.navigateToFirst();
      } else if (e.key === "End" && (e.ctrlKey || !inputValue) && getIsDropdownOpen()) {
        e.preventDefault();
        setHasUserNavigated(true);
        optionsListboxRef.current?.navigateToLast();
      } else if (e.key === "PageDown") {
        e.preventDefault();
        setIsDropdownOpen(true);
        setHasUserNavigated(true);
        dropdownClosedExplicitlyRef.current = false;
        optionsListboxRef.current?.navigatePageDown();
      } else if (e.key === "PageUp") {
        e.preventDefault();
        setIsDropdownOpen(true);
        setHasUserNavigated(true);
        dropdownClosedExplicitlyRef.current = false;
        optionsListboxRef.current?.navigatePageUp();
      }
    },
    [
      ghostTail,
      acceptGhostCompletion,
      hasEditedInput,
      hasUserNavigated,
      suggestions.length,
      inputValue,
      displayLabel,
      getIsDropdownOpen,
      setIsDropdownOpen,
      closeDropdown
    ]
  );
  const closeCalendar = useCallback5(
    (restoreFocus = true) => {
      setIsCalendarOpen(false);
      if (restoreFocus && !shouldUseTray && inputRef.current) {
        suppressFocusOpenRef.current = true;
        inputRef.current.focus();
      }
    },
    [setIsCalendarOpen, shouldUseTray]
  );
  const handleOpenCalendarFromTray = useCallback5(() => {
    if (disabled || !CalendarComponent) return;
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    setIsCalendarOpen(true);
  }, [disabled, CalendarComponent, setIsTrayOpen, setIsCalendarOpen]);
  const handleCalendarToggle = useCallback5(
    /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
    (e) => {
      e.stopPropagation();
      if (disabled || !CalendarComponent) return;
      if (getIsCalendarOpen()) {
        closeCalendar(true);
      } else {
        closeDropdown();
        if (getIsTrayOpen()) setIsTrayOpen(false);
        setIsCalendarOpen(true);
      }
    },
    [
      disabled,
      CalendarComponent,
      getIsCalendarOpen,
      closeCalendar,
      closeDropdown,
      getIsTrayOpen,
      setIsTrayOpen,
      setIsCalendarOpen
    ]
  );
  const handleCalendarSelect = useCallback5(
    /** @param {string} nextValue */
    (nextValue) => {
      const canonicalLabel = isoToDisplayLabel(nextValue, {
        mode,
        timezone,
        allowSeconds,
        allowMilliseconds,
        labelFormatter
      }) || nextValue;
      previousValidValueRef.current = nextValue;
      lastCommittedRef.current = { value: nextValue, label: canonicalLabel };
      setInputValue(canonicalLabel);
      if (inputRef.current) {
        inputRef.current.value = canonicalLabel;
        inputRef.current.setCustomValidity("");
      }
      setAnnouncement(`Selected ${canonicalLabel}`);
      onChange(nextValue);
    },
    [mode, timezone, allowSeconds, allowMilliseconds, labelFormatter, onChange]
  );
  const handleChevronClick = useCallback5(
    /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
    (e) => {
      e.stopPropagation();
      if (disabled) return;
      if (getIsCalendarOpen()) setIsCalendarOpen(false);
      if (shouldUseTray) {
        if (getIsTrayOpen()) closeTray();
        else openTray();
        return;
      }
      if (getIsDropdownOpen()) {
        closeDropdown(true);
      } else {
        if (inputRef.current && document.activeElement !== inputRef.current) {
          focusInput(true);
        }
        setIsDropdownOpen(true);
        dropdownClosedExplicitlyRef.current = false;
      }
    },
    [
      disabled,
      getIsCalendarOpen,
      setIsCalendarOpen,
      shouldUseTray,
      getIsTrayOpen,
      closeTray,
      openTray,
      getIsDropdownOpen,
      closeDropdown,
      focusInput,
      setIsDropdownOpen
    ]
  );
  const handleClearValue = useCallback5(
    /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
    (e) => {
      e.stopPropagation();
      previousValidValueRef.current = "";
      lastCommittedRef.current = { value: "", label: "" };
      setInputValue("");
      onChange("");
      setAnnouncement("Date cleared");
      if (inputRef.current) {
        inputRef.current.setCustomValidity(required ? "Please select a date" : "");
      }
    },
    [onChange, required]
  );
  const handleClearMouseDown = useCallback5(
    /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
    (e) => {
      e.preventDefault();
    },
    []
  );
  const handleRootElementClick = useCallback5(() => {
    if (disabled) return;
    if (getIsCalendarOpen()) setIsCalendarOpen(false);
    if (shouldUseTray) {
      openTray();
    } else {
      if (inputRef.current && document.activeElement !== inputRef.current) {
        focusInput(true);
      }
      setIsDropdownOpen(true);
      dropdownClosedExplicitlyRef.current = false;
    }
  }, [
    disabled,
    getIsCalendarOpen,
    setIsCalendarOpen,
    shouldUseTray,
    openTray,
    focusInput,
    setIsDropdownOpen
  ]);
  useEffect4(() => {
    if (!getIsFocused()) {
      setInputValue(displayLabel);
    }
  }, [displayLabel, getIsFocused]);
  const setDropdownRef = useCallback5(
    /** @param {HTMLUListElement | null} el */
    (el) => {
      dropdownPopperRef.current = el;
    },
    []
  );
  const optionsListbox = /* @__PURE__ */ jsx4(
    OptionsListbox_default,
    {
      ref: optionsListboxRef,
      id,
      filteredOptions,
      selectedValue: value || "",
      onOptionSelect: handleOptionSelect,
      onActiveDescendantChange: handleActiveDescendantChange,
      onClose: shouldUseTray ? closeTray : closeDropdown,
      translations: listboxTranslations,
      theme,
      isOpen: isListOpen,
      shouldUseTray,
      showTabHint: hasEditedInput || hasUserNavigated,
      setDropdownRef
    }
  );
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      className: [
        className,
        "PreactDatefield",
        disabled ? "PreactDatefield--disabled" : "",
        `PreactDatefield--${theme}`
      ].filter(Boolean).join(" "),
      "aria-disabled": disabled,
      onClick: handleRootElementClick,
      id: `${id}-root`,
      ref: rootElementRef,
      ...rootElementProps,
      children: [
        /* @__PURE__ */ jsx4("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: getIsFocused() ? announcement : "" }),
        /* @__PURE__ */ jsxs4(
          "div",
          {
            className: `PreactDatefield-field ${disabled ? "PreactDatefield-field--disabled" : ""}`,
            onMouseDown: (e) => {
              if (!disabled && e.target !== inputRef.current) {
                e.preventDefault();
              }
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
                    className: `PreactDatefield-input ${disabled ? "PreactDatefield-input--disabled" : ""}`,
                    role: "combobox",
                    "aria-expanded": getIsDropdownOpen(),
                    "aria-haspopup": "listbox",
                    "aria-controls": `${id}-options-listbox`,
                    "aria-activedescendant": activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : void 0,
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
                  "aria-label": defaultTranslations.clearValue,
                  onMouseDown: handleClearMouseDown,
                  onClick: handleClearValue,
                  children: /* @__PURE__ */ jsx4("span", { "aria-hidden": "true", children: "\u2715" })
                }
              ) : null,
              CalendarComponent ? /* @__PURE__ */ jsx4(
                "button",
                {
                  type: "button",
                  disabled,
                  className: `PreactDatefield-calendarButton ${getIsCalendarOpen() ? "PreactDatefield-calendarButton--open" : ""}`,
                  "aria-label": "Open calendar",
                  "aria-expanded": getIsCalendarOpen(),
                  "aria-haspopup": "dialog",
                  onMouseDown: (e) => e.preventDefault(),
                  onClick: handleCalendarToggle,
                  children: renderCalendarIcon()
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
                  onMouseDown: (e) => e.preventDefault(),
                  onClick: handleChevronClick,
                  children: renderChevronIcon(isListOpen)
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
              trayLabel: getTrayLabel() || "",
              theme,
              translations: listboxTranslations,
              onInputChange: handleTrayInputChange,
              initialInputValue: displayLabel,
              onKeyDown: handleTrayKeyDown,
              onOpenCalendar: CalendarComponent ? handleOpenCalendarFromTray : void 0,
              activeDescendantId: activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : void 0,
              children: optionsListbox
            }
          ) : optionsListbox,
          CalendarComponent && getIsCalendarOpen() ? shouldUseTray ? (
            // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled by PreactCalendar dialog
            /* @__PURE__ */ jsx4(
              "div",
              {
                ref: calendarPopperRef,
                className: `PreactDatefield-modal PreactDatefield-calendarModal PreactDatefield--${theme}`,
                onClick: (e) => {
                  if (e.target === e.currentTarget) closeCalendar(true);
                },
                children: /* @__PURE__ */ jsx4(
                  CalendarComponent,
                  {
                    id,
                    mode,
                    value: value || "",
                    onChange: handleCalendarSelect,
                    onClose: () => closeCalendar(true),
                    timeFavor: resolvedTimeFavor,
                    timezone,
                    locale,
                    firstDayOfWeek,
                    allowSeconds,
                    minValue,
                    maxValue,
                    bounds,
                    theme,
                    autoFocus: true
                  }
                )
              }
            )
          ) : /* @__PURE__ */ jsx4("div", { ref: calendarPopperRef, className: "PreactDatefield-calendarPopper", children: /* @__PURE__ */ jsx4(
            CalendarComponent,
            {
              id,
              mode,
              value: value || "",
              onChange: handleCalendarSelect,
              onClose: () => closeCalendar(true),
              timeFavor: resolvedTimeFavor,
              timezone,
              locale,
              firstDayOfWeek,
              allowSeconds,
              minValue,
              maxValue,
              bounds,
              theme,
              autoFocus: true
            }
          ) }) : null
        ] }) })
      ]
    }
  );
};
var PreactDatefield_default = PreactDatefield;
export {
  PreactCalendar,
  buildDateRangeSuggestions,
  buildDateSuggestions,
  PreactDatefield_default as default,
  getDateGhostCompletion,
  isoToDisplayLabel,
  validateDateInput
};
//# sourceMappingURL=PreactDatefield.js.map
