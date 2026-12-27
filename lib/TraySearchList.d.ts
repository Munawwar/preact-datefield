export default TraySearchList;
export type Translations = import("./OptionsListbox.jsx").Translations;
export type VNode = import("preact").VNode;
export type TraySearchListProps = {
    /**
     * - Component ID for ARIA attributes
     */
    id: string;
    /**
     * - Whether the tray is open
     */
    isOpen: boolean;
    /**
     * - Callback to close the tray
     */
    onClose: () => void;
    /**
     * - Label for the tray header
     */
    trayLabel?: string | undefined;
    /**
     * - Theme ('light' | 'dark' | 'system')
     */
    theme: string;
    /**
     * - Translation strings
     */
    translations: Translations;
    /**
     * - Handle input change
     */
    onInputChange: (value: string) => void;
    /**
     * - Initial input value when tray opens
     */
    initialInputValue?: string | undefined;
    /**
     * - Forward keyboard events from tray input
     */
    onKeyDown?: ((e: import("preact/compat").KeyboardEvent<HTMLInputElement>) => void) | undefined;
    /**
     * - Optional callback to switch from tray search to visual calendar
     */
    onOpenCalendar?: (() => void) | undefined;
    /**
     * - Active descendant option element ID
     */
    activeDescendantId?: string | undefined;
    /**
     * - The AutocompleteList component
     */
    children: import("preact").ComponentChildren;
};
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
declare function TraySearchList({ id, isOpen, onClose, trayLabel, theme, translations, onInputChange, initialInputValue, onKeyDown, onOpenCalendar, activeDescendantId, children, }: TraySearchListProps): import("preact").JSX.Element | null;
