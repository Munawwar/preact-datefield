import { createPortal } from "preact/compat";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "preact/hooks";
import OptionsListbox from "./OptionsListbox.jsx";
import PreactCalendar from "./PreactCalendar.jsx";
import TraySearchList, { CalendarButton } from "./TraySearchList.jsx";
import { resolveLocale, resolveTimezone } from "./calendarUtils.js";
import { getDateGhostCompletion, isoToDisplayLabel, parseDate } from "./dateParser.js";
import { useLive } from "./hooks.js";
import { cx, toHTMLId } from "./utils.js";
import "./PreactDatefield.css";

/** @typedef {import("./dateParser.js").DateSuggestion} DateSuggestion */
/** @typedef {import("./dateParser.js").DateParserMode} DateParserMode */
/** @typedef {import("./dateParser.js").DateBoundaryPreference} DateBoundaryPreference */
/** @typedef {import("./dateParser.js").DateDayPreference} DateDayPreference */
/** @typedef {import("./dateParser.js").DateOrder} DateOrder */
/** @typedef {import("./OptionsListbox.jsx").OptionsListboxRef} OptionsListboxRef */
/** @typedef {string | { value: string, label?: string, hint?: string }} QuickPick */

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
 * @property {'inherit' | 'light' | 'dark' | 'system'} [theme='inherit'] Theme ('inherit' follows host page color-scheme)
 * @property {boolean | 'auto'} [tray='auto'] Enable mobile tray mode ('auto' uses tray below trayBreakpoint)
 * @property {string} [trayBreakpoint='768px'] CSS breakpoint for auto tray mode
 * @property {string} [trayLabel] Label text for tray header
 * @property {boolean} [showClearButton=false] Show clear button
 * @property {QuickPick[]} [quickPicks] Optional quick-pick phrases or ISO values shown when the input is empty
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
  const [inherited, setInherited] = useState(
    /** @type {{ dir: string | null, colorScheme: string | null }} */ ({
      dir: null,
      colorScheme: null,
    }),
  );

  useEffect(() => {
    if (rootElementRef?.current && target && typeof window !== "undefined") {
      const rootStyle = window.getComputedStyle(rootElementRef.current);
      const targetStyle = window.getComputedStyle(target);
      setInherited({
        dir: rootStyle.direction !== targetStyle.direction ? rootStyle.direction : null,
        colorScheme:
          rootStyle.colorScheme && rootStyle.colorScheme !== targetStyle.colorScheme
            ? rootStyle.colorScheme
            : null,
      });
    }
  }, [rootElementRef, target]);

  if (!target) return null;
  const needsWrap = Boolean(inherited.dir || inherited.colorScheme);
  return createPortal(
    needsWrap ? (
      <div
        dir={/** @type {"auto" | "rtl" | "ltr" | undefined} */ (inherited.dir || undefined)}
        style={{
          ...(inherited.dir ? { direction: inherited.dir } : null),
          ...(inherited.colorScheme ? { colorScheme: inherited.colorScheme } : null),
        }}
      >
        {children}
      </div>
    ) : (
      children
    ),
    target,
  );
};

/**
 * Native top-layer <dialog> modal wrapper for the mobile calendar picker.
 * Provides automatic background inertness, ::backdrop, and Escape handling.
 *
 * @param {{ dialogRef: import("preact").RefObject<HTMLDialogElement>, theme: string, onClose: () => void, children: import("preact").VNode }} props
 */
