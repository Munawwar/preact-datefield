import { useLayoutEffect, useRef, useState } from "preact/hooks";
import { subscribeToVirtualKeyboard } from "./hooks.js";
import { cx, trapFocusTab } from "./utils.js";

const CALENDAR_ICON_PATH =
  "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z";

/**
 * Shared calendar toggle icon button used by both desktop field and mobile tray.
 * @param {import("preact").JSX.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }} props
 */
export const CalendarButton = ({ className, ...props }) => (
  <button
    type="button"
    aria-label="Open calendar"
    className={cx("PreactDatefield-calendarButton", className)}
    {...props}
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
);

/**
 * @typedef {Object} TraySearchListProps
 * @property {string} id - Component ID for ARIA attributes
 * @property {boolean} isOpen - Whether the tray is open
 * @property {() => void} onClose - Callback to close the tray
 * @property {string} [trayLabel] - Label for the tray header
 * @property {string} theme - Theme ('inherit' | 'light' | 'dark' | 'system')
 * @property {string} placeholder - Search input placeholder text
 * @property {string} value - Controlled search input value
 * @property {(value: string) => void} onInputChange - Handle input change
 * @property {(e: import('preact/compat').KeyboardEvent<HTMLInputElement>) => void} [onKeyDown] - Forward keyboard events from tray input
 * @property {() => void} [onOpenCalendar] - Optional callback to switch from tray search to visual calendar
 * @property {string} [activeDescendantId] - Active descendant option element ID
 * @property {boolean} [isInvalid] - Whether the current search input has an explicit parse error
 * @property {import("preact").ComponentChildren} children - The OptionsListbox component
 */

/** @param {TraySearchListProps} props */
const TraySearchList = ({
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
  children,
}) => {
  const [kbHeight, setKbHeight] = useState(0);
  const modalRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const inputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const kbClosedRef = useRef(false);
  const roTimerRef = useRef(/** @type {ReturnType<typeof setTimeout> | null} */ (null));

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

  useLayoutEffect(() => {
    if (!isOpen) {
      setKbHeight(0);
      return;
    }
    const scroller = /** @type {HTMLElement} */ (
      document.scrollingElement || document.documentElement
    );
    const prevOverflow = scroller.style.overflow;
    scroller.style.overflow = "hidden";
    const unsub = subscribeToVirtualKeyboard({
      heightCallback(h, visible) {
        setKbHeight(visible ? h : 0);
        kbClosedRef.current = !visible;
      },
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

  const closeButton = (
    <button
      type="button"
      className="PreactDatefield-trayCloseButton"
      aria-label="Close"
      onClick={onClose}
    >
      <span aria-hidden="true">&#x2715;</span>
    </button>
  );

  const themeClass = theme !== "inherit" && `PreactDatefield--${theme}`;

  return (
    <div
      id={`${id}-tray-modal`}
      ref={modalRef}
      className={cx("PreactDatefield-modal", themeClass)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        } else {
          trapFocusTab(modalRef.current, e);
        }
      }}
      // biome-ignore lint/a11y/useSemanticElements: Custom modal instead of native dialog (Chrome Android focus)
      role="dialog"
      aria-modal="true"
      aria-labelledby={trayLabel ? `${id}-tray-label` : undefined}
      aria-label={trayLabel ? undefined : "Select date"}
      tabIndex={-1}
    >
      <div className={cx("PreactDatefield-tray", themeClass)}>
        <div className="PreactDatefield-trayHeader">
          {trayLabel ? (
            <div className="PreactDatefield-trayTop">
              <label
                id={`${id}-tray-label`}
                className="PreactDatefield-trayLabel"
                htmlFor={`${id}-tray-input`}
              >
                {trayLabel}
              </label>
              {closeButton}
            </div>
          ) : null}
          <div
            className={cx(
              "PreactDatefield-trayInputWrap",
              !trayLabel && "PreactDatefield-trayInputWrap--noLabel",
            )}
          >
            <input
              id={`${id}-tray-input`}
              ref={inputRef}
              type="text"
              value={value}
              placeholder={placeholder}
              onChange={(e) => onInputChange(e.currentTarget.value)}
              onKeyDown={(e) => {
                onKeyDown?.(e);
                if (e.key === "Escape" && !e.defaultPrevented) onClose();
              }}
              className="PreactDatefield-trayInput"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-haspopup="listbox"
              aria-controls={`${id}-options-listbox`}
              aria-activedescendant={activeDescendantId || undefined}
              aria-invalid={isInvalid ? "true" : undefined}
              aria-label={trayLabel || placeholder}
              autoComplete="off"
            />
            {value ? (
              <button
                type="button"
                className="PreactDatefield-trayClearButton"
                aria-label="Clear search"
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.stopPropagation();
                  onInputChange("");
                  inputRef.current?.focus();
                }}
              >
                <span aria-hidden="true">&#x2715;</span>
              </button>
            ) : null}
            {onOpenCalendar ? (
              <CalendarButton
                className="PreactDatefield-trayCalendarButton"
                aria-haspopup="dialog"
                aria-controls={`${id}-calendar`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenCalendar();
                }}
              />
            ) : null}
            {!trayLabel ? closeButton : null}
          </div>
        </div>
        <div onMouseDownCapture={preventKbReopen} onTouchStartCapture={preventKbReopen}>
          {children}
        </div>
        {kbHeight > 0 && (
          <div
            className="PreactDatefield-virtualKeyboardSpacer"
            style={{ height: `${kbHeight}px` }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
};

export default TraySearchList;
