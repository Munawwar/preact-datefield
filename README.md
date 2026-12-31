# preact-datefield

> Pre-1.0 (`0.x`): API and behavior may evolve before `1.0`.

`preact-datefield` is a zero-dependency Preact date/datetime input with natural-language parsing, inline ghost-text completion, ranked autocomplete suggestions, and a built-in calendar picker.

Demo (GitHub Pages): https://munawwar.github.io/preact-datefield/example/example.html

## Features

- Date mode and datetime mode
- Natural-language parsing (`Mar 6`, `tomorrow 5pm`, `next Friday`, `30 days ago`, `in 30 mins`, `start of month`, shorthands like `tmrw`/`yest`/`eod`, and QWERTY typo tolerance)
- Inline ghost-text completion (`ArrowRight`)
- ISO value output (`YYYY-MM-DD` for date mode, UTC ISO timestamp for datetime mode)
- Timezone-aware datetime interpretation with DST gap detection
- Start/end boundary inference for partial input
- DMY/MDY/YMD numeric date order controls
- Min/max range constraints (`minValue`, `maxValue`, inclusive)
- Specific invalid-input feedback (`Invalid calendar date`, bound-aware range errors, DST gap, date-only hint)
- Optional `quickPicks` for empty-input quick selection (phrases, labeled items, or ISO values)
- Mobile tray mode enabled automatically on narrow screens (`tray="auto"`) with configurable `trayBreakpoint`
- Built-in lightweight calendar & time picker (enabled by default, lazily mounted on open, zero extra dependencies)
- Form-compatible hidden input support

## Installation

```bash
npm install preact-datefield
```

## Usage

```jsx
import { useState } from "preact/hooks";
import PreactDatefield from "preact-datefield";
import "preact-datefield/style.css";

function App() {
  const [value, setValue] = useState("");

  return (
    <PreactDatefield
      id="start-date"
      mode="datetime"
      timeFavor="start"
      timezone="Asia/Dubai"
      value={value}
      onChange={setValue}
      placeholder="Try: Mar 6, 6pm"
    />
  );
}
```

## Component Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `id` | `string` | auto-generated | Input id |
| `value` | `string` | required | `""`, `YYYY-MM-DD`, or UTC ISO string |
| `onChange` | `(value: string) => void` | required | Receives ISO value or `""` |
| `mode` | `"date" \| "datetime"` | `"date"` | Parsing/output mode |
| `timeFavor` | `"start" \| "end"` | `"start"` | For inferred time boundaries |
| `dayFavor` | `"past" \| "future"` | `"past"` | Direction for weekday-only input (`Sun`, `Monday`) |
| `timezone` | `string` | browser timezone | IANA timezone |
| `dateOrder` | `"auto" \| "MDY" \| "DMY" \| "YMD"` | `"auto"` | Numeric parsing preference |
| `locale` | `string` | browser locale | Used when `dateOrder="auto"` |
| `allowSeconds` | `boolean` | `false` | Allow `HH:mm:ss` input |
| `allowMilliseconds` | `boolean` | `false` | Allow milliseconds input (implies seconds) |
| `minValue` | `string` | `undefined` | Minimum allowed ISO value (inclusive) |
| `maxValue` | `string` | `undefined` | Maximum allowed ISO value (inclusive) |
| `labelFormatter` | `(parts) => string` | `undefined` | Custom display formatting (used in input and dropdown) |
| `placeholder` | `string` | mode-aware examples | Custom input placeholder |
| `required` | `boolean` | `false` | HTML required behavior |
| `disabled` | `boolean` | `false` | Disable input |
| `showClearButton` | `boolean` | `false` | Show clear action button |
| `name` | `string` | `undefined` | Hidden input name |
| `formSubmitCompatible` | `boolean` | `false` | Renders hidden input |
| `theme` | `"inherit" \| "light" \| "dark" \| "system"` | `"inherit"` | Visual theme (`"inherit"` follows page `color-scheme`) |
| `tray` | `boolean \| "auto"` | `"auto"` | Mobile tray mode (`"auto"` enables tray below `trayBreakpoint`) |
| `trayBreakpoint` | `string` | `"768px"` | Breakpoint when `tray="auto"` |
| `trayLabel` | `string` | inferred | Tray title |
| `quickPicks` | `Array<string \| { value: string, label?: string, hint?: string }>` | `undefined` | Optional quick-pick phrases or ISO values shown when empty |
| `portal` | `HTMLElement` | `document.body` | Dropdown portal target |
| `className` | `string` | `""` | Root class |
| `rootElementProps` | `Record<string, any>` | `undefined` | Root div props |
| `inputProps` | `Record<string, any>` | `undefined` | Input props |
| `maxSuggestions` | `number` | `10` | Suggestion limit |
| `showCalendar` | `boolean` | `true` | Show calendar picker toggle button (calendar DOM mounts lazily on open) |
| `calendar` | `ComponentType` | `PreactCalendar` | Optional custom calendar component override |
| `firstDayOfWeek` | `number` | locale default | First day of week (`0` Sun .. `6` Sat) for calendar |
| `onBlur` | `(event: FocusEvent) => void` | `undefined` | Blur callback |

## Calendar Picker

The built-in zero-dependency calendar & time picker is enabled by default (`showCalendar={true}`) and lazily mounted only when opened — pass `showCalendar={false}` to hide it. Only a single CSS import (`preact-datefield/style.css`) is needed.

## Parser API (Headless)

The parser has zero Preact dependency and can be imported directly via `preact-datefield/parser`:

- `parseDate(input, options)` — parse and validate date/datetime text in one pass, returning `{ suggestions, isEmpty, isValid, reason, invalidDetail, error }` (where `invalidDetail` is `"dst_gap" | "invalid_date" | "out_of_bounds" | "time_not_allowed" | null`)
- `isoToDisplayLabel(value, options)` — format an ISO value into a display label without running the NLP parser
- `getDateGhostCompletion(input)` — compute an inline ghost-text completion tail (e.g. `"tom"` → `"orrow"`)

`parseDate` supports options including:

- `mode`, `timeFavor`, `dayFavor`, `timezone`, `now`, `dateOrder`, `locale`
- `allowSeconds`, `allowMilliseconds`
- `minValue`, `maxValue` (inclusive)
- `includeDefaultOption` (default `true`)
- `defaultDate` (default: `now`)
- `maxOptions`, `required`

## Development & Testing

```bash
npm run dev      # watch build + example server at http://localhost:3050/example/example.html
npm run build    # build ESM/CJS bundles and .d.ts declarations
npm test         # build and run parser + UI tests
npm run lint     # format & lint with Biome
npm run tsc      # typecheck with TypeScript
```

## License

MIT