const CalendarModalDialog = ({ dialogRef, theme, onClose, children }) => {
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const scroller = /** @type {HTMLElement} */ (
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
    <dialog
      ref={dialogRef}
      className={cx(
        "PreactDatefield-calendarModal",
        theme !== "inherit" && `PreactDatefield--${theme}`,
      )}
      aria-label="Choose date"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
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

/**
 * True when parsed suggestions represent a single unambiguous, complete date
 * (no inferred year, month, or day).
 * @param {DateSuggestion[]} list
 */
const isUnambiguousMatch = (list) => {
  const s = list[0];
  return list.length === 1 && Boolean(s && !s.inferredYear && !s.inferredMonth && !s.inferredDay);
};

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
  const [announcement, setAnnouncement] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const [activeDescendantValue, setActiveDescendantValue] = useState("");
  const [trayLabel, setTrayLabel] = useState(trayLabelProp || "");
  const [listboxLabelId, setListboxLabelId] = useState("");
  const [trayActiveInputValue, setTrayActiveInputValue] = useState("");

  const optionsListboxRef = useRef(/** @type {OptionsListboxRef | null} */ (null));
  const inputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const rootElementRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const dropdownPopperRef = useRef(/** @type {HTMLElement | null} */ (null));
  const calendarPopperRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const calendarDialogRef = useRef(/** @type {HTMLDialogElement | null} */ (null));
  const announceTimerRef = useRef(/** @type {ReturnType<typeof setTimeout> | null} */ (null));
  const suppressFocusOpenRef = useRef(false);
  const previousValidValueRef = useRef(value || "");
  const lastCommittedRef = useRef({ value: value || "", label: "" });

  /** @param {string} msg */
  const setValidity = (msg) => {
    inputRef.current?.setCustomValidity(msg);
    setIsInvalid(Boolean(msg));
  };

  /** @param {string} msg */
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

  useEffect(
    () => () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    previousValidValueRef.current = value || "";
    if (!value) lastCommittedRef.current = { value: "", label: "" };
    if (value || !required) {
      inputRef.current?.setCustomValidity("");
      setIsInvalid(false);
    }
  }, [value, required]);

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

  const parsed = useMemo(
    () => parseDate(activeInputValue, parserOptions),
    [activeInputValue, parserOptions],
  );
  const resolvedQuickPicks = useMemo(() => {
    if (activeInputValue.trim() || !quickPicks?.length) return null;
    const qpOpts = { ...parserOptions, includeDefaultOption: false, maxOptions: 1 };
    const seen = new Set();
    /** @type {DateSuggestion[]} */
    const pickedSuggestions = [];
    /** @type {Array<{ label: string, hint: string, value: string }>} */
    const pickedOptions = [];
    for (const item of quickPicks) {
      const raw = typeof item === "string" ? item : item?.value;
      if (!raw?.trim()) continue;
      const match = parseDate(raw, qpOpts).suggestions[0];
      if (!match || seen.has(match.value)) continue;
      seen.add(match.value);
      const formatted = labelFormatter ? labelFormatter(match) : match.label;
      const customLabel = typeof item === "string" ? "" : item.label || "";
      const customHint = typeof item === "string" ? undefined : item.hint;
      pickedSuggestions.push(match);
      pickedOptions.push({
        label: customLabel || formatted,
        hint: customHint !== undefined ? customHint : customLabel ? formatted : match.hint,
        value: match.value,
      });
      if (pickedOptions.length >= maxSuggestions) break;
    }
    return pickedOptions.length ? { suggestions: pickedSuggestions, options: pickedOptions } : null;
  }, [activeInputValue, quickPicks, parserOptions, labelFormatter, maxSuggestions]);

  const suggestions = resolvedQuickPicks ? resolvedQuickPicks.suggestions : parsed.suggestions;
  const filteredOptions = useMemo(
    () =>
      resolvedQuickPicks
        ? resolvedQuickPicks.options
        : suggestions.map((s) => ({
            label: labelFormatter ? labelFormatter(s) : s.label,
            hint: s.hint,
            value: s.value,
          })),
    [resolvedQuickPicks, suggestions, labelFormatter],
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = useMemo(
    () =>
      shouldUseTray || !getIsFocused() || !hasEditedInput ? "" : getDateGhostCompletion(inputValue),
    [shouldUseTray, getIsFocused, hasEditedInput, inputValue],
  );
  const [isGhostOverflowing, setIsGhostOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!ghostTail || !inputValue || !el) {
      setIsGhostOverflowing(false);
      return;
    }
    setIsGhostOverflowing(el.scrollWidth > el.clientWidth + 1 || el.scrollLeft > 0);
  }, [ghostTail, inputValue]);

  const visibleGhostTail = isGhostOverflowing ? "" : ghostTail;
  const noOptionsFound = parsed.error || "No dates found";

  useLayoutEffect(() => {
    const el = typeof document !== "undefined" ? inputRef.current : null;
    const labelledBy = el?.getAttribute("aria-labelledby") || "";
    const forLabel = el?.id ? document.querySelector(`label[for="${el.id}"]`) : null;
    const wrapLabel = el?.closest("label") || null;
    const labelEl = (labelledBy && document.getElementById(labelledBy)) || forLabel || wrapLabel;
    setListboxLabelId(labelledBy || labelEl?.id || "");
    if (trayLabelProp) {
      setTrayLabel(trayLabelProp);
      return;
    }
    if (!el) return;
    const label =
      labelEl?.textContent || el.getAttribute("aria-label") || el.getAttribute("title") || "";
    setTrayLabel(label.trim());
  }, [trayLabelProp]);

  const isListOpen = shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen();

  const closeDropdown = () => {
    setIsDropdownOpen(false);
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

  const finalizeInputRef = useRef(() => {});

  useEffect(() => {
    if (!getIsCalendarOpen() || !CalendarComponent || shouldUseTray) return;
    const onOutside = (/** @type {Event} */ e) => {
      const t = /** @type {Node | null} */ (e.target);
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
    if (inputRef.current) inputRef.current.value = canonicalLabel;
    setValidity("");
    announce(`Selected ${canonicalLabel}`);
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
  };

  const closeTray = () => {
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    suppressFocusOpenRef.current = true;
    inputRef.current?.focus();
  };

  /** @param {string} next @param {boolean} [moveCaret] */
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
      // Select all text on focus if there's a value, for easy replacement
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
    } else if (
      text === displayLabel ||
      (lastCommittedRef.current.value && text === lastCommittedRef.current.label)
    ) {
      setValidity("");
    } else {
      const res = text === activeInputValue.trim() ? parsed : parseDate(text, parserOptions);
      const best =
        isUnambiguousMatch(res.suggestions) && !getDateGhostCompletion(text)
          ? res.suggestions[0]
          : null;
      if (best) {
        commitValue(best.value, labelFormatter ? labelFormatter(best) : best.label, false);
      } else if (previousValidValueRef.current) {
        const prevLabel = isoToDisplayLabel(previousValidValueRef.current, labelOptions);
        setInputValue(prevLabel);
        setValidity("");
        announce(
          res.suggestions.length
            ? `Reverted to ${prevLabel}`
            : `Invalid date, reverted to ${prevLabel}`,
        );
      } else {
        setInputValue("");
        if (value !== "") onChange("");
        setValidity(
          required
            ? res.error ||
                (res.suggestions.length ? "Please select a date" : "Please enter a valid date")
            : "",
        );
        announce(
          res.suggestions.length
            ? "Date not selected, cleared"
            : `${res.error || "Invalid date"}, cleared`,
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

  /**
   * @param {import('preact/compat').KeyboardEvent<HTMLInputElement>} e
   * @param {boolean} [isTray=false]
   */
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
      if (isHomeEnd && ((!e.ctrlKey && !isEmpty) || (!isTray && !getIsDropdownOpen()))) return;
      e.preventDefault();
      if (!isTray && !isHomeEnd) setIsDropdownOpen(true);
      optionsListboxRef.current?.[navMethod]();
      return;
    }
    if (!isTray && e.key === "ArrowRight") {
      const input = inputRef.current;
      if (
        visibleGhostTail &&
        input &&
        input.selectionStart === inputValue.length &&
        input.selectionEnd === inputValue.length
      ) {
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
    // Prevent click on clear button from triggering container onClick or popping the tray.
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

  useLayoutEffect(() => {
    if (!getIsFocused()) setInputValue(displayLabel);
  }, [displayLabel, getIsFocused]);

  const activeDescendantId = activeDescendantValue
    ? `${id}-option-${toHTMLId(activeDescendantValue)}`
    : undefined;
  const listboxLabelledBy = shouldUseTray
    ? trayLabel
      ? `${id}-tray-label`
      : undefined
    : listboxLabelId || undefined;
  const listboxAriaLabel = listboxLabelledBy ? undefined : trayLabel || "Date suggestions";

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
      isError={Boolean(parsed.error)}
      theme={theme}
      isOpen={isListOpen}
      shouldUseTray={shouldUseTray}
      ariaLabelledBy={listboxLabelledBy}
      ariaLabel={listboxAriaLabel}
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
        showCloseButton={shouldUseTray}
        inNativeDialog={shouldUseTray}
      />
    ) : null;

  return (
    <div
      className={cx(
        className,
        "PreactDatefield",
        disabled && "PreactDatefield--disabled",
        theme !== "inherit" && `PreactDatefield--${theme}`,
      )}
      onClick={() => openOrToggleList(false)}
      id={`${id}-root`}
      ref={rootElementRef}
      {...rootElementProps}
    >
      {/* Screen reader announcements */}
      <div className="PreactDatefield-srOnly" aria-live="polite" aria-atomic="true">
        {announcement}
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
            aria-autocomplete={shouldUseTray ? undefined : "list"}
            aria-expanded={shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen()}
            aria-haspopup={shouldUseTray ? "dialog" : "listbox"}
            aria-controls={shouldUseTray ? `${id}-tray-modal` : `${id}-options-listbox`}
            aria-activedescendant={shouldUseTray ? undefined : activeDescendantId}
            aria-invalid={
              isInvalid || (hasEditedInput && Boolean(parsed.error)) ? "true" : undefined
            }
            readOnly={shouldUseTray}
            inputMode={shouldUseTray ? "none" : undefined}
            autocomplete="off"
            disabled={disabled}
            required={required && !value}
            {...inputProps}
          />
          {visibleGhostTail ? (
            <span className="PreactDatefield-ghost" aria-hidden="true">
              <span className="PreactDatefield-ghostTyped">{inputValue}</span>
              <span className="PreactDatefield-ghostTail">{visibleGhostTail}</span>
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
          <CalendarButton
            disabled={disabled}
            className={getIsCalendarOpen() ? "PreactDatefield-calendarButton--open" : undefined}
            aria-expanded={getIsCalendarOpen()}
            aria-haspopup="dialog"
            aria-controls={`${id}-calendar`}
            onMouseDown={preventMouseDown}
            onClick={handleCalendarToggle}
          />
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
              value={trayActiveInputValue}
              onInputChange={setTrayActiveInputValue}
              onKeyDown={(e) => handleKeyDown(e, true)}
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
              isInvalid={Boolean(parsed.error)}
            >
              {optionsListbox}
            </TraySearchList>
          ) : (
            optionsListbox
          )}
          {calendarElement ? (
            shouldUseTray ? (
              <CalendarModalDialog
                dialogRef={calendarDialogRef}
                theme={theme}
                onClose={() => closeCalendar(true)}
              >
                {calendarElement}
              </CalendarModalDialog>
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

export default PreactDatefield;
