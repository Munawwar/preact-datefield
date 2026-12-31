"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// lib/PreactDatefield.jsx
var PreactDatefield_exports = {};
__export(PreactDatefield_exports, {
  default: () => PreactDatefield_default
});
module.exports = __toCommonJS(PreactDatefield_exports);
var import_compat2 = require("preact/compat");
var import_hooks6 = require("preact/hooks");

// lib/OptionsListbox.jsx
var import_compat = require("preact/compat");
var import_hooks = require("preact/hooks");

// lib/utils.js
var toHTMLId = (text) => text.replace(/[^a-zA-Z0-9\-_:.]/g, "");
var cx = (...classes) => classes.filter(Boolean).join(" ");
function trapFocusTab(container, e) {
  if (e.key !== "Tab" || !container) return;
  const focusables = (
    /** @type {HTMLElement[]} */
    Array.from(container.querySelectorAll("button, select, input, [tabindex]")).filter((el) => {
      const h = (
        /** @type {HTMLButtonElement} */
        el
      );
      return !h.disabled && h.tabIndex >= 0;
    })
  );
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || !container.contains(active)) {
      e.preventDefault();
      last?.focus();
    }
  } else if (active === last || !container.contains(active)) {
    e.preventDefault();
    first?.focus();
  }
}

// lib/OptionsListbox.jsx
var import_jsx_runtime = require("preact/jsx-runtime");
var OptionsListbox = (0, import_compat.forwardRef)(
  ({
    id,
    filteredOptions,
    selectedValue = "",
    onOptionSelect,
    onActiveDescendantChange,
    onClose,
    noOptionsFound,
    isError = false,
    theme,
    isOpen,
    shouldUseTray,
    ariaLabelledBy,
    ariaLabel,
    setDropdownRef
  }, ref) => {
    const [activeDescendant, setActiveDescendant] = (0, import_hooks.useState)("");
    const listRef = (0, import_hooks.useRef)(
      /** @type {HTMLDivElement | null} */
      null
    );
    const resolvedActive = isOpen ? filteredOptions.some((o) => o.value === activeDescendant) ? activeDescendant : filteredOptions[0]?.value || "" : "";
    const scrollOptionIntoView = (0, import_hooks.useCallback)(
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
    (0, import_hooks.useImperativeHandle)(
      ref,
      () => {
        const len = filteredOptions.length;
        const cur = () => resolvedActive ? filteredOptions.findIndex((o) => o.value === resolvedActive) : -1;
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
            if (!resolvedActive) return false;
            onOptionSelect(resolvedActive);
            onClose?.();
            return true;
          },
          clearActiveDescendant: () => setActiveDescendant("")
        };
      },
      [resolvedActive, filteredOptions, scrollOptionIntoView, onOptionSelect, onClose]
    );
    (0, import_hooks.useLayoutEffect)(() => {
      setActiveDescendant(isOpen ? filteredOptions[0]?.value || "" : "");
    }, [isOpen, filteredOptions]);
    (0, import_hooks.useEffect)(() => {
      onActiveDescendantChange?.(resolvedActive);
    }, [resolvedActive, onActiveDescendantChange]);
    if (!isOpen) return null;
    const hasOptions = filteredOptions.length > 0;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        className: cx(
          "PreactDatefield-options",
          theme !== "inherit" && `PreactDatefield--${theme}`,
          shouldUseTray && "PreactDatefield-options--tray"
        ),
        role: hasOptions ? "listbox" : void 0,
        "aria-labelledby": hasOptions ? ariaLabelledBy : void 0,
        "aria-label": hasOptions && !ariaLabelledBy ? ariaLabel : void 0,
        id: `${id}-options-listbox`,
        ref: (el) => {
          listRef.current = el;
          if (setDropdownRef && !shouldUseTray) setDropdownRef(el);
        },
        onMouseDown: shouldUseTray ? void 0 : (e) => e.preventDefault(),
        children: hasOptions ? filteredOptions.map((option) => {
          const isActive = resolvedActive === option.value;
          const isSelected = Boolean(selectedValue && selectedValue === option.value);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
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
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "PreactDatefield-optionLabel", children: option.label }),
                option.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "PreactDatefield-optionHint", children: option.hint }) : null
              ]
            },
            option.value
          );
        }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: cx(
              "PreactDatefield-option",
              isError ? "PreactDatefield-option--error" : "PreactDatefield-option--disabled"
            ),
            role: "status",
            "aria-live": "polite",
            children: noOptionsFound
          }
        )
      }
    );
  }
);
var OptionsListbox_default = OptionsListbox;

// lib/PreactCalendar.jsx
var import_hooks2 = require("preact/hooks");

