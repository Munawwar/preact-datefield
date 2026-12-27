import { createPopper } from "@popperjs/core";
import { createPortal } from "preact/compat";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "preact/hooks";
import OptionsListbox from "./OptionsListbox.jsx";
import TraySearchList from "./TraySearchList.jsx";
import {
  buildDateSuggestions,
  getDateGhostCompletion,
  isoToDisplayLabel,
  validateDateInput,
} from "./dateParser.js";
import { subscribeToVirtualKeyboard, useLive } from "./hooks.js";
import { toHTMLId } from "./utils.jsx";
import "./PreactDatefield.css";

// --- types ---
/** @typedef {import("./dateParser.js").DateSuggestion} DateSuggestion */
/** @typedef {import("./dateParser.js").DateParserMode} DateParserMode */
/** @typedef {import("./dateParser.js").DateBoundaryPreference} DateBoundaryPreference */
/** @typedef {import("./dateParser.js").DateDayPreference} DateDayPreference */
/** @typedef {import("./dateParser.js").DateBounds} DateBounds */
/** @typedef {import("./dateParser.js").DateOrder} DateOrder */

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
 * @property {DateBoundaryPreference} [favor] Deprecated alias for timeFavor
 * @property {DateDayPreference} [dayFavor="past"] Direction preference for weekday-only input
 * @property {string} [timezone] IANA timezone string. Default: auto-detect
 * @property {DateOrder} [dateOrder="auto"] Numeric date order preference
 * @property {string} [locale] BCP 47 locale for dateOrder resolution (defaults to browser locale)
 * @property {boolean} [allowSeconds=false] Allow seconds in time input
 * @property {boolean} [allowMilliseconds=false] Allow milliseconds in time input
 * @property {string} [minValue] Minimum allowed ISO value
 * @property {string} [maxValue] Maximum allowed ISO value
 * @property {DateBounds} [bounds="inclusive"] Range bounds behavior for min/max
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
 */

// --- end of types ---

/** @typedef {import("./OptionsListbox.jsx").OptionsListboxRef} OptionsListboxRef */

/**
 * @typedef {Object} Translations
 * @property {string} searchPlaceholder
 * @property {string} noOptionsFound
 * @property {string} clearValue
 * @property {string} tabSelectHint
 */

/** @type {Translations} */
const defaultTranslations = {
  searchPlaceholder: 'Try "Mar 6", "tomorrow", "next Friday"',
  noOptionsFound: "No dates found",
  clearValue: "Clear date",
  tabSelectHint: "Tab",
};

/**
 * @param {Object} props
 * @param {HTMLElement} [props.parent]
 * @param {import("preact").VNode} props.children
 * @param {import("preact").RefObject<HTMLElement>} [props.rootElementRef]
 */
const Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [dir, setDir] = useState(/** @type {string|null} */ (null));

  useEffect(() => {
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

  const wrappedChildren = dir ? (
    <div dir={/** @type {"auto" | "rtl" | "ltr"} */ (dir)} style={{ direction: dir }}>
      {children}
    </div>
  ) : (
    children
  );

  return createPortal(wrappedChildren, target);
};

const dropdownPopperModifiers = [
  {
    name: "flip",
    enabled: true,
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
    },
  },
  {
    name: "eventListeners",
    enabled: true,
    options: {
      scroll: true,
      resize: true,
    },
  },
];

/**
 * @param {boolean} isOpen
 */
function renderChevronIcon(isOpen) {
  return (
    <svg
      className={`PreactDatefield-chevron ${isOpen ? "PreactDatefield-chevron--open" : ""}`}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
    >
      <path d="M7 10l5 5 5-5z" />
    </svg>
  );
}

/**
 * Convert DateSuggestion[] to the OptionMatch[] shape that OptionsListbox expects.
 * @param {DateSuggestion[]} suggestions
 * @param {PreactDatefieldProps['labelFormatter']} [labelFormatter]
 * @returns {import("./OptionsListbox.jsx").OptionsListboxProps['filteredOptions']}
 */
