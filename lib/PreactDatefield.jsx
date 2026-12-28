import { createPortal } from "preact/compat";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "preact/hooks";
import OptionsListbox from "./OptionsListbox.jsx";
import PreactCalendar from "./PreactCalendar.jsx";
import TraySearchList from "./TraySearchList.jsx";
import { resolveLocale, resolveTimezone } from "./calendarUtils.js";
import {
  buildDateSuggestions,
  getDateGhostCompletion,
  isoToDisplayLabel,
  validateDateInput,
} from "./dateParser.js";
import { useLive } from "./hooks.js";
import { CALENDAR_ICON_PATH, cx, toHTMLId } from "./utils.js";
import "./PreactDatefield.css";

/** @typedef {import("./dateParser.js").DateSuggestion} DateSuggestion */
/** @typedef {import("./dateParser.js").DateParserMode} DateParserMode */
/** @typedef {import("./dateParser.js").DateBoundaryPreference} DateBoundaryPreference */
/** @typedef {import("./dateParser.js").DateDayPreference} DateDayPreference */
/** @typedef {import("./dateParser.js").DateOrder} DateOrder */
/** @typedef {import("./OptionsListbox.jsx").OptionsListboxRef} OptionsListboxRef */

/**
 * @typedef {Object} PreactDatefieldProps
 * @property {string} id The id of the component
 * @property {string} [name] name for hidden input element
 * @property {string} [className] Additional class names
 * @property {string} value ISO string: "2026-03-25" or "2026-03-25T06:00:00.000Z", or ""
 * @property {(value: string) => void} onChange Called with ISO string or "" when cleared
 * @property {(event: FocusEvent) => void} [onBlur] Optional blur callback
 * @property {DateParserMode} [mode="date"] Date-only or datetime mode
 * @property {DateBoundaryPreference} [timeFavor="start"] Boundary preference for inferred times
 * @property {DateDayPreference} [dayFavor="past"] Direction preference for weekday-only input
 * @property {string} [timezone] IANA timezone string. Default: auto-detect
 * @property {DateOrder} [dateOrder="auto"] Numeric date order preference
 * @property {string} [locale] BCP 47 locale for dateOrder resolution (defaults to browser locale)
 * @property {boolean} [allowSeconds=false] Allow seconds in time input
 * @property {boolean} [allowMilliseconds=false] Allow milliseconds in time input
 * @property {string} [minValue] Minimum allowed ISO value (inclusive)
 * @property {string} [maxValue] Maximum allowed ISO value (inclusive)
 * @property {(parts: { year: number, month: number, day: number, hour: number, minute: number, second: number, millisecond: number, timezone: string, mode: DateParserMode }) => string} [labelFormatter] Custom display label formatter
 * @property {string} [placeholder] Input placeholder text
 * @property {boolean} [required=false] Required for form validation
 * @property {boolean} [disabled=false] Disable the component
 * @property {boolean} [formSubmitCompatible=false] Render a hidden input for form submission
 * @property {'light' | 'dark' | 'system'} [theme='system'] Theme
 * @property {boolean | 'auto'} [tray=false] Enable mobile tray mode
 * @property {string} [trayBreakpoint='768px'] CSS breakpoint for auto tray mode
 * @property {string} [trayLabel] Label text for tray header
 * @property {boolean} [showClearButton=false] Show clear button
 * @property {HTMLElement} [portal] Portal target element
 * @property {Record<string, any>} [rootElementProps] Root element props
 * @property {Record<string, any>} [inputProps] Input element props
 * @property {number} [maxSuggestions=10] Maximum number of suggestions
 * @property {boolean} [showCalendar=true] Show calendar picker toggle button (mounted lazily on open)
 * @property {import("preact").ComponentType<any>} [calendar] Optional custom calendar component override (defaults to PreactCalendar)
 * @property {number} [firstDayOfWeek] First day of week (0 = Sunday .. 6 = Saturday) forwarded to calendar
 */

/**
 * @param {{ parent?: HTMLElement, children: import("preact").VNode, rootElementRef?: import("preact").RefObject<HTMLElement> }} props
 */
const Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [dir, setDir] = useState(/** @type {string | null} */ (null));

  useEffect(() => {
    if (rootElementRef?.current && target && typeof window !== "undefined") {
      const rootDir = window.getComputedStyle(rootElementRef.current).direction;
      setDir(rootDir !== window.getComputedStyle(target).direction ? rootDir : null);
    }
  }, [rootElementRef, target]);

  if (!target) return null;
  return createPortal(
    dir ? (
      <div dir={/** @type {"auto" | "rtl" | "ltr"} */ (dir)} style={{ direction: dir }}>
        {children}
      </div>
    ) : (
      children
    ),
    target,
  );
};

/**
 * Position a floating popover relative to an anchor element.
 * Uses native CSS Anchor Positioning when supported, with a lightweight
 * fixed-position JS fallback for older browsers.
 *
 * @param {HTMLElement} anchor
 * @param {HTMLElement} popper
 * @param {{ offset?: number, matchWidth?: boolean }} [opts]
 */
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

  if (
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("anchor-name", "--a") &&
    CSS.supports("position-try-fallbacks", "flip-block")
  ) {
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

/** @param {Event} e */
const preventMouseDown = (e) => e.preventDefault();

/** @type {Record<string, "navigateDown" | "navigateUp" | "navigatePageDown" | "navigatePageUp" | "navigateToFirst" | "navigateToLast">} */
const NAV_KEY_METHOD = {
  ArrowDown: "navigateDown",
  ArrowUp: "navigateUp",
  PageDown: "navigatePageDown",
  PageUp: "navigatePageUp",
  Home: "navigateToFirst",
  End: "navigateToLast",
};

/**
 * PreactDatefield component - a date input with autocomplete suggestions
 * @param {PreactDatefieldProps} props
 */
const PreactDatefield = ({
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
  firstDayOfWeek,
}) => {
  const CalendarComponent = showCalendar ? calendarProp || PreactCalendar : null;
  const timezone = resolveTimezone(timezoneProp);
  const locale = resolveLocale(localeProp);
  const resolvedTimeFavor = /** @type {DateBoundaryPreference} */ (
    timeFavor === "end" ? "end" : "start"
  );

  const autoId = useId();
  const id = idProp || autoId;

  const [inputValue, setInputValue] = useState("");
  const [getIsDropdownOpen, setIsDropdownOpen] = useLive(false);
  const [getIsCalendarOpen, setIsCalendarOpen] = useLive(false);
  const [getIsFocused, setIsFocused] = useLive(false);
  const [getIsTrayOpen, setIsTrayOpen] = useLive(false);
  const [hasUserNavigated, setHasUserNavigated] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [activeDescendantValue, setActiveDescendantValue] = useState("");
  const [trayLabel, setTrayLabel] = useState(trayLabelProp || "");
  const [trayActiveInputValue, setTrayActiveInputValue] = useState("");

  const optionsListboxRef = useRef(/** @type {OptionsListboxRef | null} */ (null));
  const inputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const rootElementRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const dropdownPopperRef = useRef(/** @type {HTMLUListElement | null} */ (null));
  const calendarPopperRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const suppressFocusOpenRef = useRef(false);
  const trayClosedExplicitlyRef = useRef(false);
  const previousValidValueRef = useRef(value || "");
  const lastCommittedRef = useRef({ value: value || "", label: "" });

  useEffect(() => {
    previousValidValueRef.current = value || "";
    if (!value) lastCommittedRef.current = { value: "", label: "" };
  }, [value]);

  const [isMobileScreen, setIsMobileScreen] = useState(
    () =>
      tray === "auto" &&
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(`(max-width: ${trayBreakpoint})`).matches,
  );

  useEffect(() => {
    if (
      tray !== "auto" ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const mq = window.matchMedia(`(max-width: ${trayBreakpoint})`);
    setIsMobileScreen(mq.matches);
    const onMatch = (/** @type {MediaQueryListEvent} */ e) => setIsMobileScreen(e.matches);
    mq.addEventListener("change", onMatch);
    return () => mq.removeEventListener("change", onMatch);
  }, [tray, trayBreakpoint]);

  const shouldUseTray = tray === true || (tray === "auto" && isMobileScreen);
  const activeInputValue = getIsTrayOpen() ? trayActiveInputValue : inputValue;

  const labelOptions = useMemo(
    () => ({ mode, timezone, allowSeconds, allowMilliseconds, labelFormatter }),
    [mode, timezone, allowSeconds, allowMilliseconds, labelFormatter],
  );
  const displayLabel = useMemo(() => isoToDisplayLabel(value, labelOptions), [value, labelOptions]);

  const parserOptions = useMemo(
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
      maxOptions: maxSuggestions,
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
      maxSuggestions,
    ],
  );

  const effectivePlaceholder =
    placeholder ||
    (mode === "datetime"
      ? 'Try "Mar 6 5pm", "tomorrow 9am", "6:30pm"'
      : 'Try "Mar 6", "tomorrow", "next Friday"');

  const suggestions = useMemo(
    () => buildDateSuggestions(activeInputValue, parserOptions),
    [activeInputValue, parserOptions],
  );
  const filteredOptions = useMemo(
    () =>
      suggestions.map((s) => ({
        label: labelFormatter ? labelFormatter(s) : s.label,
        hint: s.hint,
        value: s.value,
      })),
    [suggestions, labelFormatter],
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = useMemo(
    () =>
      shouldUseTray || !getIsFocused() || !hasEditedInput ? "" : getDateGhostCompletion(inputValue),
    [shouldUseTray, getIsFocused, hasEditedInput, inputValue],
  );
  const noOptionsFound = useMemo(() => {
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
    const label =
      (labelledBy && document.getElementById(labelledBy)?.textContent) ||
      el.getAttribute("aria-label") ||
      (el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent) ||
      el.closest("label")?.textContent ||
      el.getAttribute("title") ||
      "";
    setTrayLabel(label.trim());
  }, [trayLabelProp]);

  const isListOpen = shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen();

  const closeDropdown = () => {
    setIsDropdownOpen(false);
    setHasUserNavigated(false);
    optionsListboxRef.current?.clearActiveDescendant();
  };

  // Position whichever desktop popover (dropdown or calendar) is open synchronously before
  // paint and before child autoFocus runs, preventing unwanted page scrolling.
  useLayoutEffect(() => {
    if (shouldUseTray || !rootElementRef.current) return;
    if (getIsDropdownOpen() && dropdownPopperRef.current) {
      return attachPopover(rootElementRef.current, dropdownPopperRef.current, {
        offset: 2,
        matchWidth: true,
      });
    }
    if (getIsCalendarOpen() && CalendarComponent && calendarPopperRef.current) {
      return attachPopover(rootElementRef.current, calendarPopperRef.current, { offset: 4 });
    }
  }, [getIsDropdownOpen, getIsCalendarOpen, CalendarComponent, shouldUseTray]);

  useEffect(() => {
    if (!getIsCalendarOpen() || !CalendarComponent) return;
    const onOutside = (/** @type {Event} */ e) => {
      const t = /** @type {Node | null} */ (e.target);
      if (t && !rootElementRef.current?.contains(t) && !calendarPopperRef.current?.contains(t)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [getIsCalendarOpen, CalendarComponent, setIsCalendarOpen]);

  const clearCommitted = () => {
    previousValidValueRef.current = "";
    lastCommittedRef.current = { value: "", label: "" };
    setInputValue("");
  };

  /**
   * @param {string} nextValue
   * @param {string} [fallbackLabel]
   * @param {boolean} [alwaysNotify=true]
   */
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

  /** @param {string} selectedValue */
  const handleOptionSelect = (selectedValue) => {
    const match = suggestions.find((s) => s.value === selectedValue);
    const fallback = match ? (labelFormatter ? labelFormatter(match) : match.label) : selectedValue;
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

  /** @param {string} next @param {boolean} [moveCaret] */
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

  /** @param {import('preact/compat').ChangeEvent<HTMLInputElement>} e */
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
      // Select all text on focus if there's a value, for easy replacement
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
    } else if (
      text === displayLabel ||
      (lastCommittedRef.current.value && text === lastCommittedRef.current.label)
    ) {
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

  /**
   * @param {import('preact/compat').KeyboardEvent<HTMLInputElement>} e
   * @param {boolean} isEmpty
   * @param {boolean} isTray
   */
  const handleNavKey = (e, isEmpty, isTray) => {
    const method = NAV_KEY_METHOD[e.key];
    if (!method) return false;
    const isHomeEnd = e.key === "Home" || e.key === "End";
    if (isHomeEnd && ((!e.ctrlKey && !isEmpty) || (!isTray && !getIsDropdownOpen()))) {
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

  /** @param {import('preact/compat').KeyboardEvent<HTMLInputElement>} e */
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

  /** @param {import('preact/compat').KeyboardEvent<HTMLInputElement>} e */
  const handleKeyDown = (e) => {
    if (handleNavKey(e, !inputValue, false)) return;
    if (e.key === "ArrowRight") {
      const input = inputRef.current;
      if (
        ghostTail &&
        input &&
        input.selectionStart === inputValue.length &&
        input.selectionEnd === inputValue.length
      ) {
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

  /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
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

  /** @param {boolean} toggle */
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

  /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
  const handleClearValue = (e) => {
    // Prevent click on clear button from focusing the input on mobile and opening the tray.
    e.stopPropagation();
    clearCommitted();
    onChange("");
    setAnnouncement("Date cleared");
    inputRef.current?.setCustomValidity(required ? "Please select a date" : "");
  };

  useEffect(() => {
    if (!getIsFocused()) setInputValue(displayLabel);
  }, [displayLabel, getIsFocused]);

  const activeDescendantId = activeDescendantValue
    ? `${id}-option-${toHTMLId(activeDescendantValue)}`
    : undefined;

  const optionsListbox = (
    <OptionsListbox
      ref={optionsListboxRef}
      id={id}
      filteredOptions={filteredOptions}
      selectedValue={value || ""}
      onOptionSelect={handleOptionSelect}
      onActiveDescendantChange={setActiveDescendantValue}
      onClose={shouldUseTray ? closeTray : closeDropdown}
      noOptionsFound={noOptionsFound}
      theme={theme}
      isOpen={isListOpen}
      shouldUseTray={shouldUseTray}
      showTabHint={hasEditedInput || hasUserNavigated}
      setDropdownRef={(el) => {
        dropdownPopperRef.current = el;
      }}
    />
  );

  const calendarElement =
    CalendarComponent && getIsCalendarOpen() ? (
      <CalendarComponent
        id={id}
        mode={mode}
        value={value || ""}
        onChange={(/** @type {string} */ next) => commitValue(next, next, true)}
        onClose={() => closeCalendar(true)}
        timeFavor={resolvedTimeFavor}
        timezone={timezone}
        locale={locale}
        firstDayOfWeek={firstDayOfWeek}
        allowSeconds={allowSeconds}
        minValue={minValue}
        maxValue={maxValue}
        theme={theme}
        autoFocus={true}
      />
    ) : null;

  return (
    <div
      className={cx(
        className,
        "PreactDatefield",
        disabled && "PreactDatefield--disabled",
        `PreactDatefield--${theme}`,
      )}
      aria-disabled={disabled}
      onClick={() => openOrToggleList(false)}
      id={`${id}-root`}
      ref={rootElementRef}
      {...rootElementProps}
    >
      {/* Screen reader announcements */}
      <div className="PreactDatefield-srOnly" aria-live="polite" aria-atomic="true">
        {getIsFocused() ? announcement : ""}
      </div>

      <div
        className={cx("PreactDatefield-field", disabled && "PreactDatefield-field--disabled")}
        onMouseDown={(e) => {
          if (!disabled && e.target !== inputRef.current) e.preventDefault();
        }}
      >
        <div className="PreactDatefield-inputWrap">
          <input
            id={id}
            ref={inputRef}
            type="text"
            value={inputValue}
            placeholder={
              !shouldUseTray && getIsDropdownOpen()
                ? effectivePlaceholder
                : displayLabel || effectivePlaceholder
            }
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            className={cx("PreactDatefield-input", disabled && "PreactDatefield-input--disabled")}
            role="combobox"
            aria-expanded={getIsDropdownOpen()}
            aria-haspopup="listbox"
            aria-controls={`${id}-options-listbox`}
            aria-activedescendant={activeDescendantId}
            autocomplete="off"
            disabled={disabled}
            required={required && !value}
            {...inputProps}
          />
          {ghostTail ? (
            <span className="PreactDatefield-ghost" aria-hidden="true">
              <span className="PreactDatefield-ghostTyped">{inputValue}</span>
              <span className="PreactDatefield-ghostTail">{ghostTail}</span>
            </span>
          ) : null}
        </div>
        {!disabled && showClearButton && value ? (
          <button
            type="button"
            className="PreactDatefield-clearButton"
            aria-label="Clear date"
            onMouseDown={preventMouseDown}
            onClick={handleClearValue}
          >
            <span aria-hidden="true">&#x2715;</span>
          </button>
        ) : null}
        {CalendarComponent ? (
          <button
            type="button"
            disabled={disabled}
            className={cx(
              "PreactDatefield-calendarButton",
              getIsCalendarOpen() && "PreactDatefield-calendarButton--open",
            )}
            aria-label="Open calendar"
            aria-expanded={getIsCalendarOpen()}
            aria-haspopup="dialog"
            onMouseDown={preventMouseDown}
            onClick={handleCalendarToggle}
          >
            <svg
              className="PreactDatefield-calendarIcon"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path d={CALENDAR_ICON_PATH} />
            </svg>
          </button>
        ) : null}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          disabled={disabled}
          className="PreactDatefield-chevronButton"
          onMouseDown={preventMouseDown}
          onClick={(e) => {
            e.stopPropagation();
            openOrToggleList(true);
          }}
        >
          <svg
            className={cx("PreactDatefield-chevron", isListOpen && "PreactDatefield-chevron--open")}
            viewBox="0 0 24 24"
            width="24"
            height="24"
            aria-hidden="true"
          >
            <path d="M7 10l5 5 5-5z" />
          </svg>
        </button>

        {formSubmitCompatible ? <input type="hidden" name={name} value={value || ""} /> : null}
      </div>

      <Portal parent={portal} rootElementRef={rootElementRef}>
        <>
          {shouldUseTray ? (
            <TraySearchList
              id={id}
              isOpen={getIsTrayOpen()}
              onClose={closeTray}
              trayLabel={trayLabel}
              theme={theme}
              placeholder={effectivePlaceholder}
              onInputChange={setTrayActiveInputValue}
              initialInputValue={displayLabel}
              onKeyDown={handleTrayKeyDown}
              onOpenCalendar={
                CalendarComponent
                  ? () => {
                      if (disabled) return;
                      setIsTrayOpen(false);
                      setTrayActiveInputValue("");
                      setIsCalendarOpen(true);
                    }
                  : undefined
              }
              activeDescendantId={activeDescendantId}
            >
              {optionsListbox}
            </TraySearchList>
          ) : (
            optionsListbox
          )}
          {calendarElement ? (
            shouldUseTray ? (
              // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled by PreactCalendar dialog
              <div
                ref={calendarPopperRef}
                className={`PreactDatefield-modal PreactDatefield-calendarModal PreactDatefield--${theme}`}
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeCalendar(true);
                }}
              >
                {calendarElement}
              </div>
            ) : (
              <div ref={calendarPopperRef} className="PreactDatefield-calendarPopper">
                {calendarElement}
              </div>
            )
          ) : null}
        </>
      </Portal>
    </div>
  );
};

export {
  buildDateSuggestions,
  getDateGhostCompletion,
  isoToDisplayLabel,
  validateDateInput,
} from "./dateParser.js";
export default PreactDatefield;