// lib/calendarUtils.js
var tzFormatterCache = /* @__PURE__ */ new Map();
var resolveTimezone = (timezone) => timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
var resolveLocale = (locale) => locale || (typeof navigator !== "undefined" ? navigator.language : void 0) || void 0;
var pad = (n, size = 2) => String(n).padStart(size, "0");
var daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
var isValidDate = (year, month, day) => month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month);
var formatISODate = (d) => `${d.year}-${pad(d.month)}-${pad(d.day)}`;
function parseISODate(str) {
  const m = str?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  return isValidDate(year, month, day) ? { year, month, day } : null;
}
var compareDates = (a, b) => (
  /** @type {-1 | 0 | 1} */
  Math.sign(a.year - b.year || a.month - b.month || a.day - b.day)
);
function shiftDate(d, delta) {
  const u = new Date(Date.UTC(d.year + (delta.years || 0), d.month - 1 + (delta.months || 0), 1));
  u.setUTCDate(
    Math.min(d.day, daysInMonth(u.getUTCFullYear(), u.getUTCMonth() + 1)) + (delta.days || 0)
  );
  return { year: u.getUTCFullYear(), month: u.getUTCMonth() + 1, day: u.getUTCDate() };
}
function startOfWeek(d, firstDayOfWeek) {
  const dow = new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay();
  return shiftDate(d, { days: -((dow - firstDayOfWeek + 7) % 7) });
}
var endOfWeek = (d, firstDayOfWeek) => shiftDate(startOfWeek(d, firstDayOfWeek), { days: 6 });
function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const start = (firstDayOfWeek % 7 + 7) % 7;
  const leading = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - start + 7) % 7;
  const weeks = [];
  let offset = 1 - leading;
  for (let w = 0; w < 6; w += 1) {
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
function getShortTimeZoneName(date, timezone, locale) {
  try {
    const part = new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      timeZoneName: "short"
    }).formatToParts(date).find((p) => p.type === "timeZoneName")?.value;
    return part || timezone;
  } catch {
    return timezone;
  }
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
function isoToCalendarParts(value, mode, timezone) {
  if (!value) return null;
  const ms = mode === "datetime" ? Date.parse(value) : Number.NaN;
  if (Number.isNaN(ms)) {
    const p = parseISODate(value);
    return p ? { ...p, hour: 0, minute: 0, second: 0, millisecond: 0 } : null;
  }
  const millisecond = new Date(ms).getUTCMilliseconds();
  try {
    return { ...getZonedParts(ms, timezone), millisecond };
  } catch {
    const d = new Date(ms);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      second: d.getUTCSeconds(),
      millisecond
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
var SHORT_MONTHS = [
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
function formatBoundLabel(iso, mode, timezone, allowSeconds = false) {
  const p = isoToCalendarParts(iso, mode, timezone);
  if (!p) return null;
  const datePart = `${SHORT_MONTHS[p.month - 1] || "Jan"} ${p.day}, ${p.year}`;
  if (mode === "date") return datePart;
  const sec = allowSeconds && p.second !== 0 ? `:${pad(p.second)}` : "";
  return `${datePart}, ${p.hour % 12 || 12}:${pad(p.minute)}${sec} ${p.hour >= 12 ? "PM" : "AM"}`;
}
function formatInvalidDateMessage(detail, timezone, bounds) {
  if (detail === "dst_gap")
    return `Invalid time (skipped for daylight saving in ${timezone || "selected timezone"})`;
  if (detail === "invalid_date") return "Invalid calendar date";
  if (detail === "time_not_allowed") return "Enter a date (this field is date-only)";
  if (detail === "out_of_bounds") {
    if (bounds?.minLabel && bounds?.maxLabel) {
      return `Must be between ${bounds.minLabel} and ${bounds.maxLabel}`;
    }
    if (bounds?.minLabel) return `Must be on or after ${bounds.minLabel}`;
    if (bounds?.maxLabel) return `Must be on or before ${bounds.maxLabel}`;
    return "Outside allowed date range";
  }
  return null;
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
var import_jsx_runtime2 = require("preact/jsx-runtime");
var HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
var SIXTY = Array.from({ length: 60 }, (_, i) => i);
function PreactCalendar({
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
  now
}) {
  const autoId = (0, import_hooks2.useId)();
  const id = idProp || autoId;
  const timezone = resolveTimezone(timezoneProp);
  const locale = resolveLocale(localeProp);
  const firstDayOfWeek = firstDayProp ?? getFirstDayOfWeek(locale);
  const today = (0, import_hooks2.useMemo)(
    () => getCalendarDateInTimeZone(now || /* @__PURE__ */ new Date(), timezone),
    [timezone, now]
  );
  const parsedValue = (0, import_hooks2.useMemo)(
    () => isoToCalendarParts(value, mode, timezone),
    [value, mode, timezone]
  );
  const minDate = (0, import_hooks2.useMemo)(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = (0, import_hooks2.useMemo)(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const initialAnchor = parsedValue ? { year: parsedValue.year, month: parsedValue.month, day: parsedValue.day } : minDate && compareDates(today, minDate) < 0 ? { year: minDate.year, month: minDate.month, day: minDate.day } : maxDate && compareDates(today, maxDate) > 0 ? { year: maxDate.year, month: maxDate.month, day: maxDate.day } : today;
  const [viewMonth, setViewMonth] = (0, import_hooks2.useState)(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month
  }));
  const [focusedDate, setFocusedDate] = (0, import_hooks2.useState)(
    /** @type {PlainDate} */
    initialAnchor
  );
  const [announcement, setAnnouncement] = (0, import_hooks2.useState)("");
  const [timeError, setTimeError] = (0, import_hooks2.useState)("");
  const isEndFavor = timeFavor === "end";
  const [timeParts, setTimeParts] = (0, import_hooks2.useState)(() => ({
    hour: parsedValue ? parsedValue.hour : isEndFavor ? 23 : 0,
    minute: parsedValue ? parsedValue.minute : isEndFavor ? 59 : 0,
    second: parsedValue ? parsedValue.second : isEndFavor ? 59 : 0
  }));
  (0, import_hooks2.useEffect)(() => {
    if (parsedValue) {
      const { year, month, day, hour, minute, second } = parsedValue;
      setTimeParts({ hour, minute, second });
      setFocusedDate({ year, month, day });
      setViewMonth({ year, month });
      setTimeError("");
    }
  }, [parsedValue]);
  const dialogRef = (0, import_hooks2.useRef)(
    /** @type {HTMLDivElement | null} */
    null
  );
  const dayButtonRefs = (0, import_hooks2.useRef)(
    /** @type {Map<string, HTMLButtonElement>} */
    /* @__PURE__ */ new Map()
  );
  const shouldFocusGridRef = (0, import_hooks2.useRef)(autoFocus);
  (0, import_hooks2.useEffect)(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    dayButtonRefs.current.get(formatISODate(focusedDate))?.focus({ preventScroll: true });
  }, [focusedDate]);
  const isDateDisabled = (d) => !isCalendarDateAllowed(d, { minDate, maxDate, mode, minValue, maxValue, timezone });
  const weekdays = (0, import_hooks2.useMemo)(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
  );
  const monthNames = (0, import_hooks2.useMemo)(() => getLocalizedMonths(locale), [locale]);
  const minYM = minDate ? minDate.year * 12 + (minDate.month - 1) : null;
  const maxYM = maxDate ? maxDate.year * 12 + (maxDate.month - 1) : null;
  const boundsInverted = minYM !== null && maxYM !== null && minYM > maxYM;
  const viewYM = viewMonth.year * 12 + (viewMonth.month - 1);
  const canGoPrev = !boundsInverted && (minYM === null || viewYM > minYM);
  const canGoNext = !boundsInverted && (maxYM === null || viewYM < maxYM);
  const yearOptions = (0, import_hooks2.useMemo)(() => {
    const minY = !boundsInverted && minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100;
    const maxY = !boundsInverted && maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20;
    const start = Math.min(minY, viewMonth.year);
    const end = Math.max(maxY, viewMonth.year);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [boundsInverted, minDate, maxDate, today.year, viewMonth.year]);
  const monthLabel = (0, import_hooks2.useMemo)(
    () => getLocalizedMonthLabel(viewMonth.year, viewMonth.month, locale),
    [viewMonth, locale]
  );
  const weeks = (0, import_hooks2.useMemo)(
    () => getCalendarMonthGrid(viewMonth.year, viewMonth.month, firstDayOfWeek),
    [viewMonth, firstDayOfWeek]
  );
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
      day: Math.min(d.day, daysInMonth(targetYear, targetMonth))
    }));
  };
  const shiftViewMonth = (delta) => {
    if (delta < 0 && !canGoPrev || delta > 0 && !canGoNext) return;
    const next = shiftDate(
      { year: viewMonth.year, month: viewMonth.month, day: 1 },
      { months: delta }
    );
    setViewMonth({ year: next.year, month: next.month });
    setFocusedDate((d) => shiftDate(d, { months: delta }));
    setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
  };
  const commitDateTime = (date, time) => {
    const msPart = isEndFavor && time.hour === 23 && time.minute === 59 && time.second === 59 ? 999 : 0;
    const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, msPart);
    if (!resolved.iso) {
      setTimeError(
        resolved.dstGap ? formatInvalidDateMessage("dst_gap", timezone) || "" : "Invalid time"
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
          maxLabel: aboveMax ? formatBoundLabel(maxValue, mode, timezone, allowSeconds) : null
        }) || ""
      );
      return;
    }
    setTimeError("");
    onChange(resolved.iso);
  };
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
  const handleGridKeyDown = (e) => {
    const d = focusedDate;
    const moves = {
      ArrowLeft: () => shiftDate(d, { days: -1 }),
      ArrowRight: () => shiftDate(d, { days: 1 }),
      ArrowUp: () => shiftDate(d, { days: -7 }),
      ArrowDown: () => shiftDate(d, { days: 7 }),
      Home: () => startOfWeek(d, firstDayOfWeek),
      End: () => endOfWeek(d, firstDayOfWeek),
      PageUp: () => shiftDate(d, e.shiftKey ? { years: -1 } : { months: -1 }),
      PageDown: () => shiftDate(d, e.shiftKey ? { years: 1 } : { months: 1 })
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
  const updateTime = (nextTime) => {
    const normalized = {
      hour: nextTime.hour,
      minute: nextTime.minute,
      second: allowSeconds ? nextTime.second : isEndFavor && nextTime.hour === 23 && nextTime.minute === 59 ? 59 : 0
    };
    setTimeParts(normalized);
    const target = parsedValue ? { year: parsedValue.year, month: parsedValue.month, day: parsedValue.day } : focusedDate;
    if (!isDateDisabled(target)) commitDateTime(target, normalized);
  };
  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedIso = parsedValue ? formatISODate(parsedValue) : "";
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;
  const shortTz = (0, import_hooks2.useMemo)(() => {
    if (mode !== "datetime") return "";
    const parsedMs = value ? Date.parse(value) : Number.NaN;
    const refDate = Number.isNaN(parsedMs) ? new Date(Date.UTC(focusedDate.year, focusedDate.month - 1, focusedDate.day, 12)) : new Date(parsedMs);
    return getShortTimeZoneName(refDate, timezone, locale);
  }, [mode, value, focusedDate.year, focusedDate.month, focusedDate.day, timezone, locale]);
  const renderTimeSelect = (label, val, list, onVal) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "select",
    {
      className: "PreactCalendar-timeSelect",
      "aria-label": label,
      value: val,
      onChange: (e) => onVal(+e.currentTarget.value),
      children: list.map((n) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: n, children: pad(n) }, n))
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      id: `${id}-calendar`,
      ref: dialogRef,
      className: cx(
        "PreactCalendar",
        theme !== "inherit" && `PreactDatefield--${theme}`,
        className
      ),
      role: inNativeDialog ? void 0 : "dialog",
      "aria-modal": inNativeDialog ? void 0 : "true",
      "aria-label": inNativeDialog ? void 0 : "Choose date",
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          onClose?.();
        } else {
          trapFocusTab(dialogRef.current, e);
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        showCloseButton && onClose ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "PreactCalendar-modalBar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "PreactCalendar-modalTitle", children: "Choose date" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "PreactCalendar-closeButton",
              "aria-label": "Close",
              onClick: onClose,
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2715" })
            }
          )
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "PreactCalendar-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Previous month",
              disabled: !canGoPrev,
              onClick: () => shiftViewMonth(-1),
              children: "\u2039"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "PreactCalendar-selectors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Month",
                value: viewMonth.month,
                onChange: (e) => setView(viewMonth.year, +e.currentTarget.value),
                children: monthNames.map((name, idx) => {
                  const mYM = viewMonth.year * 12 + idx;
                  const optDisabled = boundsInverted || minYM !== null && mYM < minYM || maxYM !== null && mYM > maxYM;
                  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: idx + 1, disabled: optDisabled, children: name }, name);
                })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Year",
                value: viewMonth.year,
                onChange: (e) => setView(+e.currentTarget.value, viewMonth.month),
                children: yearOptions.map((y) => {
                  const optDisabled = boundsInverted || minDate !== null && y < minDate.year || maxDate !== null && y > maxDate.year;
                  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: y, disabled: optDisabled, children: y }, y);
                })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Next month",
              disabled: !canGoNext,
              onClick: () => shiftViewMonth(1),
              children: "\u203A"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { id: `${id}-calendar-heading`, className: "PreactDatefield-srOnly", children: monthLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "table",
          {
            className: "PreactCalendar-grid",
            role: "grid",
            "aria-labelledby": `${id}-calendar-heading`,
            onKeyDown: handleGridKeyDown,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: weekdays.map((wd) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { scope: "col", abbr: wd.long, className: "PreactCalendar-weekday", children: wd.short }, wd.long)) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: weeks.map((week, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: week.map((cell) => {
                const disabled = isDateDisabled(cell);
                const isToday = cell.iso === todayIso;
                const isSelected = cell.iso === selectedIso;
                return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "td",
                  {
                    className: "PreactCalendar-cell",
                    "aria-selected": isSelected ? "true" : void 0,
                    children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
                          disabled && "PreactCalendar-day--disabled"
                        ),
                        tabIndex: cell.inMonth && cell.iso === focusedIso ? 0 : -1,
                        "aria-disabled": disabled ? "true" : void 0,
                        "aria-label": getLocalizedDayAriaLabel(cell, locale),
                        "aria-current": isToday ? "date" : void 0,
                        "data-date": cell.iso,
                        onClick: () => handleSelectDay(cell),
                        children: cell.day
                      }
                    )
                  },
                  cell.iso
                );
              }) }, `${viewMonth.year}-${viewMonth.month}-w${wIdx}`)) })
            ]
          }
        ),
        mode === "datetime" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "PreactCalendar-timeSection", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "PreactCalendar-timeRow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { id: `${id}-calendar-time-label`, className: "PreactCalendar-timeLabel", children: [
              "Time",
              shortTz ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "PreactCalendar-timeZone", title: timezone, children: [
                " ",
                "(",
                shortTz,
                ")"
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "div",
              {
                className: "PreactCalendar-timeControls",
                role: "group",
                "aria-labelledby": `${id}-calendar-time-label`,
                children: [
                  renderTimeSelect(
                    "Hour",
                    hour12,
                    HOURS_12,
                    (h12) => updateTime({ ...timeParts, hour: isPM ? h12 % 12 + 12 : h12 % 12 })
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                  renderTimeSelect(
                    "Minute",
                    timeParts.minute,
                    SIXTY,
                    (minute) => updateTime({ ...timeParts, minute })
                  ),
                  allowSeconds ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                    renderTimeSelect(
                      "Second",
                      timeParts.second,
                      SIXTY,
                      (second) => updateTime({ ...timeParts, second })
                    )
                  ] }) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "PreactCalendar-meridiemButton",
                      "aria-label": `Switch to ${isPM ? "AM" : "PM"}`,
                      onClick: () => updateTime({ ...timeParts, hour: timeParts.hour + (isPM ? -12 : 12) }),
                      children: isPM ? "PM" : "AM"
                    }
                  )
                ]
              }
            )
          ] }),
          timeError ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "PreactCalendar-timeError", role: "alert", children: timeError }) : null
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "PreactCalendar-footer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
          mode === "datetime" && onClose ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton PreactCalendar-footerButton--primary",
              onClick: onClose,
              children: "Close"
            }
          ) : null
        ] })
      ]
    }
  );
}