function suggestionsToOptions(suggestions, labelFormatter) {
  return suggestions.map((s) => ({
    label: labelFormatter ? labelFormatter(s) : s.label,
    value: s.value,
    score: s.score,
    matched: /** @type {const} */ ("label"),
    matchSlices: [],
  }));
}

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
}) => {
  const timezone = timezoneProp || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const locale =
    localeProp || (typeof navigator !== "undefined" ? navigator.language : undefined) || undefined;
  const resolvedTimeFavor = /** @type {DateBoundaryPreference} */ (
    timeFavor === "end" || (timeFavor == null && favor === "end") ? "end" : "start"
  );

  const autoId = useId();
  const id = idProp || autoId;

  // Input text state
  const [inputValue, setInputValue] = useState("");
  const [getIsDropdownOpen, setIsDropdownOpen] = useLive(false);
  const [getIsFocused, setIsFocused] = useLive(false);
  const [hasUserNavigated, setHasUserNavigated] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const optionsListboxRef = useRef(/** @type {OptionsListboxRef | null} */ (null));
  const [activeDescendantValue, setActiveDescendantValue] = useState("");
  const inputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const rootElementRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const dropdownPopperRef = useRef(/** @type {HTMLUListElement | null} */ (null));
  const dropdownClosedExplicitlyRef = useRef(false);
  const readonlyResetTimeoutRef = useRef(
    /** @type {ReturnType<typeof setTimeout> | null} */ (null),
  );
  const [getTrayLabel, setTrayLabel] = useLive(trayLabelProp);

  // Track previous valid value for blur revert on invalid input
  const previousValidValueRef = useRef(value || "");
  const lastCommittedRef = useRef({ value: value || "", label: "" });
  useEffect(() => {
    previousValidValueRef.current = value || "";
    if (!value) {
      lastCommittedRef.current = { value: "", label: "" };
    }
  }, [value]);

  // Tray state
  const [getIsTrayOpen, setIsTrayOpen] = useLive(false);
  const trayClosedExplicitlyRef = useRef(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);
  const [trayActiveInputValue, setTrayActiveInputValue] = useState("");

  useEffect(() => {
    if (
      tray === "auto" &&
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function"
    ) {
      const mediaQuery = window.matchMedia(`(max-width: ${trayBreakpoint})`);
      setIsMobileScreen(mediaQuery.matches);
      const handleChange = (/** @type {MediaQueryListEvent} */ e) => setIsMobileScreen(e.matches);
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [tray, trayBreakpoint]);

  const shouldUseTray = tray === true || (tray === "auto" && isMobileScreen);
  const activeInputValue = getIsTrayOpen() ? trayActiveInputValue : inputValue;

  // Compute display label from current value
  const displayLabel = useMemo(
    () =>
      isoToDisplayLabel(value, { mode, timezone, allowSeconds, allowMilliseconds, labelFormatter }),
    [value, mode, timezone, allowSeconds, allowMilliseconds, labelFormatter],
  );

  // Parser options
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
      bounds,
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
      bounds,
      maxSuggestions,
    ],
  );

  const defaultSearchPlaceholder =
    mode === "datetime"
      ? 'Try "Mar 6 5pm", "tomorrow 9am", "6:30pm"'
      : 'Try "Mar 6", "tomorrow", "next Friday"';
  const effectivePlaceholder = placeholder || defaultSearchPlaceholder;

  // Compute suggestions from input text
  const suggestions = useMemo(
    () => buildDateSuggestions(activeInputValue, parserOptions),
    [activeInputValue, parserOptions],
  );
  const filteredOptions = useMemo(
    () => suggestionsToOptions(suggestions, labelFormatter),
    [suggestions, labelFormatter],
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = useMemo(() => {
    if (shouldUseTray || !getIsFocused() || !hasEditedInput) return "";
    return getDateGhostCompletion(inputValue);
  }, [shouldUseTray, getIsFocused, hasEditedInput, inputValue]);
  const listboxTranslations = useMemo(() => {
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

  // Tray label computation
  const computeEffectiveTrayLabel = useCallback(() => {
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

  const handleActiveDescendantChange = useCallback(
    /** @param {string} val */ (val) => setActiveDescendantValue(val),
    [],
  );

  const closeDropdown = useCallback(
    (closedExplicitly = false) => {
      setIsDropdownOpen(false);
      setHasUserNavigated(false);
      if (dropdownPopperRef.current) {
        // @ts-ignore
        dropdownPopperRef.current.style.display = "none";
      }
      if (closedExplicitly) {
        dropdownClosedExplicitlyRef.current = true;
      }
      optionsListboxRef.current?.clearActiveDescendant();
    },
    [setIsDropdownOpen],
  );

  // Setup popper
  useEffect(() => {
    if (
      getIsDropdownOpen() &&
      !shouldUseTray &&
      rootElementRef.current &&
      dropdownPopperRef.current
    ) {
      const computedDir = window.getComputedStyle(rootElementRef.current).direction;
      const placement = computedDir === "rtl" ? "bottom-end" : "bottom-start";
      const popperInstance = createPopper(rootElementRef.current, dropdownPopperRef.current, {
        placement,
        // @ts-ignore
        modifiers: dropdownPopperModifiers,
      });
      dropdownPopperRef.current.style.display = "block";
      return () => popperInstance.destroy();
    }
    if (shouldUseTray && dropdownPopperRef.current) {
      dropdownPopperRef.current.style.display = "none";
    }
  }, [getIsDropdownOpen, shouldUseTray]);

  /** Handle selecting a suggestion */
  const handleOptionSelect = useCallback(
    /** @param {string} selectedValue */
    (selectedValue) => {
      const match = suggestions.find((s) => s.value === selectedValue);
      const canonicalLabel =
        isoToDisplayLabel(selectedValue, {
          mode,
          timezone,
          allowSeconds,
          allowMilliseconds,
          labelFormatter,
        }) || (match ? (labelFormatter ? labelFormatter(match) : match.label) : selectedValue);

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
      closeDropdown,
    ],
  );

  /**
   * @type {import('preact').RefObject<boolean|null>}
   */
  const virtualKeyboardExplicitlyClosedRef = useRef(null);
  const virtualKeyboardDismissSubscription = useRef(/** @type {function | null} */ (null));

  useEffect(() => {
    return () => {
      virtualKeyboardDismissSubscription.current?.();
      virtualKeyboardDismissSubscription.current = null;
      if (readonlyResetTimeoutRef.current) {
        clearTimeout(readonlyResetTimeoutRef.current);
        readonlyResetTimeoutRef.current = null;
      }
    };
  }, []);

  const focusInputWithVirtualKeyboardGuard = useCallback(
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
    [],
  );

  const focusInput = useCallback(
    (forceOpenKeyboard = false) => {
      focusInputWithVirtualKeyboardGuard({
        input: inputRef.current,
        shouldPreventKeyboardReopen:
          getIsFocused() && virtualKeyboardExplicitlyClosedRef.current === true,
        forceOpenKeyboard,
      });
    },
    [getIsFocused, focusInputWithVirtualKeyboardGuard],
  );

  const openTray = useCallback(() => {
    if (!shouldUseTray) return;
    setTrayActiveInputValue(displayLabel);
    setIsTrayOpen(true);
    setIsDropdownOpen(false);
    trayClosedExplicitlyRef.current = false;
  }, [shouldUseTray, displayLabel, setIsDropdownOpen, setIsTrayOpen]);

  const closeTray = useCallback(() => {
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    trayClosedExplicitlyRef.current = true;
    focusInput(true);
  }, [setIsTrayOpen, focusInput]);

  const handleInputChange = useCallback(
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
    [setIsDropdownOpen, shouldUseTray, openTray],
  );

  const acceptGhostCompletion = useCallback(() => {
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

  const handleTrayInputChange = useCallback(
    /** @param {string} val */
    (val) => setTrayActiveInputValue(val),
    [],
  );

  const handleInputFocus = useCallback(() => {
    setIsFocused(true);
    setHasUserNavigated(false);

    if (shouldUseTray) {
      if (!trayClosedExplicitlyRef.current) openTray();
      trayClosedExplicitlyRef.current = false;
    } else {
      // Select all text on focus if there's a value, for easy replacement
      if (value && inputRef.current) {
        inputRef.current.select();
      }
      setIsDropdownOpen(true);
      dropdownClosedExplicitlyRef.current = false;
      if (!virtualKeyboardDismissSubscription.current) {
        virtualKeyboardDismissSubscription.current = subscribeToVirtualKeyboard({
          visibleCallback(isVisible) {
            virtualKeyboardExplicitlyClosedRef.current = !isVisible;
          },
        });
      }
    }
  }, [setIsFocused, setIsDropdownOpen, openTray, shouldUseTray, value]);

  // Blur normalization
  const handleInputBlur = useCallback(() => {
    if (getIsTrayOpen()) return;
    setIsFocused(false);
    closeDropdown();
    dropdownClosedExplicitlyRef.current = false;

    const text = inputRef.current?.value?.trim() || "";
    const input = inputRef.current;

    if (!text) {
      // Field cleared
      previousValidValueRef.current = "";
      lastCommittedRef.current = { value: "", label: "" };
      if (value !== "") onChange("");
      if (input) {
        input.setCustomValidity(required ? "Please select a date" : "");
      }
      setInputValue("");
    } else if (
      text === displayLabel ||
      (lastCommittedRef.current.value && text === lastCommittedRef.current.label)
    ) {
      // No change (or just committed via Tab/click)
      if (input) input.setCustomValidity("");
    } else {
      // Try to parse and auto-commit best match
      const validation = validateDateInput(text, parserOptions);
      const best = validation.suggestions[0];
      if (best) {
        const bestLabel =
          isoToDisplayLabel(best.value, {
            mode,
            timezone,
            allowSeconds,
            allowMilliseconds,
            labelFormatter,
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
        // Invalid - revert to previous valid value or clear
        if (previousValidValueRef.current) {
          const prevLabel = isoToDisplayLabel(previousValidValueRef.current, {
            mode,
            timezone,
            allowSeconds,
            allowMilliseconds,
            labelFormatter,
          });
          setInputValue(prevLabel);
          if (input) input.setCustomValidity("");
        } else {
          setInputValue("");
          if (value !== "") onChange("");
          if (input) {
            input.setCustomValidity(
              required ? validation.message || "Please enter a valid date" : "",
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
    onBlurProp,
  ]);

  const handleTrayKeyDown = useCallback(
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
    [trayActiveInputValue, value, onChange, closeTray],
  );

  const handleKeyDown = useCallback(
    /** @param {import('preact/compat').KeyboardEvent<HTMLInputElement>} e */
    (e) => {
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
        // Revert to display label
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
      closeDropdown,
    ],
  );

  const handleChevronClick = useCallback(
    /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
    (e) => {
      e.stopPropagation();
      if (disabled) return;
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
      shouldUseTray,
      getIsTrayOpen,
      closeTray,
      openTray,
      getIsDropdownOpen,
      closeDropdown,
      focusInput,
      setIsDropdownOpen,
    ],
  );

  const handleClearValue = useCallback(
    /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
    (e) => {
      // Prevent the click on the clear button to focus on the input on
      // mobile which opens up the keyboard and mobile tray.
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
    [onChange, required],
  );

  const handleClearMouseDown = useCallback(
    /** @param {import('preact/compat').MouseEvent<HTMLButtonElement>} e */
    (e) => {
      e.preventDefault();
    },
    [],
  );

  const handleRootElementClick = useCallback(() => {
    if (disabled) return;
    if (shouldUseTray) {
      openTray();
    } else {
      if (inputRef.current && document.activeElement !== inputRef.current) {
        focusInput(true);
      }
      setIsDropdownOpen(true);
      dropdownClosedExplicitlyRef.current = false;
    }
  }, [disabled, shouldUseTray, openTray, focusInput, setIsDropdownOpen]);

  // When value changes externally, update the input display
  useEffect(() => {
    if (!getIsFocused()) {
      setInputValue(displayLabel);
    }
  }, [displayLabel, getIsFocused]);

  const setDropdownRef = useCallback(
    /** @param {HTMLUListElement | null} el */
    (el) => {
      dropdownPopperRef.current = el;
    },
    [],
  );

  const optionsListbox = (
    <OptionsListbox
      ref={optionsListboxRef}
      id={id}
      searchText={activeInputValue}
      filteredOptions={filteredOptions}
      isLoading={false}
      arrayValues={value ? [value] : []}
      invalidValues={[]}
      multiple={false}
      allowFreeText={false}
      onOptionSelect={handleOptionSelect}
      onActiveDescendantChange={handleActiveDescendantChange}
      onClose={shouldUseTray ? closeTray : closeDropdown}
      showValue={false}
      language="en"
      translations={listboxTranslations}
      theme={theme}
      maxPresentedOptions={maxSuggestions}
      isOpen={isListOpen}
      shouldUseTray={shouldUseTray}
      showTabHint={hasEditedInput || hasUserNavigated}
      setDropdownRef={setDropdownRef}
    />
  );

  return (
    <div
      className={[
        className,
        "PreactDatefield",
        disabled ? "PreactDatefield--disabled" : "",
        `PreactDatefield--${theme}`,
        tray === "auto" ? "PreactDatefield--trayAuto" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-disabled={disabled}
      onClick={handleRootElementClick}
      id={`${id}-root`}
      ref={rootElementRef}
      {...rootElementProps}
    >
      {/* Screen reader announcements */}
      <div className="PreactDatefield-srOnly" aria-live="polite" aria-atomic="true">
        {getIsFocused() ? announcement : ""}
      </div>

      <div
        className={`PreactDatefield-field ${disabled ? "PreactDatefield-field--disabled" : ""}`}
        onMouseDown={(e) => {
          if (!disabled && e.target !== inputRef.current) {
            e.preventDefault();
          }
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
            className={`PreactDatefield-input ${disabled ? "PreactDatefield-input--disabled" : ""}`}
            role="combobox"
            aria-expanded={getIsDropdownOpen()}
            aria-haspopup="listbox"
            aria-controls={`${id}-options-listbox`}
            aria-activedescendant={
              activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : undefined
            }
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
            aria-label={defaultTranslations.clearValue}
            onMouseDown={handleClearMouseDown}
            onClick={handleClearValue}
          >
            <span aria-hidden="true">&#x2715;</span>
          </button>
        ) : null}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          disabled={disabled}
          className="PreactDatefield-chevronButton"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleChevronClick}
        >
          {renderChevronIcon(isListOpen)}
        </button>

        {formSubmitCompatible ? <input type="hidden" name={name} value={value || ""} /> : null}
      </div>

      <Portal parent={portal} rootElementRef={rootElementRef}>
        {shouldUseTray ? (
          <TraySearchList
            id={id}
            isOpen={getIsTrayOpen()}
            onClose={closeTray}
            trayLabel={getTrayLabel() || ""}
            theme={theme}
            translations={listboxTranslations}
            onInputChange={handleTrayInputChange}
            initialInputValue={displayLabel}
            onKeyDown={handleTrayKeyDown}
            activeDescendantId={
              activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : undefined
            }
          >
            {optionsListbox}
          </TraySearchList>
        ) : (
          optionsListbox
        )}
      </Portal>
    </div>
  );
};

export {
  buildDateRangeSuggestions,
  buildDateSuggestions,
  getDateGhostCompletion,
  isoToDisplayLabel,
  validateDateInput,
} from "./dateParser.js";
export default PreactDatefield;
