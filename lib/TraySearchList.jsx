import { useCallback, useEffect, useRef, useState } from "preact/hooks";
import { subscribeToVirtualKeyboard } from "./hooks.js";

/**
 * @typedef {import("./OptionsListbox.jsx").Translations} Translations
 * @typedef {import("preact").VNode} VNode
 */

/**
 * @typedef {Object} TraySearchListProps
 * @property {string} id - Component ID for ARIA attributes
 * @property {boolean} isOpen - Whether the tray is open
 * @property {() => void} onClose - Callback to close the tray
 * @property {string} [trayLabel] - Label for the tray header
 * @property {string} theme - Theme ('light' | 'dark' | 'system')
 * @property {Translations} translations - Translation strings
 * @property {(value: string) => void} onInputChange - Handle input change
 * @property {string} [initialInputValue] - Initial input value when tray opens
 * @property {(e: import('preact/compat').KeyboardEvent<HTMLInputElement>) => void} [onKeyDown] - Forward keyboard events from tray input
 * @property {() => void} [onOpenCalendar] - Optional callback to switch from tray search to visual calendar
 * @property {string} [activeDescendantId] - Active descendant option element ID
 * @property {import("preact").ComponentChildren} children - The AutocompleteList component
 */

/**
 * TraySearchList component - handles mobile tray with search input and options list
 * @param {TraySearchListProps} props
 */
const TraySearchList = ({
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
  children,
}) => {
  // Tray-specific state
  const [trayInputValue, setTrayInputValue] = useState("");
  const [virtualKeyboardHeight, setVirtualKeyboardHeight] = useState(0);
  const trayInputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const trayModalRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const initialInputValueRef = useRef(initialInputValue);
  initialInputValueRef.current = initialInputValue;
  const originalOverflowRef = useRef("");
  const virtualKeyboardHeightAdjustSubscription = useRef(/** @type {function | null} */ (null));
  const virtualKeyboardExplicitlyClosedRef = useRef(false);
  const isMountRef = useRef(true);
  const readonlyResetTimeoutRef = useRef(
    /** @type {ReturnType<typeof setTimeout> | null} */ (null),
  );

  // Handle tray input change
  const handleTrayInputChange = useCallback(
    /**
     * @param {import('preact/compat').ChangeEvent<HTMLInputElement>} e
     */
    (e) => {
      const value = e.currentTarget.value;
      setTrayInputValue(value);
      onInputChange(value);
    },
    [onInputChange],
  );

  const preventKeyboardReopenOnOptionTap = useCallback(() => {
    const input = trayInputRef.current;
    if (!input) return;
    const shouldTemporarilyDisableInput =
      virtualKeyboardExplicitlyClosedRef.current === true && document.activeElement === input;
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

  // Setup virtual keyboard subscription and overflow handling when tray opens
  // Also clear states on close
  useEffect(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      if (!isOpen) return;
    }
    if (isOpen) {
      const initial = initialInputValueRef.current || "";
      setTrayInputValue(initial);
      const scrollingElement = /** @type {HTMLElement} */ (
        document.scrollingElement || document.documentElement
      );
      originalOverflowRef.current = scrollingElement.style.overflow;
      scrollingElement.style.overflow = "hidden";
      if (!virtualKeyboardHeightAdjustSubscription.current) {
        virtualKeyboardHeightAdjustSubscription.current = subscribeToVirtualKeyboard({
          heightCallback(keyboardHeight, isVisible) {
            setVirtualKeyboardHeight(isVisible ? keyboardHeight : 0);
            virtualKeyboardExplicitlyClosedRef.current = !isVisible;
          },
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
    // else on close, clear states
    setTrayInputValue("");
    setVirtualKeyboardHeight(0);
  }, [isOpen]);

  // Children contains the SearchableList component

  if (!isOpen) {
    return null;
  }

  return (
    // I couldn't use native <dialog> element because trying to focus input right
    // after dialog.close() doesn't seem to work on Chrome (Android).
    <div
      ref={trayModalRef}
      className={`PreactDatefield-modal ${`PreactDatefield--${theme}`}`}
      style={{ display: isOpen ? null : "none" }}
      onClick={(e) => {
        // Close modal when clicking backdrop
        if (e.target === trayModalRef.current) {
          onClose();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
        }
      }}
      // biome-ignore lint/a11y/useSemanticElements: Custom modal implementation instead of dialog element
      role="dialog"
      aria-modal="true"
      aria-labelledby={trayLabel ? `${id}-tray-label` : undefined}
      tabIndex={-1}
    >
      <div className={`PreactDatefield-tray ${`PreactDatefield--${theme}`}`}>
        <div className="PreactDatefield-trayHeader">
          {trayLabel && (
            <label
              id={`${id}-tray-label`}
              className="PreactDatefield-trayLabel"
              htmlFor={`${id}-tray-input`}
            >
              {trayLabel}
            </label>
          )}
          <div
            className={`PreactDatefield-trayInputWrap ${!trayLabel ? "PreactDatefield-trayInputWrap--noLabel" : ""}`}
          >
            <input
              id={`${id}-tray-input`}
              ref={trayInputRef}
              type="text"
              value={trayInputValue}
              placeholder={translations.searchPlaceholder}
              onChange={handleTrayInputChange}
              onKeyDown={(e) => {
                onKeyDown?.(e);
                if (e.key === "Escape" && !e.defaultPrevented) {
                  onClose();
                }
              }}
              className="PreactDatefield-trayInput"
              role="combobox"
              aria-expanded="true"
              aria-haspopup="listbox"
              aria-controls={`${id}-options-listbox`}
              aria-activedescendant={activeDescendantId || undefined}
              aria-label={trayLabel || translations.searchPlaceholder}
              autoComplete="off"
            />
            {onOpenCalendar ? (
              <button
                type="button"
                className="PreactDatefield-calendarButton PreactDatefield-trayCalendarButton"
                aria-label="Open calendar"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenCalendar();
                }}
              >
                <svg
                  className="PreactDatefield-calendarIcon"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>
        <div
          onMouseDownCapture={preventKeyboardReopenOnOptionTap}
          onTouchStartCapture={preventKeyboardReopenOnOptionTap}
        >
          {children}
        </div>
        {virtualKeyboardHeight > 0 && (
          <div
            className="PreactDatefield-virtualKeyboardSpacer"
            style={{ height: `${virtualKeyboardHeight}px` }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
};

export default TraySearchList;