// lib/TraySearchList.jsx
var import_hooks4 = require("preact/hooks");

// lib/hooks.js
var import_hooks3 = require("preact/hooks");
function useLive(initialValue) {
  const [tick, setTick] = (0, import_hooks3.useState)(0);
  const ref = (0, import_hooks3.useRef)(initialValue);
  const get = (0, import_hooks3.useMemo)(() => () => ref.current, [tick]);
  const set = (0, import_hooks3.useCallback)(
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
function subscribeToVirtualKeyboard({ heightCallback }) {
  if (typeof window === "undefined") return null;
  const vv = window.visualViewport;
  if (!vv || !window.matchMedia?.("(pointer: coarse)")?.matches) return null;
  let baseHeight = vv.height;
  let lastWidth = vv.width;
  const onResize = () => {
    if (vv.width !== lastWidth) {
      lastWidth = vv.width;
      baseHeight = vv.height;
      heightCallback?.(0, false);
      return;
    }
    if (vv.height > baseHeight) baseHeight = vv.height;
    const diff = baseHeight - vv.height;
    heightCallback?.(diff, diff > 150);
  };
  vv.addEventListener("resize", onResize, { passive: true });
  return () => vv.removeEventListener("resize", onResize);
}

// lib/TraySearchList.jsx
var import_jsx_runtime3 = require("preact/jsx-runtime");
var CALENDAR_ICON_PATH = "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z";
var CalendarButton = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
  "button",
  {
    type: "button",
    "aria-label": "Open calendar",
    className: cx("PreactDatefield-calendarButton", className),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "svg",
      {
        className: "PreactDatefield-calendarIcon",
        viewBox: "0 0 24 24",
        width: "18",
        height: "18",
        "aria-hidden": "true",
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: CALENDAR_ICON_PATH })
      }
    )
  }
);
var TraySearchList = ({
  id,
  isOpen,
  onClose,
  trayLabel,
  theme,
  placeholder,
  value,
  onInputChange,
  onKeyDown,
  onOpenCalendar,
  activeDescendantId,
  isInvalid = false,
  children
}) => {
  const [kbHeight, setKbHeight] = (0, import_hooks4.useState)(0);
  const modalRef = (0, import_hooks4.useRef)(
    /** @type {HTMLDivElement | null} */
    null
  );
  const inputRef = (0, import_hooks4.useRef)(
    /** @type {HTMLInputElement | null} */
    null
  );
  const kbClosedRef = (0, import_hooks4.useRef)(false);
  const roTimerRef = (0, import_hooks4.useRef)(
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
  (0, import_hooks4.useLayoutEffect)(() => {
    if (!isOpen) {
      setKbHeight(0);
      return;
    }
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
      if (inputRef.current.value) inputRef.current.select();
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
  const closeButton = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "button",
    {
      type: "button",
      className: "PreactDatefield-trayCloseButton",
      "aria-label": "Close",
      onClick: onClose,
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": "true", children: "\u2715" })
    }
  );
  const themeClass = theme !== "inherit" && `PreactDatefield--${theme}`;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "div",
    {
      id: `${id}-tray-modal`,
      ref: modalRef,
      className: cx("PreactDatefield-modal", themeClass),
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose();
      },
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        } else {
          trapFocusTab(modalRef.current, e);
        }
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": trayLabel ? `${id}-tray-label` : void 0,
      "aria-label": trayLabel ? void 0 : "Select date",
      tabIndex: -1,
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("PreactDatefield-tray", themeClass), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "PreactDatefield-trayHeader", children: [
          trayLabel ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "PreactDatefield-trayTop", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "label",
              {
                id: `${id}-tray-label`,
                className: "PreactDatefield-trayLabel",
                htmlFor: `${id}-tray-input`,
                children: trayLabel
              }
            ),
            closeButton
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "div",
            {
              className: cx(
                "PreactDatefield-trayInputWrap",
                !trayLabel && "PreactDatefield-trayInputWrap--noLabel"
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    id: `${id}-tray-input`,
                    ref: inputRef,
                    type: "text",
                    value,
                    placeholder,
                    onChange: (e) => onInputChange(e.currentTarget.value),
                    onKeyDown: (e) => {
                      onKeyDown?.(e);
                      if (e.key === "Escape" && !e.defaultPrevented) onClose();
                    },
                    className: "PreactDatefield-trayInput",
                    role: "combobox",
                    "aria-autocomplete": "list",
                    "aria-expanded": "true",
                    "aria-haspopup": "listbox",
                    "aria-controls": `${id}-options-listbox`,
                    "aria-activedescendant": activeDescendantId || void 0,
                    "aria-invalid": isInvalid ? "true" : void 0,
                    "aria-label": trayLabel || placeholder,
                    autoComplete: "off"
                  }
                ),
                value ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "PreactDatefield-trayClearButton",
                    "aria-label": "Clear search",
                    onMouseDown: (e) => e.preventDefault(),
                    onClick: (e) => {
                      e.stopPropagation();
                      onInputChange("");
                      inputRef.current?.focus();
                    },
                    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": "true", children: "\u2715" })
                  }
                ) : null,
                onOpenCalendar ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  CalendarButton,
                  {
                    className: "PreactDatefield-trayCalendarButton",
                    "aria-haspopup": "dialog",
                    "aria-controls": `${id}-calendar`,
                    onClick: (e) => {
                      e.stopPropagation();
                      onOpenCalendar();
                    }
                  }
                ) : null,
                !trayLabel ? closeButton : null
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { onMouseDownCapture: preventKbReopen, onTouchStartCapture: preventKbReopen, children }),
        kbHeight > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
