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
  getDateGhostCompletion,
  getFirstDayOfWeek,
  getLocalizedDayAriaLabel,
  getLocalizedMonthLabel,
  getLocalizedMonths,
  getLocalizedWeekdays,
  getShortTimeZoneName,
  isCalendarDateAllowed,
  isoToCalendarParts,
  isoToDisplayLabel,
  pad,
  parseDate,
  resolveLocale,
  resolveTimezone,
  shiftDate,
  startOfWeek
} from "./chunk-7RLDQWCA.js";

// lib/PreactDatefield.jsx
import { createPortal } from "preact/compat";
import { useEffect as useEffect3, useId as useId2, useLayoutEffect as useLayoutEffect3, useMemo as useMemo3, useRef as useRef5, useState as useState5 } from "preact/hooks";

// lib/OptionsListbox.jsx
import { forwardRef } from "preact/compat";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState
} from "preact/hooks";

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
    isError = false,
    theme,
    isOpen,
    shouldUseTray,
    ariaLabelledBy,
    ariaLabel,
    setDropdownRef
  }, ref) => {
    const [activeDescendant, setActiveDescendant] = useState("");
    const listRef = useRef(
      /** @type {HTMLDivElement | null} */
      null
    );
    const resolvedActive = isOpen ? filteredOptions.some((o) => o.value === activeDescendant) ? activeDescendant : filteredOptions[0]?.value || "" : "";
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
    useLayoutEffect(() => {
      setActiveDescendant(isOpen ? filteredOptions[0]?.value || "" : "");
    }, [isOpen, filteredOptions]);
    useEffect(() => {
      onActiveDescendantChange?.(resolvedActive);
    }, [resolvedActive, onActiveDescendantChange]);
    if (!isOpen) return null;
    const hasOptions = filteredOptions.length > 0;
    return /* @__PURE__ */ jsx(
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
          return /* @__PURE__ */ jsxs(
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
                /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionLabel", children: option.label }),
                option.hint ? /* @__PURE__ */ jsx("span", { className: "PreactDatefield-optionHint", children: option.hint }) : null
              ]
            },
            option.value
          );
        }) : /* @__PURE__ */ jsx(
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
import { useEffect as useEffect2, useId, useMemo, useRef as useRef2, useState as useState2 } from "preact/hooks";
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "preact/jsx-runtime";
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
  const autoId = useId();
  const id = idProp || autoId;
  const timezone = resolveTimezone(timezoneProp);
  const locale = resolveLocale(localeProp);
  const firstDayOfWeek = firstDayProp ?? getFirstDayOfWeek(locale);
  const today = useMemo(
    () => getCalendarDateInTimeZone(now || /* @__PURE__ */ new Date(), timezone),
    [timezone, now]
  );
  const parsedValue = useMemo(
    () => isoToCalendarParts(value, mode, timezone),
    [value, mode, timezone]
  );
  const minDate = useMemo(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = useMemo(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const initialAnchor = parsedValue ? { year: parsedValue.year, month: parsedValue.month, day: parsedValue.day } : minDate && compareDates(today, minDate) < 0 ? { year: minDate.year, month: minDate.month, day: minDate.day } : maxDate && compareDates(today, maxDate) > 0 ? { year: maxDate.year, month: maxDate.month, day: maxDate.day } : today;
  const [viewMonth, setViewMonth] = useState2(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month
  }));
  const [focusedDate, setFocusedDate] = useState2(
    /** @type {PlainDate} */
    initialAnchor
  );
  const [announcement, setAnnouncement] = useState2("");
  const [timeError, setTimeError] = useState2("");
  const isEndFavor = timeFavor === "end";
  const [timeParts, setTimeParts] = useState2(() => ({
    hour: parsedValue ? parsedValue.hour : isEndFavor ? 23 : 0,
    minute: parsedValue ? parsedValue.minute : isEndFavor ? 59 : 0,
    second: parsedValue ? parsedValue.second : isEndFavor ? 59 : 0
  }));
  useEffect2(() => {
    if (parsedValue) {
      const { year, month, day, hour, minute, second } = parsedValue;
      setTimeParts({ hour, minute, second });
      setFocusedDate({ year, month, day });
      setViewMonth({ year, month });
      setTimeError("");
    }
  }, [parsedValue]);
  const dialogRef = useRef2(
    /** @type {HTMLDivElement | null} */
    null
  );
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
  const isDateDisabled = (d) => !isCalendarDateAllowed(d, { minDate, maxDate, mode, minValue, maxValue, timezone });
  const weekdays = useMemo(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
  );
  const monthNames = useMemo(() => getLocalizedMonths(locale), [locale]);
  const minYM = minDate ? minDate.year * 12 + (minDate.month - 1) : null;
  const maxYM = maxDate ? maxDate.year * 12 + (maxDate.month - 1) : null;
  const boundsInverted = minYM !== null && maxYM !== null && minYM > maxYM;
  const viewYM = viewMonth.year * 12 + (viewMonth.month - 1);
  const canGoPrev = !boundsInverted && (minYM === null || viewYM > minYM);
  const canGoNext = !boundsInverted && (maxYM === null || viewYM < maxYM);
  const yearOptions = useMemo(() => {
    const minY = !boundsInverted && minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100;
    const maxY = !boundsInverted && maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20;
    const start = Math.min(minY, viewMonth.year);
    const end = Math.max(maxY, viewMonth.year);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [boundsInverted, minDate, maxDate, today.year, viewMonth.year]);
  const monthLabel = useMemo(
    () => getLocalizedMonthLabel(viewMonth.year, viewMonth.month, locale),
    [viewMonth, locale]
  );
  const weeks = useMemo(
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
  const shortTz = useMemo(() => {
    if (mode !== "datetime") return "";
    const parsedMs = value ? Date.parse(value) : Number.NaN;
    const refDate = Number.isNaN(parsedMs) ? new Date(Date.UTC(focusedDate.year, focusedDate.month - 1, focusedDate.day, 12)) : new Date(parsedMs);
    return getShortTimeZoneName(refDate, timezone, locale);
  }, [mode, value, focusedDate.year, focusedDate.month, focusedDate.day, timezone, locale]);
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
        /* @__PURE__ */ jsx2("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        showCloseButton && onClose ? /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-modalBar", children: [
          /* @__PURE__ */ jsx2("span", { className: "PreactCalendar-modalTitle", children: "Choose date" }),
          /* @__PURE__ */ jsx2(
            "button",
            {
              type: "button",
              className: "PreactCalendar-closeButton",
              "aria-label": "Close",
              onClick: onClose,
              children: /* @__PURE__ */ jsx2("span", { "aria-hidden": "true", children: "\u2715" })
            }
          )
        ] }) : null,
        /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-header", children: [
          /* @__PURE__ */ jsx2(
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
          /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-selectors", children: [
            /* @__PURE__ */ jsx2(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Month",
                value: viewMonth.month,
                onChange: (e) => setView(viewMonth.year, +e.currentTarget.value),
                children: monthNames.map((name, idx) => {
                  const mYM = viewMonth.year * 12 + idx;
                  const optDisabled = boundsInverted || minYM !== null && mYM < minYM || maxYM !== null && mYM > maxYM;
                  return /* @__PURE__ */ jsx2("option", { value: idx + 1, disabled: optDisabled, children: name }, name);
                })
              }
            ),
            /* @__PURE__ */ jsx2(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Year",
                value: viewMonth.year,
                onChange: (e) => setView(+e.currentTarget.value, viewMonth.month),
                children: yearOptions.map((y) => {
                  const optDisabled = boundsInverted || minDate !== null && y < minDate.year || maxDate !== null && y > maxDate.year;
                  return /* @__PURE__ */ jsx2("option", { value: y, disabled: optDisabled, children: y }, y);
                })
              }
            )
          ] }),
          /* @__PURE__ */ jsx2(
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
        /* @__PURE__ */ jsx2("div", { id: `${id}-calendar-heading`, className: "PreactDatefield-srOnly", children: monthLabel }),
        /* @__PURE__ */ jsxs2(
          "table",
          {
            className: "PreactCalendar-grid",
            role: "grid",
            "aria-labelledby": `${id}-calendar-heading`,
            onKeyDown: handleGridKeyDown,
            children: [
              /* @__PURE__ */ jsx2("thead", { children: /* @__PURE__ */ jsx2("tr", { children: weekdays.map((wd) => /* @__PURE__ */ jsx2("th", { scope: "col", abbr: wd.long, className: "PreactCalendar-weekday", children: wd.short }, wd.long)) }) }),
              /* @__PURE__ */ jsx2("tbody", { children: weeks.map((week, wIdx) => /* @__PURE__ */ jsx2("tr", { children: week.map((cell) => {
                const disabled = isDateDisabled(cell);
                const isToday = cell.iso === todayIso;
                const isSelected = cell.iso === selectedIso;
                return /* @__PURE__ */ jsx2(
                  "td",
                  {
                    className: "PreactCalendar-cell",
                    "aria-selected": isSelected ? "true" : void 0,
                    children: /* @__PURE__ */ jsx2(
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
        mode === "datetime" ? /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeSection", children: [
          /* @__PURE__ */ jsxs2("div", { className: "PreactCalendar-timeRow", children: [
            /* @__PURE__ */ jsxs2("span", { id: `${id}-calendar-time-label`, className: "PreactCalendar-timeLabel", children: [
              "Time",
              shortTz ? /* @__PURE__ */ jsxs2("span", { className: "PreactCalendar-timeZone", title: timezone, children: [
                " ",
                "(",
                shortTz,
                ")"
              ] }) : null
            ] }),
            /* @__PURE__ */ jsxs2(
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
                ]
              }
            )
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
              children: "Close"
            }
          ) : null
        ] })
      ]
    }
  );
}

// lib/TraySearchList.jsx
import { useLayoutEffect as useLayoutEffect2, useRef as useRef4, useState as useState4 } from "preact/hooks";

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
import { jsx as jsx3, jsxs as jsxs3 } from "preact/jsx-runtime";
var CALENDAR_ICON_PATH = "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z";
var CalendarButton = ({ className, ...props }) => /* @__PURE__ */ jsx3(
  "button",
  {
    type: "button",
    "aria-label": "Open calendar",
    className: cx("PreactDatefield-calendarButton", className),
    ...props,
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
  const [kbHeight, setKbHeight] = useState4(0);
  const modalRef = useRef4(
    /** @type {HTMLDivElement | null} */
    null
  );
  const inputRef = useRef4(
    /** @type {HTMLInputElement | null} */
    null
  );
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
  useLayoutEffect2(() => {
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
  const closeButton = /* @__PURE__ */ jsx3(
    "button",
    {
      type: "button",
      className: "PreactDatefield-trayCloseButton",
      "aria-label": "Close",
      onClick: onClose,
      children: /* @__PURE__ */ jsx3("span", { "aria-hidden": "true", children: "\u2715" })
    }
  );
  const themeClass = theme !== "inherit" && `PreactDatefield--${theme}`;
  return /* @__PURE__ */ jsx3(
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
      children: /* @__PURE__ */ jsxs3("div", { className: cx("PreactDatefield-tray", themeClass), children: [
        /* @__PURE__ */ jsxs3("div", { className: "PreactDatefield-trayHeader", children: [
          trayLabel ? /* @__PURE__ */ jsxs3("div", { className: "PreactDatefield-trayTop", children: [
            /* @__PURE__ */ jsx3(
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
                value ? /* @__PURE__ */ jsx3(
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
                    children: /* @__PURE__ */ jsx3("span", { "aria-hidden": "true", children: "\u2715" })
                  }
                ) : null,
                onOpenCalendar ? /* @__PURE__ */ jsx3(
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

// lib/PreactDatefield.jsx
import { Fragment as Fragment2, jsx as jsx4, jsxs as jsxs4 } from "preact/jsx-runtime";
var Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [inherited, setInherited] = useState5(
    /** @type {{ dir: string | null, colorScheme: string | null }} */
    {
      dir: null,
      colorScheme: null
    }
  );
  useEffect3(() => {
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
  return createPortal(
    needsWrap ? /* @__PURE__ */ jsx4(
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
  useLayoutEffect3(() => {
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
    /* @__PURE__ */ jsx4(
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
  const autoId = useId2();
  const id = idProp || autoId;
  const [inputValue, setInputValue] = useState5("");
  const [getIsDropdownOpen, setIsDropdownOpen] = useLive(false);
  const [getIsCalendarOpen, setIsCalendarOpen] = useLive(false);
  const [getIsFocused, setIsFocused] = useLive(false);
  const [getIsTrayOpen, setIsTrayOpen] = useLive(false);
  const [announcement, setAnnouncement] = useState5("");
  const [isInvalid, setIsInvalid] = useState5(false);
  const [activeDescendantValue, setActiveDescendantValue] = useState5("");
  const [trayLabel, setTrayLabel] = useState5(trayLabelProp || "");
  const [listboxLabelId, setListboxLabelId] = useState5("");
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
    /** @type {HTMLElement | null} */
    null
  );
  const calendarPopperRef = useRef5(
    /** @type {HTMLDivElement | null} */
    null
  );
  const calendarDialogRef = useRef5(
    /** @type {HTMLDialogElement | null} */
    null
  );
  const announceTimerRef = useRef5(
    /** @type {ReturnType<typeof setTimeout> | null} */
    null
  );
  const suppressFocusOpenRef = useRef5(false);
  const previousValidValueRef = useRef5(value || "");
  const lastCommittedRef = useRef5({ value: value || "", label: "" });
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
  useEffect3(
    () => () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    },
    []
  );
  useEffect3(() => {
    previousValidValueRef.current = value || "";
    if (!value) lastCommittedRef.current = { value: "", label: "" };
    if (value || !required) {
      inputRef.current?.setCustomValidity("");
      setIsInvalid(false);
    }
  }, [value, required]);
  const [isMobileScreen, setIsMobileScreen] = useState5(
    () => tray === "auto" && typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(`(max-width: ${trayBreakpoint})`).matches
  );
  useEffect3(() => {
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
  const parsed = useMemo3(
    () => parseDate(activeInputValue, parserOptions),
    [activeInputValue, parserOptions]
  );
  const resolvedQuickPicks = useMemo3(() => {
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
  const filteredOptions = useMemo3(
    () => resolvedQuickPicks ? resolvedQuickPicks.options : suggestions.map((s) => ({
      label: labelFormatter ? labelFormatter(s) : s.label,
      hint: s.hint,
      value: s.value
    })),
    [resolvedQuickPicks, suggestions, labelFormatter]
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = useMemo3(
    () => shouldUseTray || !getIsFocused() || !hasEditedInput ? "" : getDateGhostCompletion(inputValue),
    [shouldUseTray, getIsFocused, hasEditedInput, inputValue]
  );
  const [isGhostOverflowing, setIsGhostOverflowing] = useState5(false);
  useLayoutEffect3(() => {
    const el = inputRef.current;
    if (!ghostTail || !inputValue || !el) {
      setIsGhostOverflowing(false);
      return;
    }
    setIsGhostOverflowing(el.scrollWidth > el.clientWidth + 1 || el.scrollLeft > 0);
  }, [ghostTail, inputValue]);
  const visibleGhostTail = isGhostOverflowing ? "" : ghostTail;
  const noOptionsFound = parsed.error || "No dates found";
  useLayoutEffect3(() => {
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
  useLayoutEffect3(() => {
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
  const finalizeInputRef = useRef5(() => {
  });
  useEffect3(() => {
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
  useLayoutEffect3(() => {
    if (!getIsFocused()) setInputValue(displayLabel);
  }, [displayLabel, getIsFocused]);
  const activeDescendantId = activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : void 0;
  const listboxLabelledBy = shouldUseTray ? trayLabel ? `${id}-tray-label` : void 0 : listboxLabelId || void 0;
  const listboxAriaLabel = listboxLabelledBy ? void 0 : trayLabel || "Date suggestions";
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
      autoFocus: true,
      showCloseButton: shouldUseTray,
      inNativeDialog: shouldUseTray
    }
  ) : null;
  return /* @__PURE__ */ jsxs4(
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
        /* @__PURE__ */ jsx4("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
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
                visibleGhostTail ? /* @__PURE__ */ jsxs4("span", { className: "PreactDatefield-ghost", "aria-hidden": "true", children: [
                  /* @__PURE__ */ jsx4("span", { className: "PreactDatefield-ghostTyped", children: inputValue }),
                  /* @__PURE__ */ jsx4("span", { className: "PreactDatefield-ghostTail", children: visibleGhostTail })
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
          calendarElement ? shouldUseTray ? /* @__PURE__ */ jsx4(
            CalendarModalDialog,
            {
              dialogRef: calendarDialogRef,
              theme,
              onClose: () => closeCalendar(true),
              children: calendarElement
            }
          ) : /* @__PURE__ */ jsx4("div", { ref: calendarPopperRef, className: "PreactDatefield-calendarPopper", children: calendarElement }) : null
        ] }) })
      ]
    }
  );
};
var PreactDatefield_default = PreactDatefield;
export {
  PreactDatefield_default as default
};
//# sourceMappingURL=PreactDatefield.js.map
