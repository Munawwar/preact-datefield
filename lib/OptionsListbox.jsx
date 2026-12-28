import { forwardRef } from "preact/compat";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "preact/hooks";
import { toHTMLId } from "./utils.js";

/**
 * @typedef {Object} Option
 * @property {string} label
 * @property {string} [hint]
 * @property {string} value
 * @property {boolean} [disabled]
 */

/**
 * @typedef {Object} Translations
 * @property {string} searchPlaceholder
 * @property {string} noOptionsFound
 * @property {string} [selectedOption]
 * @property {string} [clearValue]
 * @property {string} [tabSelectHint]
 */

/**
 * @typedef {Object} OptionsListboxProps
 * @property {string} id - Component ID for ARIA attributes
 * @property {Option[]} filteredOptions - Suggestions to display
 * @property {string} [selectedValue] - Currently selected value
 * @property {(selectedValue: string) => void} onOptionSelect - Handle option selection
 * @property {(value: string) => void} [onActiveDescendantChange] - Callback when active descendant changes (for aria-activedescendant)
 * @property {() => void} [onClose] - Handle close after selection
 * @property {Translations} translations - Translation strings
 * @property {string} theme - Theme for styling
 * @property {boolean} isOpen - Whether the list should be visible
 * @property {boolean} shouldUseTray - Whether this is used in tray mode
 * @property {boolean} [showTabHint=true] - Whether to display the Tab select hint on the active option
 * @property {(ref: HTMLUListElement | null) => void} [setDropdownRef] - Callback to set dropdown ref for popper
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
 * @property {() => string} getActiveDescendant - Get the currently active descendant value
 * @property {(value: string) => void} setActiveDescendant - Set the active descendant value
 * @property {() => void} clearActiveDescendant - Clear the active descendant
 */