var MONTH_ALIASES = MONTH_KEYS.map((m) => [m.slice(0, 3)]);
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
var boundaryLabel = (b) => b === "none" ? "" : b.replace(/([A-Z])/g, " $1").toLowerCase();
var makeBoundary = (edge, unit) => (
  /** @type {InferredBoundary} */
  `${edge}Of${(unit[0] || "").toUpperCase()}${unit.slice(1)}`
);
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
function matchWordList(token, keys, aliases) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < keys.length; i += 1) {
    const full = keys[i] || "";
    const al = aliases[i] || [];
    if (full.startsWith(token) || al.some((a) => a.startsWith(token))) {
      out.push({ index: i, part: full !== token && !al.includes(token), pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, keys).map((m) => ({
    index: m.index,
    part: true,
    pen: m.distance + 1
  }));
}
var monthMatches = (token) => matchWordList(token, MONTH_KEYS, MONTH_ALIASES).map((m) => ({
  month: m.index + 1,
  part: m.part,
  pen: m.pen
}));
var weekdayMatches = (token) => matchWordList(token, WEEKDAY_KEYS, WEEKDAY_ALIASES).map((w) => ({
  weekday: w.index,
  part: w.part,
  pen: w.pen
}));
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
  if (first > 12) return [{ month: second, day: first, ambig: false, pen: 0, orderTag: "" }];
  if (second > 12) return [{ month: first, day: second, ambig: false, pen: 0, orderTag: "" }];
  if (first === second) return [{ month: first, day: second, ambig: false, pen: 0, orderTag: "" }];
  return order === "DMY" ? [
    { month: second, day: first, ambig: true, pen: 0, orderTag: "D/M" },
    { month: first, day: second, ambig: true, pen: 1, orderTag: "M/D" }
  ] : [
    { month: first, day: second, ambig: true, pen: 0, orderTag: "M/D" },
    { month: second, day: first, ambig: true, pen: 1, orderTag: "D/M" }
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
function getWeekdayDate(today, targetWeekday, dayFavor) {
  if (dayFavor === "past") {
    return shiftDate(today, { days: -((today.weekday - targetWeekday + 7) % 7) });
  }
  return shiftDate(today, { days: (targetWeekday - today.weekday + 7) % 7 || 7 });
}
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
var PAST_OFFSET_RE = /^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+ago$/;
var FUTURE_IN_RE = /^in\s+(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))$/;
var FUTURE_AFTER_RE = /^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+(?:from\s+(?:now|today)|later|ahead)$/;
function timeUnitMs(unit) {
  if (/^(h|hrs?|hours?)$/.test(unit)) return 36e5;
  if (/^(m|mins?|minutes?)$/.test(unit)) return 6e4;
  if (/^(s|secs?|seconds?)$/.test(unit)) return 1e3;
  return 0;
}
function matchRelativeOffset(str) {
  const past = str.match(PAST_OFFSET_RE);
  const m = past || str.match(FUTURE_IN_RE) || str.match(FUTURE_AFTER_RE);
  if (!m) return null;
  const amount = parseWordOrInt(m[1] || m[3] || "");
  if (amount === null) return null;
  return { amount, unit: m[2] || m[4] || "", sign: (
    /** @type {1 | -1} */
    past ? -1 : 1
  ) };
}
function normalizeDurationUnit(unit) {
  if (/^(d|days?)$/.test(unit)) return "day";
  if (/^(w|wks?|weeks?)$/.test(unit)) return "week";
  if (/^(mos?|months?)$/.test(unit)) return "month";
  if (/^(y|yrs?|years?)$/.test(unit)) return "year";
  return null;
}
function parseSingularPeriodUnit(tok) {
  if (tok.length < 2 || tok.endsWith("s")) return null;
  const u = normalizeDurationUnit(tok);
  return u && u !== "day" ? u : null;
}
function parseDurationDelta(amount, unit, sign) {
  if (Number.isNaN(amount) || amount < 0) return null;
  const u = normalizeDurationUnit(unit);
  return u === "day" ? { days: sign * amount } : u === "week" ? { days: sign * amount * 7 } : u === "month" ? { months: sign * amount } : u === "year" ? { years: sign * amount } : null;
}
var resolveYears = (hasPassed, todayYear, dayFavor) => !hasPassed ? [todayYear] : dayFavor === "future" ? [todayYear + 1, todayYear] : [todayYear, todayYear + 1];
function getPeriodRange(unit, offset, today) {
  if (unit === "week") {
    const base = shiftDate(startOfWeek(today, 1), { days: offset * 7 });
    return [base, shiftDate(base, { days: 6 })];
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
    orderTag: "",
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
    return [
      makeParsedDate(r[edge2 === "end" ? 1 : 0], allIndices, {
        boundary: makeBoundary(edge2, unit)
      })
    ];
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
  const parts = target.split(" ");
  if (parts.length <= 2) {
    const uTok = parts[parts.length - 1] || "";
    const unit = parseSingularPeriodUnit(uTok);
    const dir = parts.length === 1 ? 0 : getDirectionOffset(parts[0] || "");
    if (unit && dir !== null) return build(edge, unit, dir);
  }
  if (/^\d{4}$/.test(target)) {
    const y = Number(target);
    return [
      makeParsedDate(
        edge === "end" ? { year: y, month: 12, day: 31 } : { year: y, month: 1, day: 1 },
        allIndices,
        { boundary: makeBoundary(edge, "year") }
      )
    ];
  }
  const qm = target.match(/^(?:q([1-4])(?:\s+(\d{2,4}))?|(\d{4})\s+q([1-4]))$/);
  if (qm) {
    const q = Number(qm[1] || qm[4]);
    const rawY = qm[2] || qm[3];
    const year = rawY ? normalizeYear(Number(rawY), today.year) : today.year;
    if (year !== null) {
      const m = (q - 1) * 3 + (edge === "end" ? 3 : 1);
      return [
        makeParsedDate(
          { year, month: m, day: edge === "end" ? daysInMonth(year, m) : 1 },
          allIndices,
          { boundary: makeBoundary(edge, "month") }
        )
      ];
    }
  }
  const mm = target.match(/^(?:([a-z]{3,})(?:\s+(\d{2,4}))?|(\d{4})\s+([a-z]{3,}))$/);
  if (mm) {
    const exact = monthMatches(mm[1] || mm[4] || "").filter((x) => !x.part);
    const rawY = mm[2] || mm[3] || "";
    const explicitYear = rawY ? normalizeYear(Number(rawY), today.year) : null;
    if (exact.length === 1 && exact[0] && (!rawY || explicitYear !== null)) {
      const month = exact[0].month;
      const years = explicitYear !== null ? [explicitYear] : resolveYears(month < today.month, today.year, dayFavor);
      return years.map(
        (year, idx) => makeParsedDate(
          { year, month, day: edge === "end" ? daysInMonth(year, month) : 1 },
          allIndices,
          { exY: explicitYear !== null, pen: idx * 2, boundary: makeBoundary(edge, "month") }
        )
      );
    }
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
      const pu = parseSingularPeriodUnit(target.token);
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
  const offset = matchRelativeOffset(joined);
  if (offset) {
    const delta = parseDurationDelta(offset.amount, offset.unit, offset.sign);
    if (delta) return [makeParsedDate(shiftDate(today, delta), allIndices)];
  }
  if (rem.length > 1) {
    const hasNonRelDate = rem.some(
      (r) => /^(\d{1,4})[/.-](\d{1,2})/.test(r.token) || monthMatches(r.token).length > 0
    );
    if (!hasNonRelDate) {
      for (let i = 0; i < rem.length - 1; i += 1) {
        const a = rem[i];
        const b = rem[i + 1];
        if (a && b && matchWeekdayDirection(a.token) && weekdayMatches(b.token).length) {
          return parseRelativeDateCandidates(
            tokens,
            new Set(
              tokens.map((_, idx) => idx).filter((idx) => idx !== a.index && idx !== b.index)
            ),
            today,
            dayFavor
          );
        }
      }
      for (const r of rem) {
        const kw = matchRelativeDayKeyword(r.token);
        if (kw && !kw.part) {
          return [makeParsedDate(shiftDate(today, { days: kw.days }), /* @__PURE__ */ new Set([r.index]))];
        }
      }
    }
  }
  return [];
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
  const pushYearless = (month, day, used, ambig, basePen, part, orderTag = "") => {
    const passed = isValidDate(today.year, month, day) && Date.UTC(today.year, month - 1, day) < todayUTC;
    resolveYears(passed, today.year, dayFavor).forEach(
      (y, i) => push(y, month, day, used, { exY: false, ambig, orderTag, pen: basePen + i * 1.5, part })
    );
  };
  const pushPair = (a, b, year, used) => {
    for (const p of getPairMonthDay(a, b, order)) {
      if (year !== null)
        push(year, p.month, p.day, used, { ambig: p.ambig, orderTag: p.orderTag, pen: p.pen });
      else pushYearless(p.month, p.day, used, p.ambig, p.pen, false, p.orderTag);
    }
  };
  const separated = [];
  const monthToks = [];
  const numToks = [];
  const dayToks = [];
  const weekdayToks = [];
  let hadNamedSep = false;
  const classify = (tok, pos, orig) => {
    const months = monthMatches(tok);
    if (months.length) monthToks.push({ pos, orig, len: tok.length, months });
    const weekdays = weekdayMatches(tok);
    if (weekdays.length) weekdayToks.push({ orig, weekdays });
    if (months.length || weekdays.length) return;
    const day = toDayNumber(tok);
    if (day !== null) dayToks.push({ pos, orig, value: day });
    const num = toInt(tok);
    if (num !== null) numToks.push({ pos, orig, value: num, len: tok.length });
  };
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    const sm = token.match(/^(\d{1,4})[/.-](\d{1,2})(?:[/.-](\d{1,4}))?$/);
    if (sm) {
      separated.push({
        orig: i,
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
      if (mIdx !== -1 && parts.every((p, idx) => idx === mIdx || toInt(p) !== null || toDayNumber(p) !== null)) {
        hadNamedSep = true;
        parts.forEach((p, sub) => classify(p, i * 4 + sub, i));
        continue;
      }
    }
    classify(token, i * 4, i);
  }
  for (const { a, b, c, orig } of separated) {
    const used = /* @__PURE__ */ new Set([orig]);
    if (c !== null) {
      if (a >= 1e3 && a <= 9999) push(a, b, c, used);
      else {
        const ny = normalizeYear(c, today.year);
        if (ny !== null) pushPair(a, b, ny, used);
      }
    } else if (a >= 1e3 && a <= 9999 && b >= 1 && b <= 12) {
      const isEnd = timeFavor === "end";
      push(a, b, isEnd ? daysInMonth(a, b) : 1, used, {
        exD: false,
        boundary: isEnd ? "endOfMonth" : "startOfMonth"
      });
    } else {
      pushPair(a, b, null, used);
    }
  }
  const yearNums = numToks.filter((t) => t.value >= 1e3 && t.value <= 9999).map((t) => ({ pos: t.pos, orig: t.orig, value: t.value, isShort: false }));
  const shortYears = numToks.filter((t) => t.len === 2 && t.value >= 0 && t.value <= 99).map((t) => ({
    pos: t.pos,
    orig: t.orig,
    value: normalizeYear(t.value, today.year) ?? 2e3 + t.value,
    isShort: true
  }));
  const allYears = [...yearNums, ...shortYears];
  if (monthToks.length && dayToks.length) {
    for (const mt of monthToks) {
      for (const m of mt.months) {
        for (const dt of dayToks) {
          const years = allYears.filter((t) => t.pos !== dt.pos);
          if (years.length) {
            for (const yt of years) {
              const posPen = !yt.isShort ? 0 : mt.pos < yt.pos && yt.pos < dt.pos ? 2 : yt.pos < dt.pos ? order === "YMD" ? 0 : 1 : order === "YMD" ? 1 : 0;
              push(yt.value, m.month, dt.value, /* @__PURE__ */ new Set([mt.orig, dt.orig, yt.orig]), {
                pen: m.pen + posPen,
                part: m.part
              });
            }
          } else {
            pushYearless(m.month, dt.value, /* @__PURE__ */ new Set([mt.orig, dt.orig]), false, m.pen, m.part);
          }
        }
      }
    }
  } else if (monthToks.length) {
    const hasOutDay = numToks.some((t) => t.value >= 32 && t.value < 1e3);
    if (numToks.some((t) => t.value === 0) || yearNums.length > 0 && hasOutDay) {
      if (diag) diag.bad = true;
    } else if (!separated.length && !hasOutDay && numToks.length === yearNums.length) {
      for (const mt of monthToks) {
        if (mt.len < 3) continue;
        for (const m of mt.months) {
          if (m.part) continue;
          const entries = yearNums.length ? yearNums.map((y) => ({
            year: y.value,
            exY: true,
            yOrig: (
              /** @type {number | null} */
              y.orig
            ),
            pen: 0
          })) : resolveYears(m.month < today.month, today.year, dayFavor).map((year, idx) => ({
            year,
            exY: false,
            yOrig: (
              /** @type {number | null} */
              null
            ),
            pen: idx * 2
          }));
          for (const e of entries) {
            const used = /* @__PURE__ */ new Set([mt.orig, ...e.yOrig !== null ? [e.yOrig] : []]);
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
  if (!monthToks.length && !separated.length) {
    if (yearNums.length === 1 && yearNums[0] && !dayToks.length && numToks.length === 1) {
      const isEnd = timeFavor === "end";
      push(yearNums[0].value, isEnd ? 12 : 1, isEnd ? 31 : 1, /* @__PURE__ */ new Set([yearNums[0].orig]), {
        exM: false,
        exD: false,
        boundary: isEnd ? "endOfYear" : "startOfYear"
      });
    }
    const nonYear = numToks.filter((t) => t.value < 1e3);
    if (nonYear.length >= 2 && nonYear[0] && nonYear[1]) {
      const [first, second] = nonYear;
      const fy = yearNums[0] || (nonYear.length >= 3 ? shortYears.find((t) => t.pos !== first.pos && t.pos !== second.pos) || null : null);
      pushPair(
        first.value,
        second.value,
        fy ? fy.value : null,
        /* @__PURE__ */ new Set([first.orig, second.orig, ...fy ? [fy.orig] : []])
      );
    }
    if (dayToks[0] && !weekdayToks.length) {
      const fd = dayToks[0];
      const fy = yearNums[0] || null;
      push(
        fy ? fy.value : today.year,
        today.month,
        fd.value,
        /* @__PURE__ */ new Set([fd.orig, ...fy ? [fy.orig] : []]),
        { exY: Boolean(fy), exM: false }
      );
    }
  }
  if (!separated.length && !hadNamedSep && !numToks.length && !dayToks.length && weekdayToks.length) {
    for (const wt of weekdayToks) {
      for (const w of wt.weekdays) {
        const past = getWeekdayDate(today, w.weekday, "past");
        const up = getWeekdayDate(today, w.weekday, "future");
        const cands = w.weekday === today.weekday ? dayFavor === "future" ? [up, today, shiftDate(today, { days: -7 })] : [shiftDate(today, { days: -7 }), today, up] : dayFavor === "future" ? [up, past] : [past, up];
        cands.forEach(
          (c, idx) => push(c.year, c.month, c.day, /* @__PURE__ */ new Set([wt.orig]), {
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
  if (diag && (separated.length || hadNamedSep) && !out.length) diag.bad = true;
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
var formatDateTimeLabel = (y, m, d, h, min, s, ms, tz, allowS, allowMs) => `${toDateLabel(y, m, d)} - ${toTimeLabel(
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
function isWithinBounds(s, min, max) {
  const v = s.mode === "date" ? Date.UTC(s.year, s.month - 1, s.day) : Date.parse(s.value);
  return !Number.isNaN(v) && (min === null || v >= min) && (max === null || v <= max);
}
function getOutOfBoundsInfo(items, opts) {
  const { min, max, minIso, maxIso, mode, timezone, allowS, allowMs } = opts;
  if (min !== null && max !== null && min > max) return void 0;
  let belowMin = false;
  let aboveMax = false;
  for (const s of items) {
    const v = s.mode === "date" ? Date.UTC(s.year, s.month - 1, s.day) : Date.parse(s.value);
    if (Number.isNaN(v)) continue;
    if (min !== null && v < min) belowMin = true;
    if (max !== null && v > max) aboveMax = true;
  }
  return {
    minLabel: belowMin ? formatBoundLabel(minIso, mode, timezone, allowS || allowMs) : null,
    maxLabel: aboveMax ? formatBoundLabel(maxIso, mode, timezone, allowS || allowMs) : null
  };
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
function buildBoundarySuggestion(dc, opts, today, { boundary, score, inferredTime, srcTz }) {
  const { mode, timezone, now, allowS, allowMs } = opts;
  const base = {
    timezone,
    mode,
    score,
    inferredYear: !dc.exY,
    inferredMonth: !dc.exM,
    inferredDay: !dc.exD,
    inferredBoundary: boundary,
    inferredTime
  };
  if (mode === "date") {
    const value = formatISODate(dc);
    const rel2 = formatRelativeHint(dc.year, dc.month, dc.day, value, true, today, now, mode);
    return makeSuggestion(
      {
        ...base,
        label: toParsedDateLabel(dc, today),
        hint: [dc.orderTag, boundaryLabel(boundary), rel2].filter(Boolean).join(" \xB7 "),
        value,
        year: dc.year,
        month: dc.month,
        day: dc.day
      },
      today,
      now
    );
  }
  const [hour, minute, second, millisecond] = boundary.startsWith("end") ? [23, 59, 59, 999] : [0, 0, 0, 0];
  const res = resolveZonedDateTime(
    { year: dc.year, month: dc.month, day: dc.day, hour, minute, second },
    millisecond,
    srcTz,
    true
  );
  if (!res.iso) return null;
  const { parts: p, conv } = projectToTimeZone(
    res.iso,
    srcTz,
    timezone,
    res.parts || { year: dc.year, month: dc.month, day: dc.day, hour, minute, second, millisecond }
  );
  const rel = formatRelativeHint(p.year, p.month, p.day, res.iso, inferredTime, today, now, mode);
  return makeSuggestion(
    {
      ...base,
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
      ) : `${toParsedDateLabel(dc, today)} - ${boundaryLabel(boundary)} (${timezone})`,
      hint: dc.orderTag ? `${dc.orderTag} \xB7 ${rel}` : rel,
      value: res.iso,
      ...p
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
    timezone: resolveTimezone(options.timezone),
    order: resolveDateOrder(options.dateOrder || "DMY", options.locale),
    allowS: Boolean(options.allowSeconds),
    allowMs: Boolean(options.allowMilliseconds),
    min: toComparableValue(options.minValue, mode),
    max: toComparableValue(options.maxValue, mode),
    minIso: options.minValue,
    maxIso: options.maxValue,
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
  const lastTok = tokens[lastIdx] || "";
  const tzMatch = lastTok.match(/^\(([^()]+)\)$/);
  const rawTz = tzMatch?.[1] || (tokens.length > 1 && (/^(utc|gmt)$/.test(lastTok) || /^[a-z][a-z_+-]+\/[a-z][a-z0-9_+-]+(?:\/[a-z0-9_+-]+)?$/.test(lastTok)) ? lastTok : "");
  if (rawTz) {
    const canonical = resolveCanonicalTimeZone(rawTz, defaultTz);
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
    explicitBoundary = makeBoundary(t, third);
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
    {
      score: 140,
      timezone,
      mode,
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: mode === "date",
      ...mode === "date" ? {
        label: toDateLabel(target.year, target.month, target.day),
        value: formatISODate(target),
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
        ...target
      }
    },
    today,
    opts.now
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return {
    suggestion: ok ? suggestion : null,
    detail: ok ? null : "out_of_bounds",
    bounds: ok ? void 0 : getOutOfBoundsInfo([suggestion], opts)
  };
}
function parseRelativeTimeSuggestion(input, opts) {
  const isNow = input === "now" || input === "right now";
  let deltaMs = 0;
  let hadSec = false;
  if (!isNow) {
    const offset = matchRelativeOffset(input);
    if (!offset) return null;
    const unitMs = timeUnitMs(offset.unit);
    if (!unitMs) return null;
    deltaMs = offset.sign * offset.amount * unitMs;
    hadSec = unitMs === 1e3;
  }
  if (opts.mode !== "datetime") return { suggestion: null, detail: "time_not_allowed" };
  if (hadSec && !opts.allowS && !opts.allowMs) return { suggestion: null, detail: null };
  const { now, timezone, allowS, allowMs, min, max } = opts;
  const rawMs = now.getTime();
  const baseMs = allowMs ? rawMs : allowS || hadSec ? Math.floor(rawMs / 1e3) * 1e3 : Math.floor(rawMs / 6e4) * 6e4;
  const epochMs = baseMs + deltaMs;
  const z = getZonedParts(epochMs, timezone);
  const ms = new Date(epochMs).getUTCMilliseconds();
  const today = getCalendarDateInTimeZone(now, timezone);
  const suggestion = makeSuggestion(
    {
      label: formatDateTimeLabel(
        z.year,
        z.month,
        z.day,
        z.hour,
        z.minute,
        z.second,
        ms,
        timezone,
        allowS || hadSec,
        allowMs
      ),
      value: new Date(epochMs).toISOString(),
      score: 135,
      timezone,
      mode: "datetime",
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: false,
      ...isNow ? { hint: "now" } : {},
      ...z,
      millisecond: ms
    },
    today,
    now
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return {
    suggestion: ok ? suggestion : null,
    detail: ok ? null : "out_of_bounds",
    bounds: ok ? void 0 : getOutOfBoundsInfo([suggestion], opts)
  };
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
  const today = getCalendarDateInTimeZone(now, timezone);
  if (!normalized) {
    if (!includeDefault || inverted)
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    const boundary = mode === "date" ? "none" : timeFavor === "end" ? "endOfDay" : "startOfDay";
    const makeDefault = (d) => buildBoundarySuggestion(
      makeParsedDate(d, /* @__PURE__ */ new Set(), { exY: false, exM: false, exD: false }),
      opts,
      today,
      { boundary, score: -1e3, inferredTime: true, srcTz: timezone }
    );
    let def = makeDefault(getCalendarDateInTimeZone(defaultDate, timezone));
    if (def && !isWithinBounds(def, min, max)) {
      const defVal = mode === "date" ? Date.UTC(def.year, def.month - 1, def.day) : Date.parse(def.value);
      const bound = min !== null && defVal < min ? min : max;
      if (bound !== null) {
        const bd = new Date(bound);
        const boundDate = mode === "date" ? { year: bd.getUTCFullYear(), month: bd.getUTCMonth() + 1, day: bd.getUTCDate() } : getCalendarDateInTimeZone(bd, timezone);
        const clampedDay = makeDefault(boundDate);
        if (clampedDay && isWithinBounds(clampedDay, min, max)) {
          def = clampedDay;
        } else if (mode === "datetime") {
          const z = getZonedParts(bound, timezone);
          const ms = bd.getUTCMilliseconds();
          def = makeSuggestion(
            {
              label: formatDateTimeLabel(
                z.year,
                z.month,
                z.day,
                z.hour,
                z.minute,
                z.second,
                ms,
                timezone,
                allowS,
                allowMs
              ),
              value: bd.toISOString(),
              score: -1e3,
              timezone,
              mode,
              inferredYear: true,
              inferredMonth: true,
              inferredDay: true,
              inferredTime: true,
              ...z,
              millisecond: ms
            },
            today,
            now
          );
        } else {
          def = null;
        }
      }
    }
    return {
      suggestions: def && isWithinBounds(def, min, max) ? [def] : [],
      invalidDetail: null,
      invalidTimezone: null
    };
  }
  const iso = parseISODateTimeSuggestion(normalized, opts);
  if (iso) {
    return {
      suggestions: iso.suggestion ? [iso.suggestion] : [],
      invalidDetail: iso.detail,
      invalidTimezone: iso.detail === "dst_gap" ? timezone : null,
      bounds: iso.bounds
    };
  }
  const relTime = parseRelativeTimeSuggestion(normalized, opts);
  if (relTime) {
    return {
      suggestions: relTime.suggestion ? [relTime.suggestion] : [],
      invalidDetail: relTime.detail,
      invalidTimezone: null,
      bounds: relTime.bounds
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
  const diag = { bad: false };
  let dateCands = parseDateCandidates(tokens, consumed, today, order, effFavor, dayFavor, diag);
  if (mode === "datetime" && !timeCands.length) {
    for (let i = tokens.length - 1; i >= 0; i -= 1) {
      if (consumed.has(i)) continue;
      const t = normalizeToken(tokens[i] || "");
      const h = toInt(t);
      if (h === null || h > 23 || t.length > 2) continue;
      const unusedByDates = dateCands.length > 0 && dateCands.every((dc) => !dc.used.has(i) && (dc.exM || dc.weekday != null));
      if (!unusedByDates && dateCands.length > 0) continue;
      let nextDates = dateCands;
      if (!nextDates.length) {
        const tryConsumed = new Set(consumed);
        addTimeIndices(tokens, /* @__PURE__ */ new Set([i]), tryConsumed);
        if (tryConsumed.size >= tokens.length) continue;
        nextDates = parseDateCandidates(tokens, tryConsumed, today, order, effFavor, dayFavor);
      }
      if (nextDates.length) {
        const parsedHours = parseTimeFields(
          t,
          void 0,
          void 0,
          void 0,
          null,
          allowS,
          allowMs
        );
        if (parsedHours.length) {
          dateCands = nextDates;
          for (const item of parsedHours) timeCands.push({ ...item, used: /* @__PURE__ */ new Set([i]) });
          addTimeIndices(tokens, /* @__PURE__ */ new Set([i]), consumed);
          break;
        }
      }
    }
  }
  if (!dateCands.length && mode === "datetime" && consumed.size === tokens.length && (timeCands.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")) {
    const fallbackDay = sourceTimezone !== timezone ? getCalendarDateInTimeZone(now, sourceTimezone) : today;
    dateCands = [makeParsedDate(fallbackDay, /* @__PURE__ */ new Set(), { exY: false, exM: false, exD: false })];
  }
  if (!dateCands.length) {
    const timeOnlyInDateMode = mode === "date" && consumed.size === tokens.length && (timeCands.length > 0 || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay");
    return {
      suggestions: [],
      invalidDetail: diag.bad ? "invalid_date" : timeOnlyInDateMode ? "time_not_allowed" : null,
      invalidTimezone: null
    };
  }
  const suggestions = [];
  const seen = /* @__PURE__ */ new Set();
  let sawDstGap = false;
  for (const dc of dateCands) {
    const baseUsed = /* @__PURE__ */ new Set([...dc.used, ...hintIndices]);
    const baseIgnored = Math.max(0, tokens.length - baseUsed.size);
    if (mode === "datetime" && timeCands.length) {
      for (const tc of timeCands) {
        const rawParts = {
          year: dc.year,
          month: dc.month,
          day: dc.day,
          hour: tc.hour,
          minute: tc.minute,
          second: tc.second
        };
        const res = resolveZonedDateTime(rawParts, tc.millisecond, sourceTimezone);
        if (!res.iso) {
          if (res.dstGap) sawDstGap = true;
          continue;
        }
        if (seen.has(res.iso)) continue;
        seen.add(res.iso);
        const used = new Set(baseUsed);
        addTimeIndices(tokens, tc.used, used);
        const { parts: p, conv } = projectToTimeZone(res.iso, sourceTimezone, timezone, {
          ...rawParts,
          millisecond: tc.millisecond
        });
        const dLbl = conv ? toDateLabel(p.year, p.month, p.day) : toParsedDateLabel(dc, today);
        const rel = formatRelativeHint(p.year, p.month, p.day, res.iso, false, today, now, mode);
        suggestions.push(
          makeSuggestion(
            {
              timezone,
              mode,
              inferredYear: !dc.exY,
              inferredMonth: !dc.exM,
              inferredDay: !dc.exD,
              label: `${dLbl} - ${toTimeLabel(p.hour, p.minute, p.second, p.millisecond, tc.hadS, tc.hadMs)} (${timezone})`,
              hint: dc.orderTag ? `${dc.orderTag} \xB7 ${rel}` : rel,
              value: res.iso,
              score: scoreCandidate(
                dc,
                true,
                tc.assumed,
                Math.max(0, tokens.length - used.size),
                mode
              ),
              inferredTime: false,
              ...p
            },
            today,
            now
          )
        );
      }
      continue;
    }
    const boundary = mode === "date" ? dc.boundary : explicitBoundary || (dc.boundary === "none" ? effFavor === "end" ? "endOfDay" : "startOfDay" : dc.boundary);
    const score = scoreCandidate(dc, false, false, baseIgnored, mode) + (mode === "datetime" && (boundary === "startOfYear" || boundary === "endOfYear") ? 1 : 0);
    const s = buildBoundarySuggestion(dc, opts, today, {
      boundary,
      score,
      inferredTime: mode === "date" || !explicitBoundary,
      srcTz: sourceTimezone
    });
    if (s && !seen.has(s.value)) {
      seen.add(s.value);
      suggestions.push(s);
    }
  }
  const sliced = (inverted ? [] : suggestions.filter((s) => isWithinBounds(s, min, max))).sort(
    (a, b) => b.score - a.score || a.year - b.year || a.month - b.month || a.day - b.day || a.hour - b.hour || a.minute - b.minute || a.second - b.second || a.millisecond - b.millisecond || a.label.localeCompare(b.label)
  ).slice(0, maxOpts);
  const invalidDetail = sliced.length ? null : suggestions.length ? "out_of_bounds" : sawDstGap ? "dst_gap" : diag.bad ? "invalid_date" : null;
  return {
    suggestions: sliced,
    invalidDetail,
    invalidTimezone: invalidDetail === "dst_gap" ? sourceTimezone : null,
    bounds: invalidDetail === "out_of_bounds" ? getOutOfBoundsInfo(suggestions, opts) : void 0
  };
}
function parseDate(input, options = {}) {
  const isEmpty = !normalizeInput(input || "");
  const parsed = parsePointInput(input, resolveParserOptions(options));
  const isValid = isEmpty ? !options.required : parsed.suggestions.length > 0;
  const invalidDetail = isEmpty || isValid ? null : parsed.invalidDetail;
  return {
    suggestions: parsed.suggestions,
    isEmpty,
    isValid,
    reason: isValid ? null : isEmpty ? "empty" : "invalid",
    invalidDetail,
    error: formatInvalidDateMessage(invalidDetail, parsed.invalidTimezone, parsed.bounds)
  };
}
var GHOST_UNITS = ["minute", "hour", "day", "week", "month", "year"];
var GHOST_PLURAL_UNITS = GHOST_UNITS.map((u) => `${u}s`);
var GHOST_GENERAL_WORDS = [
  ...RELATIVE_DAY_KEYS,
  ...WEEKDAY_KEYS,
  ...MONTH_KEYS,
  ...WEEKDAY_DIRECTION_KEYS,
  "this",
  "from",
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
    candidates = prevNum === 1 ? [...GHOST_UNITS, ...isDigit ? MONTH_KEYS : []] : isDigit && prevNum <= 31 ? [...GHOST_PLURAL_UNITS, ...MONTH_KEYS] : prev === "couple" ? [...GHOST_PLURAL_UNITS, "of"] : GHOST_PLURAL_UNITS;
    minLen = 1;
  } else if (/^(start|beginning|begin|end)$/.test(prev)) {
    candidates = ["of"];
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
    candidates = [...WEEKDAY_KEYS, "week", "month", "year"];
  } else if (/^(seconds?|secs?|minutes?|mins?|hours?|hrs?|days?|weeks?|months?|years?)$/.test(prev)) {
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
function isoToDisplayLabel(value, options = {}) {
  if (!value) return "";
  const mode = options.mode || "date";
  const timezone = resolveTimezone(options.timezone);
  if (mode === "datetime" && Number.isNaN(Date.parse(value))) return "";
  const p = isoToCalendarParts(value, mode, timezone);
  if (!p) return "";
  if (options.labelFormatter) return options.labelFormatter({ ...p, timezone, mode });
  return mode === "date" ? toDateLabel(p.year, p.month, p.day) : formatDateTimeLabel(
    p.year,
    p.month,
    p.day,
    p.hour,
    p.minute,
    p.second,
    p.millisecond,
    timezone,
    Boolean(options.allowSeconds),
    Boolean(options.allowMilliseconds)
  );
}

// lib/PreactDatefield.jsx
var import_jsx_runtime4 = require("preact/jsx-runtime");
var Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [inherited, setInherited] = (0, import_hooks6.useState)(
    /** @type {{ dir: string | null, colorScheme: string | null }} */
    {
      dir: null,
      colorScheme: null
    }
  );
  (0, import_hooks6.useEffect)(() => {
    if (rootElementRef?.current && target && typeof window !== "undefined") {
      const rootStyle = window.getComputedStyle(rootElementRef.current);
      const targetStyle = window.getComputedStyle(target);
      setInherited({
        dir: rootStyle.direction !== targetStyle.direction ? rootStyle.direction : null,
        colorScheme: rootStyle.colorScheme && rootStyle.colorScheme !== targetStyle.colorScheme ? rootStyle.colorScheme : null
      });
    }
  }, [rootElementRef, target]);
  if (!target) return null;
  const needsWrap = Boolean(inherited.dir || inherited.colorScheme);
  return (0, import_compat2.createPortal)(
    needsWrap ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "div",
      {
        dir: (
          /** @type {"auto" | "rtl" | "ltr" | undefined} */
          inherited.dir || void 0
        ),
        style: {
          ...inherited.dir ? { direction: inherited.dir } : null,
          ...inherited.colorScheme ? { colorScheme: inherited.colorScheme } : null
        },
        children
      }
    ) : children,
    target
  );
};
var CalendarModalDialog = ({ dialogRef, theme, onClose, children }) => {
  (0, import_hooks6.useLayoutEffect)(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const scroller = (
      /** @type {HTMLElement} */
      document.scrollingElement || document.documentElement
    );
    const prevOverflow = scroller.style.overflow;
    scroller.style.overflow = "hidden";
    if (typeof dialog.showModal === "function" && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      scroller.style.overflow = prevOverflow;
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
    };
  }, [dialogRef]);
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled via dialog cancel event and PreactCalendar
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "dialog",
      {
        ref: dialogRef,
        className: cx(
          "PreactDatefield-calendarModal",
          theme !== "inherit" && `PreactDatefield--${theme}`
        ),
        "aria-label": "Choose date",
        onCancel: (e) => {
          e.preventDefault();
          onClose();
        },
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        },
        children
      }
    )
  );
};
function attachPopover(anchor, popper, { offset = 0, matchWidth = false } = {}) {
  const s = popper.style;
  const isRtl = window.getComputedStyle(anchor).direction === "rtl";
  s.position = "fixed";
  s.inset = "auto";
  s.margin = "0";
  const reset = () => {
    s.position = "";
    s.inset = "";
    s.top = "";
    s.left = "";
    s.right = "";
    s.margin = "";
    s.minWidth = "";
  };
  if (typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("anchor-name", "--a") && CSS.supports("position-try-fallbacks", "flip-block")) {
    const name = `--pdf-${anchor.id.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    anchor.style.setProperty("anchor-name", name);
    s.setProperty("position-anchor", name);
    s.top = "anchor(bottom)";
    if (offset) s.marginTop = `${offset}px`;
    if (isRtl) s.right = "anchor(right)";
    else s.left = "anchor(left)";
    s.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline");
    if (matchWidth) s.minWidth = "anchor-size(width)";
    return () => {
      anchor.style.removeProperty("anchor-name");
      s.removeProperty("position-anchor");
      s.removeProperty("position-try-fallbacks");
      reset();
    };
  }
  const update = () => {
    const ar = anchor.getBoundingClientRect();
    if (matchWidth && ar.width) s.minWidth = `${ar.width}px`;
    const pr = popper.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const flipY = ar.bottom + offset + pr.height > vh && ar.top - offset - pr.height >= 0;
    const top = flipY ? ar.top - offset - pr.height : ar.bottom + offset;
    const rawLeft = isRtl ? ar.right - pr.width : ar.left;
    const left = vw > 0 ? Math.max(8, Math.min(rawLeft, vw - pr.width - 8)) : rawLeft;
    s.top = `${Math.max(0, top)}px`;
    s.left = `${left}px`;
  };
  update();
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
  ro?.observe(popper);
  window.addEventListener("scroll", update, true);
  window.addEventListener("resize", update);
  return () => {
    ro?.disconnect();
    window.removeEventListener("scroll", update, true);
    window.removeEventListener("resize", update);
    reset();
  };
}
var preventMouseDown = (e) => e.preventDefault();
var isUnambiguousMatch = (list) => {
  const s = list[0];
  return list.length === 1 && Boolean(s && !s.inferredYear && !s.inferredMonth && !s.inferredDay);
};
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
  theme = "inherit",
  tray = "auto",
  trayBreakpoint = "768px",
  trayLabel: trayLabelProp,
  showClearButton = false,
  quickPicks,
  portal,
  rootElementProps,
  inputProps = {},
  maxSuggestions = 10,
  showCalendar = true,
  calendar: calendarProp,
  firstDayOfWeek
}) => {
  const CalendarComponent = showCalendar ? calendarProp || PreactCalendar : null;
  const timezone = resolveTimezone(timezoneProp);
  const locale = resolveLocale(localeProp);
  const resolvedTimeFavor = (
    /** @type {DateBoundaryPreference} */
    timeFavor === "end" ? "end" : "start"
  );
  const autoId = (0, import_hooks6.useId)();
  const id = idProp || autoId;
  const [inputValue, setInputValue] = (0, import_hooks6.useState)("");
  const [getIsDropdownOpen, setIsDropdownOpen] = useLive(false);
  const [getIsCalendarOpen, setIsCalendarOpen] = useLive(false);
  const [getIsFocused, setIsFocused] = useLive(false);
  const [getIsTrayOpen, setIsTrayOpen] = useLive(false);
  const [announcement, setAnnouncement] = (0, import_hooks6.useState)("");
  const [isInvalid, setIsInvalid] = (0, import_hooks6.useState)(false);
  const [activeDescendantValue, setActiveDescendantValue] = (0, import_hooks6.useState)("");
  const [trayLabel, setTrayLabel] = (0, import_hooks6.useState)(trayLabelProp || "");
  const [listboxLabelId, setListboxLabelId] = (0, import_hooks6.useState)("");
  const [trayActiveInputValue, setTrayActiveInputValue] = (0, import_hooks6.useState)("");
  const optionsListboxRef = (0, import_hooks6.useRef)(
    /** @type {OptionsListboxRef | null} */
    null
  );
  const inputRef = (0, import_hooks6.useRef)(
    /** @type {HTMLInputElement | null} */
    null
  );
  const rootElementRef = (0, import_hooks6.useRef)(
    /** @type {HTMLDivElement | null} */
    null
  );
  const dropdownPopperRef = (0, import_hooks6.useRef)(
    /** @type {HTMLElement | null} */
    null
  );
  const calendarPopperRef = (0, import_hooks6.useRef)(
    /** @type {HTMLDivElement | null} */
    null
  );
  const calendarDialogRef = (0, import_hooks6.useRef)(
    /** @type {HTMLDialogElement | null} */
    null
  );
  const announceTimerRef = (0, import_hooks6.useRef)(
    /** @type {ReturnType<typeof setTimeout> | null} */
    null
  );
  const suppressFocusOpenRef = (0, import_hooks6.useRef)(false);
  const previousValidValueRef = (0, import_hooks6.useRef)(value || "");
  const lastCommittedRef = (0, import_hooks6.useRef)({ value: value || "", label: "" });
  const setValidity = (msg) => {
    inputRef.current?.setCustomValidity(msg);
    setIsInvalid(Boolean(msg));
  };
  const announce = (msg) => {
    if (announceTimerRef.current) {
      clearTimeout(announceTimerRef.current);
      announceTimerRef.current = null;
    }
    setAnnouncement(msg);
    if (msg) {
      announceTimerRef.current = setTimeout(() => {
        setAnnouncement("");
        announceTimerRef.current = null;
      }, 1500);
    }
  };
  (0, import_hooks6.useEffect)(
    () => () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    },
    []
  );
  (0, import_hooks6.useEffect)(() => {
    previousValidValueRef.current = value || "";
    if (!value) lastCommittedRef.current = { value: "", label: "" };
    if (value || !required) {
      inputRef.current?.setCustomValidity("");
      setIsInvalid(false);
    }
  }, [value, required]);
  const [isMobileScreen, setIsMobileScreen] = (0, import_hooks6.useState)(
    () => tray === "auto" && typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(`(max-width: ${trayBreakpoint})`).matches
  );
  (0, import_hooks6.useEffect)(() => {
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
  const labelOptions = (0, import_hooks6.useMemo)(
    () => ({ mode, timezone, allowSeconds, allowMilliseconds, labelFormatter }),
    [mode, timezone, allowSeconds, allowMilliseconds, labelFormatter]
  );
  const displayLabel = (0, import_hooks6.useMemo)(() => isoToDisplayLabel(value, labelOptions), [value, labelOptions]);
  const parserOptions = (0, import_hooks6.useMemo)(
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
  const parsed = (0, import_hooks6.useMemo)(
    () => parseDate(activeInputValue, parserOptions),
    [activeInputValue, parserOptions]
  );
  const resolvedQuickPicks = (0, import_hooks6.useMemo)(() => {
    if (activeInputValue.trim() || !quickPicks?.length) return null;
    const qpOpts = { ...parserOptions, includeDefaultOption: false, maxOptions: 1 };
    const seen = /* @__PURE__ */ new Set();
    const pickedSuggestions = [];
    const pickedOptions = [];
    for (const item of quickPicks) {
      const raw = typeof item === "string" ? item : item?.value;
      if (!raw?.trim()) continue;
      const match = parseDate(raw, qpOpts).suggestions[0];
      if (!match || seen.has(match.value)) continue;
      seen.add(match.value);
      const formatted = labelFormatter ? labelFormatter(match) : match.label;
      const customLabel = typeof item === "string" ? "" : item.label || "";
      const customHint = typeof item === "string" ? void 0 : item.hint;
      pickedSuggestions.push(match);
      pickedOptions.push({
        label: customLabel || formatted,
        hint: customHint !== void 0 ? customHint : customLabel ? formatted : match.hint,
        value: match.value
      });
      if (pickedOptions.length >= maxSuggestions) break;
    }
    return pickedOptions.length ? { suggestions: pickedSuggestions, options: pickedOptions } : null;
  }, [activeInputValue, quickPicks, parserOptions, labelFormatter, maxSuggestions]);
  const suggestions = resolvedQuickPicks ? resolvedQuickPicks.suggestions : parsed.suggestions;
  const filteredOptions = (0, import_hooks6.useMemo)(
    () => resolvedQuickPicks ? resolvedQuickPicks.options : suggestions.map((s) => ({
      label: labelFormatter ? labelFormatter(s) : s.label,
      hint: s.hint,
      value: s.value
    })),
    [resolvedQuickPicks, suggestions, labelFormatter]
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = (0, import_hooks6.useMemo)(
    () => shouldUseTray || !getIsFocused() || !hasEditedInput ? "" : getDateGhostCompletion(inputValue),
    [shouldUseTray, getIsFocused, hasEditedInput, inputValue]
  );
  const [isGhostOverflowing, setIsGhostOverflowing] = (0, import_hooks6.useState)(false);
  (0, import_hooks6.useLayoutEffect)(() => {
    const el = inputRef.current;
    if (!ghostTail || !inputValue || !el) {
      setIsGhostOverflowing(false);
      return;
    }
    setIsGhostOverflowing(el.scrollWidth > el.clientWidth + 1 || el.scrollLeft > 0);
  }, [ghostTail, inputValue]);
  const visibleGhostTail = isGhostOverflowing ? "" : ghostTail;
  const noOptionsFound = parsed.error || "No dates found";
  (0, import_hooks6.useLayoutEffect)(() => {
    const el = typeof document !== "undefined" ? inputRef.current : null;
    const labelledBy = el?.getAttribute("aria-labelledby") || "";
    const forLabel = el?.id ? document.querySelector(`label[for="${el.id}"]`) : null;
    const wrapLabel = el?.closest("label") || null;
    const labelEl = labelledBy && document.getElementById(labelledBy) || forLabel || wrapLabel;
    setListboxLabelId(labelledBy || labelEl?.id || "");
    if (trayLabelProp) {
      setTrayLabel(trayLabelProp);
      return;
    }
    if (!el) return;
    const label = labelEl?.textContent || el.getAttribute("aria-label") || el.getAttribute("title") || "";
    setTrayLabel(label.trim());
  }, [trayLabelProp]);
  const isListOpen = shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen();
  const closeDropdown = () => {
    setIsDropdownOpen(false);
    optionsListboxRef.current?.clearActiveDescendant();
  };
  (0, import_hooks6.useLayoutEffect)(() => {
    if (shouldUseTray || !rootElementRef.current) return;
    if (getIsDropdownOpen() && dropdownPopperRef.current) {
      return attachPopover(rootElementRef.current, dropdownPopperRef.current, {
        offset: 2,
        matchWidth: true
      });
    }
    if (getIsCalendarOpen() && CalendarComponent && calendarPopperRef.current) {
      return attachPopover(rootElementRef.current, calendarPopperRef.current, { offset: 4 });
    }
  }, [getIsDropdownOpen, getIsCalendarOpen, CalendarComponent, shouldUseTray]);
  const finalizeInputRef = (0, import_hooks6.useRef)(() => {
  });
  (0, import_hooks6.useEffect)(() => {
    if (!getIsCalendarOpen() || !CalendarComponent || shouldUseTray) return;
    const onOutside = (e) => {
      const t = (
        /** @type {Node | null} */
        e.target
      );
      if (t && !rootElementRef.current?.contains(t) && !calendarPopperRef.current?.contains(t)) {
        setIsCalendarOpen(false);
        finalizeInputRef.current();
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("focusin", onOutside);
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
    if (inputRef.current) inputRef.current.value = canonicalLabel;
    setValidity("");
    announce(`Selected ${canonicalLabel}`);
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
  };
  const closeTray = () => {
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    suppressFocusOpenRef.current = true;
    inputRef.current?.focus();
  };
  const applyEditedInput = (next, moveCaret = false) => {
    lastCommittedRef.current = { value: "", label: "" };
    setValidity("");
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
    if (!visibleGhostTail) return false;
    applyEditedInput(inputValue + visibleGhostTail, true);
    return true;
  };
  const handleInputFocus = () => {
    setIsFocused(true);
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    if (getIsCalendarOpen()) setIsCalendarOpen(false);
    if (shouldUseTray) {
      openTray();
    } else {
      if (value) inputRef.current?.select();
      setIsDropdownOpen(true);
    }
  };
  const finalizeInput = () => {
    const wasFocused = getIsFocused();
    setIsFocused(false);
    closeDropdown();
    const input = inputRef.current;
    const text = input?.value?.trim() || "";
    if (!text) {
      clearCommitted();
      if (value !== "") onChange("");
      setValidity(required ? "Please select a date" : "");
    } else if (text === displayLabel || lastCommittedRef.current.value && text === lastCommittedRef.current.label) {
      setValidity("");
    } else {
      const res = text === activeInputValue.trim() ? parsed : parseDate(text, parserOptions);
      const best = isUnambiguousMatch(res.suggestions) && !getDateGhostCompletion(text) ? res.suggestions[0] : null;
      if (best) {
        commitValue(best.value, labelFormatter ? labelFormatter(best) : best.label, false);
      } else if (previousValidValueRef.current) {
        const prevLabel = isoToDisplayLabel(previousValidValueRef.current, labelOptions);
        setInputValue(prevLabel);
        setValidity("");
        announce(
          res.suggestions.length ? `Reverted to ${prevLabel}` : `Invalid date, reverted to ${prevLabel}`
        );
      } else {
        setInputValue("");
        if (value !== "") onChange("");
        setValidity(
          required ? res.error || (res.suggestions.length ? "Please select a date" : "Please enter a valid date") : ""
        );
        announce(
          res.suggestions.length ? "Date not selected, cleared" : `${res.error || "Invalid date"}, cleared`
        );
      }
    }
    if (wasFocused && onBlurProp && input) onBlurProp(new FocusEvent("blur"));
  };
  finalizeInputRef.current = finalizeInput;
  const handleInputBlur = () => {
    if (getIsTrayOpen() || getIsCalendarOpen()) return;
    finalizeInput();
  };
  const handleKeyDown = (e, isTray = false) => {
    if (shouldUseTray && !isTray) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        openTray();
      }
      return;
    }
    const navMethod = NAV_KEY_METHOD[e.key];
    if (navMethod) {
      const isHomeEnd = e.key === "Home" || e.key === "End";
      const isEmpty = !(isTray ? trayActiveInputValue : inputValue);
      if (isHomeEnd && (!e.ctrlKey && !isEmpty || !isTray && !getIsDropdownOpen())) return;
      e.preventDefault();
      if (!isTray && !isHomeEnd) setIsDropdownOpen(true);
      optionsListboxRef.current?.[navMethod]();
      return;
    }
    if (!isTray && e.key === "ArrowRight") {
      const input = inputRef.current;
      if (visibleGhostTail && input && input.selectionStart === inputValue.length && input.selectionEnd === inputValue.length) {
        e.preventDefault();
        acceptGhostCompletion();
      }
    } else if (e.key === "Enter") {
      if (isTray) {
        e.preventDefault();
        if (!optionsListboxRef.current?.selectActive() && !trayActiveInputValue.trim()) {
          clearCommitted();
          if (value !== "") onChange("");
          closeTray();
        }
      } else if (getIsDropdownOpen()) {
        e.preventDefault();
        optionsListboxRef.current?.selectActive();
      }
    } else if (e.key === "Escape") {
      if (isTray) {
        e.preventDefault();
        e.stopPropagation();
        closeTray();
      } else if (getIsDropdownOpen()) {
        e.preventDefault();
        e.stopPropagation();
        setInputValue(displayLabel);
        closeDropdown();
      }
    }
  };
  const closeCalendar = (restoreFocus = true) => {
    if (calendarDialogRef.current?.open && typeof calendarDialogRef.current.close === "function") {
      calendarDialogRef.current.close();
    }
    setIsCalendarOpen(false);
    if (restoreFocus && inputRef.current) {
      suppressFocusOpenRef.current = true;
      inputRef.current.focus();
    } else {
      finalizeInput();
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
    announce("Date cleared");
    setValidity(required ? "Please select a date" : "");
    if (inputRef.current && document.activeElement !== inputRef.current) {
      suppressFocusOpenRef.current = true;
      inputRef.current.focus();
    }
  };
  (0, import_hooks6.useLayoutEffect)(() => {
    if (!getIsFocused()) setInputValue(displayLabel);
  }, [displayLabel, getIsFocused]);
  const activeDescendantId = activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : void 0;
  const listboxLabelledBy = shouldUseTray ? trayLabel ? `${id}-tray-label` : void 0 : listboxLabelId || void 0;
  const listboxAriaLabel = listboxLabelledBy ? void 0 : trayLabel || "Date suggestions";
  const optionsListbox = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
      isError: Boolean(parsed.error),
      theme,
      isOpen: isListOpen,
      shouldUseTray,
      ariaLabelledBy: listboxLabelledBy,
      ariaLabel: listboxAriaLabel,
      setDropdownRef: (el) => {
        dropdownPopperRef.current = el;
      }
    }
  );
  const calendarElement = CalendarComponent && getIsCalendarOpen() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
      autoFocus: true,
      showCloseButton: shouldUseTray,
      inNativeDialog: shouldUseTray
    }
  ) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "div",
    {
      className: cx(
        className,
        "PreactDatefield",
        disabled && "PreactDatefield--disabled",
        theme !== "inherit" && `PreactDatefield--${theme}`
      ),
      onClick: () => openOrToggleList(false),
      id: `${id}-root`,
      ref: rootElementRef,
      ...rootElementProps,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "div",
          {
            className: cx("PreactDatefield-field", disabled && "PreactDatefield-field--disabled"),
            onMouseDown: (e) => {
              if (!disabled && e.target !== inputRef.current) e.preventDefault();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "PreactDatefield-inputWrap", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
                    "aria-autocomplete": shouldUseTray ? void 0 : "list",
                    "aria-expanded": shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen(),
                    "aria-haspopup": shouldUseTray ? "dialog" : "listbox",
                    "aria-controls": shouldUseTray ? `${id}-tray-modal` : `${id}-options-listbox`,
                    "aria-activedescendant": shouldUseTray ? void 0 : activeDescendantId,
                    "aria-invalid": isInvalid || hasEditedInput && Boolean(parsed.error) ? "true" : void 0,
                    readOnly: shouldUseTray,
                    inputMode: shouldUseTray ? "none" : void 0,
                    autocomplete: "off",
                    disabled,
                    required: required && !value,
                    ...inputProps
                  }
                ),
                visibleGhostTail ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "PreactDatefield-ghost", "aria-hidden": "true", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "PreactDatefield-ghostTyped", children: inputValue }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "PreactDatefield-ghostTail", children: visibleGhostTail })
                ] }) : null
              ] }),
              !disabled && showClearButton && value ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  className: "PreactDatefield-clearButton",
                  "aria-label": "Clear date",
                  onMouseDown: preventMouseDown,
                  onClick: handleClearValue,
                  children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: "\u2715" })
                }
              ) : null,
              CalendarComponent ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                CalendarButton,
                {
                  disabled,
                  className: getIsCalendarOpen() ? "PreactDatefield-calendarButton--open" : void 0,
                  "aria-expanded": getIsCalendarOpen(),
                  "aria-haspopup": "dialog",
                  "aria-controls": `${id}-calendar`,
                  onMouseDown: preventMouseDown,
                  onClick: handleCalendarToggle
                }
              ) : null,
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
                  children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "svg",
                    {
                      className: cx("PreactDatefield-chevron", isListOpen && "PreactDatefield-chevron--open"),
                      viewBox: "0 0 24 24",
                      width: "24",
                      height: "24",
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M7 10l5 5 5-5z" })
                    }
                  )
                }
              ),
              formSubmitCompatible ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { type: "hidden", name, value: value || "" }) : null
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Portal, { parent: portal, rootElementRef, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          shouldUseTray ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            TraySearchList_default,
            {
              id,
              isOpen: getIsTrayOpen(),
              onClose: closeTray,
              trayLabel,
              theme,
              placeholder: effectivePlaceholder,
              value: trayActiveInputValue,
              onInputChange: setTrayActiveInputValue,
              onKeyDown: (e) => handleKeyDown(e, true),
              onOpenCalendar: CalendarComponent ? () => {
                if (disabled) return;
                setIsTrayOpen(false);
                setTrayActiveInputValue("");
                setIsCalendarOpen(true);
              } : void 0,
              activeDescendantId,
              isInvalid: Boolean(parsed.error),
              children: optionsListbox
            }
          ) : optionsListbox,
          calendarElement ? shouldUseTray ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CalendarModalDialog,
            {
              dialogRef: calendarDialogRef,
              theme,
              onClose: () => closeCalendar(true),
              children: calendarElement
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { ref: calendarPopperRef, className: "PreactDatefield-calendarPopper", children: calendarElement }) : null
        ] }) })
      ]
    }
  );
};
var PreactDatefield_default = PreactDatefield;
//# sourceMappingURL=PreactDatefield.js.map
