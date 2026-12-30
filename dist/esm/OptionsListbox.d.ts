export default OptionsListbox;
export type Option = {
    label: string;
    hint?: string | undefined;
    value: string;
};
export type OptionsListboxProps = {
    /**
     * - Component ID for ARIA attributes
     */
    id: string;
    /**
     * - Suggestions to display
     */
    filteredOptions: Option[];
    /**
     * - Currently selected value
     */
    selectedValue?: string | undefined;
    /**
     * - Handle option selection
     */
    onOptionSelect: (selectedValue: string) => void;
    /**
     * - Callback when active descendant changes (for aria-activedescendant)
     */
    onActiveDescendantChange?: ((value: string) => void) | undefined;
    /**
     * - Handle close after selection
     */
    onClose?: (() => void) | undefined;
    /**
     * - Empty state message
     */
    noOptionsFound: string;
    /**
     * - Whether empty state is an explicit parse/range error
     */
    isError?: boolean | undefined;
    /**
     * - Theme for styling
     */
    theme: string;
    /**
     * - Whether the list should be visible
     */
    isOpen: boolean;
    /**
     * - Whether this is used in tray mode
     */
    shouldUseTray: boolean;
    /**
     * - Whether to display the Tab select hint on the active option
     */
    showTabHint?: boolean | undefined;
    /**
     * - Element ID labelling the listbox
     */
    ariaLabelledBy?: string | undefined;
    /**
     * - Fallback accessible label for the listbox
     */
    ariaLabel?: string | undefined;
    /**
     * - Callback to set dropdown element ref for positioning
     */
    setDropdownRef?: ((ref: HTMLElement | null) => void) | undefined;
};
export type OptionsListboxRef = {
    /**
     * - Navigate to previous option
     */
    navigateUp: () => void;
    /**
     * - Navigate to next option
     */
    navigateDown: () => void;
    /**
     * - Navigate to first option
     */
    navigateToFirst: () => void;
    /**
     * - Navigate to last option
     */
    navigateToLast: () => void;
    /**
     * - Navigate down by one visible page of options
     */
    navigatePageDown: () => void;
    /**
     * - Navigate up by one visible page of options
     */
    navigatePageUp: () => void;
    /**
     * - Select the currently active option, returns true if selection was made
     */
    selectActive: () => boolean;
    /**
     * - Clear the active descendant
     */
    clearActiveDescendant: () => void;
};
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
declare const OptionsListbox: import("preact/compat").ForwardRefExoticComponent<OptionsListboxProps & import("preact/compat").RefAttributes<OptionsListboxRef>>;
