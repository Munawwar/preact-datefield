import { forwardRef } from "preact/compat";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "preact/hooks";
import { cx, toHTMLId } from "./utils.js";

/**
 * @typedef {Object} Option
 * @property {string} label
 * @property {string} [hint]
 * @property {string} value
 */

/**
 * @typedef {Object} OptionsListboxProps
 * @property {string} id - Component ID for ARIA attributes
 * @property {Option[]} filteredOptions - Suggestions to display
 * @property {string} [selectedValue] - Currently selected value
 * @property {(selectedValue: string) => void} onOptionSelect - Handle option selection
 * @property {(value: string) => void} [onActiveDescendantChange] - Callback when active descendant changes (for aria-activedescendant)
 * @property {() => void} [onClose] - Handle close after selection
 * @property {string} noOptionsFound - Empty state message
 * @property {boolean} [isError=false] - Whether empty state is an explicit parse/range error
 * @property {string} theme - Theme for styling
 * @property {boolean} isOpen - Whether the list should be visible
 * @property {boolean} shouldUseTray - Whether this is used in tray mode
 * @property {boolean} [showTabHint=true] - Whether to display the Tab select hint on the active option
 * @property {string} [ariaLabelledBy] - Element ID labelling the listbox
 * @property {string} [ariaLabel] - Fallback accessible label for the listbox
 * @property {(ref: HTMLElement | null) => void} [setDropdownRef] - Callback to set dropdown element ref for positioning
 */

/**
 * @typedef {Object} OptionsListboxRef
 * @property {() => void} navigateUp - Navigate to previous option
 * @property {() => void} navigateDown - Navigate to next option
 * @property {() => void} navigateToFirst - Navigate to first option
 * @property {() => void} navigateToLast - Navigate to last option
 * @property {() => void} navigatePageDown - Navigate down by one visible page of options
 * @property {() => void} navigatePageUp - Navigate up by one visible page of options
 * @property {() => boolean} selectActive - Select the currently active option, returns true if selection was made
 * @property {() => void} clearActiveDescendant - Clear the active descendant
 */

/** @type {import("preact/compat").ForwardRefExoticComponent<OptionsListboxProps & import("preact/compat").RefAttributes<OptionsListboxRef>>} */
const OptionsListbox = forwardRef(
  (
    /** @type {OptionsListboxProps} */
    {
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
      showTabHint = true,
      ariaLabelledBy,
      ariaLabel,
      setDropdownRef,
    },
    ref,
  ) => {
    const [activeDescendant, setActiveDescendant] = useState("");
    const listRef = useRef(/** @type {HTMLDivElement | null} */ (null));
    const resolvedActive = isOpen
      ? filteredOptions.some((o) => o.value === activeDescendant)
        ? activeDescendant
        : filteredOptions[0]?.value || ""
      : "";

    const scrollOptionIntoView = useCallback(
      /** @param {string} val */
      (val) => {
        const list = listRef.current;
        if (!list || !val) return;
        const elId = `${id}-option-${toHTMLId(val)}`;
        const selector =
          typeof CSS !== "undefined" && typeof CSS.escape === "function"
            ? `#${CSS.escape(elId)}`
            : `[id="${elId.replace(/"/g, '\\"')}"]`;
        const el = list.querySelector(selector);
        if (!el) return;
        const lr = list.getBoundingClientRect();
        const ir = el.getBoundingClientRect();
        // Do not use scrollIntoView, because that would scroll the page as well.
        if (ir.bottom > lr.bottom) list.scrollTop += ir.bottom - lr.bottom;
        else if (ir.top < lr.top) list.scrollTop += ir.top - lr.top;
      },
      [id],
    );

    useImperativeHandle(
      ref,
      () => {
        const len = filteredOptions.length;
        const cur = () =>
          resolvedActive ? filteredOptions.findIndex((o) => o.value === resolvedActive) : -1;
        /** @param {number} idx */
        const moveTo = (idx) => {
          const val = filteredOptions[idx]?.value;
          if (val !== undefined) {
            setActiveDescendant(val);
            scrollOptionIntoView(val);
          }
        };
        const pageSize = () => {
          const list = listRef.current;
          const h =
            list?.querySelector(".PreactDatefield-option")?.getBoundingClientRect().height || 0;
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
          clearActiveDescendant: () => setActiveDescendant(""),
        };
      },
      [resolvedActive, filteredOptions, scrollOptionIntoView, onOptionSelect, onClose],
    );

    useLayoutEffect(() => {
      setActiveDescendant(isOpen ? filteredOptions[0]?.value || "" : "");
    }, [isOpen, filteredOptions]);

    useEffect(() => {
      onActiveDescendantChange?.(resolvedActive);
    }, [resolvedActive, onActiveDescendantChange]);

    if (!isOpen) return null;

    const hasOptions = filteredOptions.length > 0;

    return (
      <div
        className={cx(
          "PreactDatefield-options",
          theme !== "inherit" && `PreactDatefield--${theme}`,
          shouldUseTray && "PreactDatefield-options--tray",
        )}
        role={hasOptions ? "listbox" : undefined}
        aria-labelledby={hasOptions ? ariaLabelledBy : undefined}
        aria-label={hasOptions && !ariaLabelledBy ? ariaLabel : undefined}
        id={`${id}-options-listbox`}
        ref={(el) => {
          listRef.current = el;
          if (setDropdownRef && !shouldUseTray) setDropdownRef(el);
        }}
        onMouseDown={shouldUseTray ? undefined : (e) => e.preventDefault()}
      >
        {hasOptions ? (
          filteredOptions.map((option) => {
            const isActive = resolvedActive === option.value;
            const isSelected = Boolean(selectedValue && selectedValue === option.value);
            return (
              <div
                key={option.value}
                id={`${id}-option-${toHTMLId(option.value)}`}
                className={cx(
                  "PreactDatefield-option",
                  isActive && "PreactDatefield-option--active",
                  isSelected && "PreactDatefield-option--selected",
                )}
                // biome-ignore lint/a11y/useSemanticElements: combobox listbox option
                role="option"
                tabIndex={-1}
                aria-selected={isSelected}
                onMouseEnter={() => setActiveDescendant(option.value)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onOptionSelect(option.value);
                  onClose?.();
                }}
              >
                <span className="PreactDatefield-optionLabel">{option.label}</span>
                {option.hint ? (
                  <span className="PreactDatefield-optionHint">{option.hint}</span>
                ) : null}
                {!shouldUseTray && showTabHint && isActive ? (
                  // biome-ignore lint/a11y/noAriaHiddenOnFocusable: <kbd> is non-focusable decorative shortcut hint
                  <kbd className="PreactDatefield-optionTabHint" aria-hidden="true">
                    <span className="PreactDatefield-optionTabIcon">⇥</span>Tab
                  </kbd>
                ) : null}
              </div>
            );
          })
        ) : (
          <div
            className={cx(
              "PreactDatefield-option",
              isError ? "PreactDatefield-option--error" : "PreactDatefield-option--disabled",
            )}
            // biome-ignore lint/a11y/useSemanticElements: non-option empty/error status row
            role="status"
            aria-live="polite"
          >
            {noOptionsFound}
          </div>
        )}
      </div>
    );
  },
);

export default OptionsListbox;
