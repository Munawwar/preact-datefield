# preact-datefield

> Work in progress: API and behavior may change.

`preact-datefield` is a Preact date/datetime input with natural-language parsing, inline ghost-text completion, and ranked autocomplete suggestions.

Demo (GitHub Pages): https://munawwar.github.io/preact-datefield/example/example.html

## Project Status

This project is not published to npm yet.

## Features

- Date mode and datetime mode
- Natural-language parsing (`Mar 6`, `tomorrow 5pm`, `next Friday`, `30 days ago`, shorthands like `tmrw`/`yest`/`eod`, and QWERTY typo tolerance)
- Inline ghost-text completion (`ArrowRight` / `Tab`)
- ISO value output (`YYYY-MM-DD` for date mode, UTC ISO timestamp for datetime mode)
- Timezone-aware datetime interpretation with DST gap detection
- Start/end boundary inference for partial input
- DMY/MDY/YMD numeric date order controls
- Min/max range constraints (`minValue`, `maxValue`, `bounds`)
- Specific invalid-input feedback (`Invalid calendar date`, `Outside allowed date range`, DST gap)
- Mobile tray mode with configurable `trayBreakpoint`
- Built-in lightweight calendar & time picker (enabled by default, lazily mounted on open, zero extra dependencies)
- Form-compatible hidden input support

## Local Usage (from repo)

```jsx
import { useState } from "preact/hooks";
import PreactDatefield from "./dist/esm/PreactDatefield.js";
import "./dist/esm/PreactDatefield.css";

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
| `favor` | `"start" \| "end"` | `undefined` | Deprecated alias for `timeFavor` |
| `dayFavor` | `"past" \| "future"` | `"past"` | Direction for weekday-only input (`Sun`, `Monday`) |
| `timezone` | `string` | browser timezone | IANA timezone |
| `dateOrder` | `"auto" \| "MDY" \| "DMY" \| "YMD"` | `"auto"` | Numeric parsing preference |
| `locale` | `string` | browser locale | Used when `dateOrder="auto"` |
| `allowSeconds` | `boolean` | `false` | Allow `HH:mm:ss` input |
| `allowMilliseconds` | `boolean` | `false` | Allow milliseconds input (implies seconds) |
| `minValue` | `string` | `undefined` | Minimum allowed ISO value |
| `maxValue` | `string` | `undefined` | Maximum allowed ISO value |
| `bounds` | `"inclusive" \| "exclusive"` | `"inclusive"` | Applies to both min/max checks |
| `labelFormatter` | `(parts) => string` | `undefined` | Custom display formatting (used in input and dropdown) |
| `placeholder` | `string` | mode-aware examples | Custom input placeholder |
| `required` | `boolean` | `false` | HTML required behavior |
| `disabled` | `boolean` | `false` | Disable input |
| `showClearButton` | `boolean` | `false` | Show clear action button |
| `name` | `string` | `undefined` | Hidden input name |
| `formSubmitCompatible` | `boolean` | `false` | Renders hidden input |
| `theme` | `"light" \| "dark" \| "system"` | `"system"` | Visual theme |
| `tray` | `boolean \| "auto"` | `false` | Mobile tray mode |
| `trayBreakpoint` | `string` | `"768px"` | Breakpoint when `tray="auto"` |
| `trayLabel` | `string` | inferred | Tray title |
| `portal` | `HTMLElement` | `document.body` | Dropdown portal target |
| `className` | `string` | `""` | Root class |
| `rootElementProps` | `Record<string, any>` | `undefined` | Root div props |
| `inputProps` | `Record<string, any>` | `undefined` | Input props |
| `maxSuggestions` | `number` | `10` | Suggestion limit |
| `showCalendar` | `boolean` | `true` | Show calendar picker toggle button (calendar DOM mounts lazily on open) |
| `calendar` | `ComponentType` | `PreactCalendar` | Optional custom calendar component override |
| `firstDayOfWeek` | `number` | locale default | First day of week (`0` Sun .. `6` Sat) for calendar |
| `onBlur` | `(event: FocusEvent) => void` | `undefined` | Blur callback |

## Calendar Picker (`PreactCalendar` / `preact-datefield/calendar`)

The built-in zero-dependency calendar & time picker is enabled by default (`showCalendar={true}`) and lazily mounted only when opened — pass `showCalendar={false}` to hide it. Only a single CSS import (`preact-datefield/style.css`) is needed.

You can also import `PreactCalendar` standalone (from `preact-datefield` or `preact-datefield/calendar`) for inline single-date or dual-month date-range selection (`selectionMode="range"`, `months={2}`, emitting `"YYYY-MM-DD/YYYY-MM-DD"`):

```jsx
import PreactCalendar from "preact-datefield/calendar";
import "preact-datefield/calendar.css";

<PreactCalendar
  selectionMode="range"
  months={2}
  value={range}
  onChange={setRange}
/>;
```

## Parser API

The package also exports standalone parser helpers:

- `buildDateSuggestions(input, options)` — parse single date/datetime text into ranked suggestions
- `buildDateRangeSuggestions(input, options)` — parse range text (`Mar 6 to Mar 8`, `Mar 6 9am to 5pm`, `last 30 days`, `Mar 6 -> Mar 8`, etc.) into ranked range suggestions
- `validateDateInput(input, options)` — UI-agnostic validation returning `{ isValid, isEmpty, reason, invalidDetail, message, suggestions }` where `invalidDetail` is `"dst_gap" | "invalid_date" | "out_of_bounds" | null`
- `isoToDisplayLabel(value, options)` — format an ISO value into a display label without running the NLP parser
- `getDateGhostCompletion(input)` — compute an inline ghost-text completion tail (e.g. `"tom"` → `"orrow"`)

`buildDateSuggestions` and `buildDateRangeSuggestions` support options including:

- `mode`, `timeFavor`, `dayFavor`, `timezone`, `now`, `dateOrder`, `locale`
- `allowSeconds`, `allowMilliseconds`
- `minValue`, `maxValue`, `bounds`
- `includeDefaultOption` (default `true` for single dates)
- `defaultDate` (default: `now`)
- `maxOptions`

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
