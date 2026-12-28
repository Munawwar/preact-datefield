import { useEffect, useRef, useState } from "preact/hooks";
import { subscribeToVirtualKeyboard } from "./hooks.js";
import { CALENDAR_ICON_PATH, cx } from "./utils.js";

/**
 * @typedef {Object} TraySearchListProps
 * @property {string} id - Component ID for ARIA attributes
 * @property {boolean} isOpen - Whether the tray is open
 * @property {() => void} onClose - Callback to close the tray
 * @property {string} [trayLabel] - Label for the tray header
 * @property {string} theme - Theme ('light' | 'dark' | 'system')
 * @property {string} placeholder - Search input placeholder text
 * @property {(value: string) => void} onInputChange - Handle input change
 * @property {string} [initialInputValue] - Initial input value when tray opens
 * @property {(e: import('preact/compat').KeyboardEvent<HTMLInputElement>) => void} [onKeyDown] - Forward keyboard events from tray input
 * @property {() => void} [onOpenCalendar] - Optional callback to switch from tray search to visual calendar
 * @property {string} [activeDescendantId] - Active descendant option element ID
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
  onInputChange,
  initialInputValue = "",
  onKeyDown,
  onOpenCalendar,
  activeDescendantId,
  children,
}) => {
  const [trayInputValue, setTrayInputValue] = useState("");
  const [kbHeight, setKbHeight] = useState(0);
  const inputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const initialRef = useRef(initialInputValue);
  initialRef.current = initialInputValue;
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

  useEffect(() => {
    if (!isOpen) {
      setTrayInputValue("");
      setKbHeight(0);
      return;
    }
    const initial = initialRef.current || "";
    setTrayInputValue(initial);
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

  return (
    <div
      className={`PreactDatefield-modal PreactDatefield--${theme}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      // biome-ignore lint/a11y/useSemanticElements: Custom modal instead of native dialog (Chrome Android focus)
      role="dialog"
      aria-modal="true"
      aria-labelledby={trayLabel ? `${id}-tray-label` : undefined}
      tabIndex={-1}
    >
      <div className={`PreactDatefield-tray PreactDatefield--${theme}`}>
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
            className={cx(
              "PreactDatefield-trayInputWrap",
              !trayLabel && "PreactDatefield-trayInputWrap--noLabel",
            )}
          >
            <input
              id={`${id}-tray-input`}
              ref={inputRef}
              type="text"
              value={trayInputValue}
              placeholder={placeholder}
              onChange={(e) => {
                const v = e.currentTarget.value;
                setTrayInputValue(v);
                onInputChange(v);
              }}
              onKeyDown={(e) => {
                onKeyDown?.(e);
                if (e.key === "Escape" && !e.defaultPrevented) onClose();
              }}
              className="PreactDatefield-trayInput"
              role="combobox"
              aria-expanded="true"
              aria-haspopup="listbox"
              aria-controls={`${id}-options-listbox`}
              aria-activedescendant={activeDescendantId || undefined}
              aria-label={trayLabel || placeholder}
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
                  <path d={CALENDAR_ICON_PATH} />
                </svg>
              </button>
            ) : null}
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
