export function CalendarButton({ className, ...props }: import("preact").JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string;
}): import("preact").JSX.Element;
export default TraySearchList;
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
     * - Theme ('inherit' | 'light' | 'dark' | 'system')
     */
    theme: string;
    /**
     * - Search input placeholder text
     */
    placeholder: string;
    /**
     * - Controlled search input value
     */
    value: string;
    /**
     * - Handle input change
     */
    onInputChange: (value: string) => void;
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
     * - Whether the current search input has an explicit parse error
     */
    isInvalid?: boolean | undefined;
    /**
     * - The OptionsListbox component
     */
    children: import("preact").ComponentChildren;
};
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
declare function TraySearchList({ id, isOpen, onClose, trayLabel, theme, placeholder, value, onInputChange, onKeyDown, onOpenCalendar, activeDescendantId, isInvalid, children, }: TraySearchListProps): import("preact").JSX.Element | null;