/**
 * OptionsListbox component - renders a single-select listbox with keyboard navigation and selection
 * @type {import("preact/compat").ForwardRefExoticComponent<OptionsListboxProps & import("preact/compat").RefAttributes<OptionsListboxRef>>}
 */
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
      translations,
      theme,
      isOpen,
      shouldUseTray,
      showTabHint = true,
      setDropdownRef,
    },
    ref,
  ) => {
    const [activeDescendant, setActiveDescendant] = useState("");
    const listRef = useRef(/** @type {HTMLUListElement | null} */ (null));

    const scrollOptionIntoView = useCallback(
      /** @param {string} optionValue */
      (optionValue) => {
        if (!listRef.current || !optionValue) return;
        const elementId = `${id}-option-${toHTMLId(optionValue)}`;
        const selector =
          typeof CSS !== "undefined" && typeof CSS.escape === "function"
            ? `#${CSS.escape(elementId)}`
            : `[id="${elementId.replace(/"/g, '\\"')}"]`;
        const element = listRef.current.querySelector(selector);
        if (element) {
          const listRect = listRef.current.getBoundingClientRect();
          const itemRect = element.getBoundingClientRect();
          // Do not use scrollIntoView, because that would scroll the page as well.
          if (itemRect.bottom > listRect.bottom) {
            listRef.current.scrollTop += itemRect.bottom - listRect.bottom;
          } else if (itemRect.top < listRect.top) {
            listRef.current.scrollTop += itemRect.top - listRect.top;
          }
        }
      },
      [id],
    );

    const navigableOptions = useMemo(
      () => filteredOptions.filter((o) => !o.disabled).map((o) => o.value),
      [filteredOptions],
    );

    useImperativeHandle(
      ref,
      () => ({
        navigateDown: () => {
          if (navigableOptions.length === 0) return;

          const currentIndex = activeDescendant ? navigableOptions.indexOf(activeDescendant) : -1;
          const nextIndex = currentIndex === navigableOptions.length - 1 ? 0 : currentIndex + 1;
          const nextValue = navigableOptions[nextIndex];
          if (nextValue !== undefined) {
            setActiveDescendant(nextValue);
            scrollOptionIntoView(nextValue);
          }
        },
        navigateUp: () => {
          if (navigableOptions.length === 0) return;

          const currentIndex = activeDescendant ? navigableOptions.indexOf(activeDescendant) : 0;
          const prevIndex = currentIndex <= 0 ? navigableOptions.length - 1 : currentIndex - 1;
          const prevValue = navigableOptions[prevIndex];
          if (prevValue !== undefined) {
            setActiveDescendant(prevValue);
            scrollOptionIntoView(prevValue);
          }
        },
        navigateToFirst: () => {
          const firstValue = navigableOptions[0];
          if (firstValue !== undefined) {
            setActiveDescendant(firstValue);
            scrollOptionIntoView(firstValue);
          }
        },
        navigateToLast: () => {
          const lastValue = navigableOptions[navigableOptions.length - 1];
          if (lastValue !== undefined) {
            setActiveDescendant(lastValue);
            scrollOptionIntoView(lastValue);
          }
        },
        navigatePageDown: () => {
          if (navigableOptions.length === 0) return;
          const firstOptionEl = listRef.current?.querySelector(".PreactDatefield-option");
          const itemHeight = firstOptionEl?.getBoundingClientRect().height || 0;
          const pageSize =
            listRef.current && itemHeight > 0
              ? Math.max(1, Math.floor(listRef.current.clientHeight / itemHeight))
              : 10;
          const currentIndex = activeDescendant ? navigableOptions.indexOf(activeDescendant) : -1;
          const targetIndex = Math.min(currentIndex + pageSize, navigableOptions.length - 1);
          const targetValue = navigableOptions[targetIndex];
          if (targetValue !== undefined) {
            setActiveDescendant(targetValue);
            scrollOptionIntoView(targetValue);
          }
        },
        navigatePageUp: () => {
          if (navigableOptions.length === 0) return;
          const firstOptionEl = listRef.current?.querySelector(".PreactDatefield-option");
          const itemHeight = firstOptionEl?.getBoundingClientRect().height || 0;
          const pageSize =
            listRef.current && itemHeight > 0
              ? Math.max(1, Math.floor(listRef.current.clientHeight / itemHeight))
              : 10;
          const currentIndex = activeDescendant
            ? navigableOptions.indexOf(activeDescendant)
            : navigableOptions.length;
          const targetIndex = Math.max(currentIndex - pageSize, 0);
          const targetValue = navigableOptions[targetIndex];
          if (targetValue !== undefined) {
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
        clearActiveDescendant: () => setActiveDescendant(""),
      }),
      [
        activeDescendant,
        navigableOptions,
        scrollOptionIntoView,
        filteredOptions,
        onOptionSelect,
        onClose,
      ],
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
      [setDropdownRef, shouldUseTray],
    );

    if (!isOpen) {
      return null;
    }

    return (
      // biome-ignore lint/a11y/useFocusableInteractive: listbox focus stays on the combobox input via aria-activedescendant
      <ul
        className={[
          "PreactDatefield-options",
          `PreactDatefield--${theme}`,
          shouldUseTray ? "PreactDatefield-options--tray" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        // biome-ignore lint/a11y/useSemanticElements: combobox listbox pattern
        role="listbox"
        id={`${id}-options-listbox`}
        ref={handleListRef}
        onMouseDown={shouldUseTray ? undefined : (e) => e.preventDefault()}
      >
        {filteredOptions.map((option) => {
          const isActive = activeDescendant === option.value;
          const isSelected = Boolean(selectedValue && selectedValue === option.value);
          const isDisabled = option.disabled;
          const optionClasses = [
            "PreactDatefield-option",
            isActive ? "PreactDatefield-option--active" : "",
            isSelected ? "PreactDatefield-option--selected" : "",
            isDisabled ? "PreactDatefield-option--disabled" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <li
              key={option.value}
              id={`${id}-option-${toHTMLId(option.value)}`}
              className={optionClasses}
              // biome-ignore lint/a11y/useSemanticElements: combobox listbox option
              role="option"
              tabIndex={-1}
              aria-selected={isSelected}
              aria-disabled={isDisabled}
              onMouseEnter={() => !isDisabled && setActiveDescendant(option.value)}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (isDisabled) return;
                onOptionSelect(option.value);
                onClose?.();
              }}
            >
              <span className="PreactDatefield-optionLabel">{option.label}</span>
              {option.hint ? (
                <span className="PreactDatefield-optionHint">{option.hint}</span>
              ) : null}
              {!shouldUseTray && showTabHint && isActive ? (
                <kbd className="PreactDatefield-optionTabHint">
                  <span className="PreactDatefield-optionTabIcon">⇥</span>
                  {translations.tabSelectHint || "Tab"}
                </kbd>
              ) : null}
              {isSelected && translations.selectedOption ? (
                <span
                  className="PreactDatefield-srOnly"
                  aria-atomic="true"
                  data-reader="selected"
                  aria-hidden={!isActive}
                >
                  {translations.selectedOption}
                </span>
              ) : null}
            </li>
          );
        })}
        {filteredOptions.length === 0 && (
          <li
            className="PreactDatefield-option PreactDatefield-option--disabled"
            aria-disabled="true"
          >
            {translations.noOptionsFound}
          </li>
        )}
      </ul>
    );
  },
);

export default OptionsListbox;
