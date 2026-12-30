import {
  calendarPartsToUTCISO,
  daysInMonth,
  formatBoundLabel,
  formatISODate,
  formatInvalidDateMessage,
  getCalendarDateInTimeZone,
  getOffsetMs,
  getZonedParts,
  isValidDate,
  isoToCalendarParts,
  pad,
  parseISODate,
  resolveTimezone,
  shiftDate,
  startOfWeek,
} from "./calendarUtils.js";

const MONTH_KEYS =
  "january february march april may june july august september october november december".split(
    " ",
  );
const MONTH_ALIASES = MONTH_KEYS.map((m) => [m.slice(0, 3)]);
const MONTH_SHORT = MONTH_KEYS.map((m) => (m[0] || "").toUpperCase() + m.slice(1, 3));
const WEEKDAY_KEYS = "sunday monday tuesday wednesday thursday friday saturday".split(" ");
const WEEKDAY_LABELS = WEEKDAY_KEYS.map((w) => (w[0] || "").toUpperCase() + w.slice(1));
const WEEKDAY_ALIASES = "sun|mon|tue,tues|wed,weds|thu,thur,thurs|fri|sat"
  .split("|")
  .map((s) => s.split(","));
const WORD_ONES =
  "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
    " ",
  );
const WORD_TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const RELATIVE_DAY_KEYS = ["today", "tomorrow", "yesterday"];
const WEEKDAY_DIRECTION_KEYS = [
  "last",
  "past",
  "previous",
  "next",
  "coming",
  "upcoming",
  "following",
];

/** @type {Record<string, number>} */
const RELATIVE_DAY_SHORTHANDS = {};
for (const [days, words] of /** @type {Array<[number, string]>} */ ([
  [0, "today tdy 2day"],
  [1, "tomorrow tmr tmrw tmrrw 2mrw tomrrow tomorow"],
  [-1, "yesterday yest ydy ystrdy yestrday yesturday"],
])) {
  for (const w of words.split(" ")) RELATIVE_DAY_SHORTHANDS[w] = days;
}

/** @type {Record<string, [number, number]>} */
const QWERTY_COORDS = {};
["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((row, r) => {
  for (let c = 0; c < row.length; c += 1) {
    const ch = row[c];
    if (ch) QWERTY_COORDS[ch] = [r, c + r * 0.5];
  }
});

/**
 * @typedef {"date" | "datetime"} DateParserMode
 * @typedef {"start" | "end"} DateBoundaryPreference
 * @typedef {"past" | "future"} DateDayPreference
 * @typedef {"auto" | "MDY" | "DMY" | "YMD"} DateOrder
 * @typedef {"none" | "startOfDay" | "endOfDay" | "startOfWeek" | "endOfWeek" | "startOfMonth" | "endOfMonth" | "startOfYear" | "endOfYear"} InferredBoundary
 * @typedef {import("./calendarUtils.js").InvalidDateDetail} InvalidDateDetail
 * @typedef {import("./calendarUtils.js").CalendarDate} CalendarDate
 *
 * @typedef {Object} DateParserOptions
 * @property {DateParserMode} [mode="date"]
 * @property {DateBoundaryPreference} [timeFavor="start"]
 * @property {DateDayPreference} [dayFavor="past"]
 * @property {string} [timezone]
 * @property {Date} [now]
 * @property {string} [locale]
 * @property {DateOrder} [dateOrder="DMY"]
 * @property {boolean} [allowSeconds=false]
 * @property {boolean} [allowMilliseconds=false]
 * @property {boolean} [includeDefaultOption=true]
 * @property {Date} [defaultDate]
 * @property {string} [minValue]
 * @property {string} [maxValue]
 * @property {number} [maxOptions=10]
 * @property {boolean} [required=false]
 *
 * @typedef {Object} DateSuggestion
 * @property {string} label
 * @property {string} hint
 * @property {string} value
 * @property {number} score
 * @property {string} timezone
 * @property {DateParserMode} mode
 * @property {InferredBoundary} inferredBoundary
 * @property {boolean} inferredYear
 * @property {boolean} inferredMonth
 * @property {boolean} inferredDay
 * @property {boolean} inferredTime
 * @property {number} year
 * @property {number} month
 * @property {number} day
 * @property {number} hour
 * @property {number} minute
 * @property {number} second
 * @property {number} millisecond
 *
 * @typedef {Object} ParseDateResult
 * @property {DateSuggestion[]} suggestions Ranked date/datetime suggestions
 * @property {boolean} isEmpty True when input has no non-whitespace characters
 * @property {boolean} isValid True when input is valid (empty is valid unless `required` is true)
 * @property {"empty" | "invalid" | null} reason Failure category when `isValid` is false
 * @property {InvalidDateDetail} invalidDetail Specific failure code (`"dst_gap" | "invalid_date" | "out_of_bounds" | "time_not_allowed" | null`)
 * @property {string | null} error Human-readable error message when `invalidDetail` is set
 *
 * @typedef {{ mode: DateParserMode, timeFavor: DateBoundaryPreference, dayFavor: DateDayPreference, now: Date, defaultDate: Date, includeDefault: boolean, timezone: string, order: DateOrder, allowS: boolean, allowMs: boolean, min: number | null, max: number | null, minIso: string | undefined, maxIso: string | undefined, maxOpts: number }} ResolvedOpts
 * @typedef {{ hour: number, minute: number, second: number, millisecond: number, used: Set<number>, assumed: boolean, hadS: boolean, hadMs: boolean }} ParsedTime
 * @typedef {{ year: number, month: number, day: number, used: Set<number>, exY: boolean, exM: boolean, exD: boolean, ambig: boolean, orderTag: "" | "M/D" | "D/M", pen: number, part: boolean, boundary: InferredBoundary, weekday: number | null }} ParsedDate
 */

/** @param {string} s */
const normalizeInput = (s) => s.toLowerCase().replace(/[,]+/g, " ").replace(/\s+/g, " ").trim();
/** @param {string} s */
const normalizeToken = (s) =>
  s
    .toLowerCase()
    .replace(/,/g, "")
    .replace(/^[.]+|[.]+$/g, "");
/** @param {string} s */
const toInt = (s) => (/^\d+$/.test(s) ? Number(s) : null);
/** @param {InferredBoundary} b */
const boundaryLabel = (b) => (b === "none" ? "" : b.replace(/([A-Z])/g, " $1").toLowerCase());
/** @param {"start" | "end"} edge @param {string} unit @returns {InferredBoundary} */
const makeBoundary = (edge, unit) =>
  /** @type {InferredBoundary} */ (`${edge}Of${(unit[0] || "").toUpperCase()}${unit.slice(1)}`);
/** @param {number} n @param {string} u */
const plural = (n, u) => `${n} ${u}${n === 1 ? "" : "s"}`;

/** @param {string} token */
function toDayNumber(token) {
  const n = toInt(token);
  if (n !== null) return n >= 1 && n <= 31 ? n : null;
  const m = token.toLowerCase().match(/^(\d{1,2})([a-z]{1,4})$/);
  if (!m || /^(a|am|p|pm)$/.test(m[2] || "")) return null;
  const day = Number(m[1]);
  return day >= 1 && day <= 31 ? day : null;
}

/** @param {string} a @param {string} b */
function damerauLevenshtein(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const mat = new Float32Array(rows * cols);
  for (let i = 0; i < rows; i += 1) mat[i * cols] = i;
  for (let j = 0; j < cols; j += 1) mat[j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const ca = a[i - 1] || "";
      const cb = b[j - 1] || "";
      let sub = 1;
      if (ca === cb) {
        sub = 0;
      } else {
        const pa = QWERTY_COORDS[ca];
        const pb = QWERTY_COORDS[cb];
        if (pa && pb && (pa[0] - pb[0]) ** 2 + (pa[1] - pb[1]) ** 2 <= 1.5) sub = 0.5;
      }
      const cell = i * cols + j;
      let dist = Math.min(
        (mat[cell - cols] ?? 0) + 1,
        (mat[cell - 1] ?? 0) + 1,
        (mat[cell - cols - 1] ?? 0) + sub,
      );
      if (i > 1 && j > 1 && ca === b[j - 2] && a[i - 2] === cb) {
        dist = Math.min(dist, (mat[cell - cols * 2 - 2] ?? 0) + 1);
      }
      mat[cell] = dist;
    }
  }
  return mat[rows * cols - 1] ?? 0;
}

/** @param {string} token @param {string[]} keys */
function fuzzyWordMatches(token, keys) {
  const out = [];
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (!key) continue;
    const distance = damerauLevenshtein(token, key);
    if (distance <= (key.length >= 8 ? 2 : 1)) out.push({ index: i, distance });
  }
  return out.sort((a, b) => a.distance - b.distance || a.index - b.index);
}

/** @param {string} token @param {string[]} keys @param {string[][]} aliases */
function matchWordList(token, keys, aliases) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < keys.length; i += 1) {
    const full = keys[i] || "";
    const al = aliases[i] || [];
    if (full.startsWith(token) || al.some((a) => a.startsWith(token))) {
      out.push({ index: i, part: full !== token && !al.includes(token), pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, keys).map((m) => ({
    index: m.index,
    part: true,
    pen: m.distance + 1,
  }));
}

/** @param {string} token */
const monthMatches = (token) =>
  matchWordList(token, MONTH_KEYS, MONTH_ALIASES).map((m) => ({
    month: m.index + 1,
    part: m.part,
    pen: m.pen,
  }));

/** @param {string} token */
const weekdayMatches = (token) =>
  matchWordList(token, WEEKDAY_KEYS, WEEKDAY_ALIASES).map((w) => ({
    weekday: w.index,
    part: w.part,
    pen: w.pen,
  }));

/** @param {string} token @returns {"am" | "pm" | null} */
function parseMeridiem(token) {
  const n = normalizeToken(token).replace(/\./g, "");
  return n === "a" || n === "am" ? "am" : n === "p" || n === "pm" ? "pm" : null;
}

/** @param {DateOrder} dateOrder @param {string | undefined} locale @returns {DateOrder} */
function resolveDateOrder(dateOrder, locale) {
  if (dateOrder && dateOrder !== "auto") return dateOrder;
  if (!locale) return "DMY";
  const joined = new Intl.DateTimeFormat(locale)
    .formatToParts(new Date(Date.UTC(2006, 0, 2)))
    .filter((p) => p.type === "year" || p.type === "month" || p.type === "day")
    .map((p) => p.type)
    .join("-");
  return joined === "month-day-year" ? "MDY" : joined === "year-month-day" ? "YMD" : "DMY";
}

/** @param {number} year @param {number} refYear */
function normalizeYear(year, refYear) {
  if (year >= 1000 && year <= 9999) return year;
  if (year >= 0 && year <= 99) {
    const candidate = Math.floor(refYear / 100) * 100 + year;
    return candidate > refYear + 20 ? candidate - 100 : candidate;
  }
  return null;
}

/** @param {number} first @param {number} second @param {DateOrder} order @returns {Array<{ month: number, day: number, ambig: boolean, pen: number, orderTag: "" | "M/D" | "D/M" }>} */
function getPairMonthDay(first, second, order) {
  if (first < 1 || second < 1 || first > 31 || second > 31 || (first > 12 && second > 12))
    return [];
  if (first > 12) return [{ month: second, day: first, ambig: false, pen: 0, orderTag: "" }];
  if (second > 12) return [{ month: first, day: second, ambig: false, pen: 0, orderTag: "" }];
  if (first === second) return [{ month: first, day: second, ambig: false, pen: 0, orderTag: "" }];
  return order === "DMY"
    ? [
        { month: second, day: first, ambig: true, pen: 0, orderTag: "D/M" },
        { month: first, day: second, ambig: true, pen: 1, orderTag: "M/D" },
      ]
    : [
        { month: first, day: second, ambig: true, pen: 0, orderTag: "M/D" },
        { month: second, day: first, ambig: true, pen: 1, orderTag: "D/M" },
      ];
}

/**
 * @param {string} hRaw @param {string | undefined} mRaw @param {string | undefined} sRaw @param {string | undefined} msRaw
 * @param {"am" | "pm" | null} meridiem @param {boolean} allowS @param {boolean} allowMs
 */
function parseTimeFields(hRaw, mRaw, sRaw, msRaw, meridiem, allowS, allowMs) {
  const hBase = Number(hRaw);
  const minute = mRaw ? Number(mRaw) : 0;
  const second = sRaw ? Number(sRaw) : 0;
  const millisecond = msRaw ? Number(msRaw.padEnd(3, "0").slice(0, 3)) : 0;
  if (
    [hBase, minute, second, millisecond].some(Number.isNaN) ||
    minute < 0 ||
    minute > 59 ||
    second < 0 ||
    second > 59 ||
    millisecond < 0 ||
    millisecond > 999 ||
    (!allowS && !allowMs && sRaw) ||
    (!allowMs && msRaw)
  ) {
    return [];
  }
  const base = { minute, second, millisecond, hadS: Boolean(sRaw), hadMs: Boolean(msRaw) };
  if (meridiem) {
    if (hBase < 1 || hBase > 12) return [];
    return [{ ...base, hour: meridiem === "pm" ? (hBase % 12) + 12 : hBase % 12, assumed: false }];
  }
  if (hBase < 0 || hBase > 23) return [];
  if (hBase >= 13 || hBase === 0) return [{ ...base, hour: hBase, assumed: false }];
  return [
    { ...base, hour: hBase % 12, assumed: true },
    { ...base, hour: (hBase % 12) + 12, assumed: true },
  ];
}

const TIME_ATTACHED_RE =
  /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?(a(?:\.?m)?|p(?:\.?m)?)$/;
const TIME_BASE_RE = /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?$/;

/** @param {string[]} tokens @param {boolean} allowS @param {boolean} allowMs @returns {ParsedTime[]} */
function parseTimeCandidates(tokens, allowS, allowMs) {
  /** @type {ParsedTime[]} */
  const out = [];
  const consumed = new Set();

  /** @param {RegExpMatchArray} match @param {"am" | "pm" | null} meridiem @param {number[]} indices */
  const pushMatches = (match, meridiem, indices) => {
    const parsed = parseTimeFields(
      match[1] || "",
      match[2],
      match[3],
      match[4],
      meridiem,
      allowS,
      allowMs,
    );
    if (!parsed.length) return;
    for (const idx of indices) consumed.add(idx);
    for (const item of parsed) out.push({ ...item, used: new Set(indices) });
  };

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    if (token === "noon" || token === "midday" || token === "midnight") {
      consumed.add(i);
      out.push({
        hour: token === "midnight" ? 0 : 12,
        minute: 0,
        second: 0,
        millisecond: 0,
        used: new Set([i]),
        assumed: false,
        hadS: false,
        hadMs: false,
      });
      continue;
    }
    const attached = token.match(TIME_ATTACHED_RE);
    if (attached) {
      pushMatches(attached, attached[5]?.startsWith("a") ? "am" : "pm", [i]);
      continue;
    }
    const base = token.match(TIME_BASE_RE);
    if (!base) continue;
    const nextMeridiem = i + 1 < tokens.length ? parseMeridiem(tokens[i + 1] || "") : null;
    if (nextMeridiem) pushMatches(base, nextMeridiem, [i, i + 1]);
    else if (base[2]) pushMatches(base, null, [i]);
  }
  return out;
}

/** @param {CalendarDate} today @param {number} targetWeekday @param {DateDayPreference} dayFavor */
function getWeekdayDate(today, targetWeekday, dayFavor) {
  if (dayFavor === "past") {
    return shiftDate(today, { days: -((today.weekday - targetWeekday + 7) % 7) });
  }
  return shiftDate(today, { days: (targetWeekday - today.weekday + 7) % 7 || 7 });
}

/** @param {string} token */
function matchRelativeDayKeyword(token) {
  if (!token) return null;
  if (Object.hasOwn(RELATIVE_DAY_SHORTHANDS, token)) {
    return { days: RELATIVE_DAY_SHORTHANDS[token] ?? 0, part: false };
  }
  if (!/^[a-z]+$/.test(token)) return null;
  if (token.length >= 3) {
    for (let i = 0; i < 3; i += 1) {
      if (RELATIVE_DAY_KEYS[i]?.startsWith(token)) {
        return { days: i === 2 ? -1 : i, part: true };
      }
    }
  }
  if (token.length >= 4) {
    const fuzzy = fuzzyWordMatches(token, RELATIVE_DAY_KEYS)[0];
    if (fuzzy) return { days: fuzzy.index === 2 ? -1 : fuzzy.index, part: true };
  }
  return null;
}

/** @param {string} token @returns {-1 | 0 | 1 | null} */
function getDirectionOffset(token) {
  if (token === "this" || token === "current") return 0;
  if (/^(last|past|previous|prev)$/.test(token)) return -1;
  if (/^(next|coming|upcoming|following)$/.test(token)) return 1;
  return null;
}

/** @param {string} token @returns {"past" | "future" | "this" | null} */
function matchWeekdayDirection(token) {
  const direct = getDirectionOffset(token);
  if (direct !== null && token !== "current") {
    return direct === 0 ? "this" : direct > 0 ? "future" : "past";
  }
  if (token.length >= 4 && /^[a-z]+$/.test(token)) {
    const fuzzy = fuzzyWordMatches(token, WEEKDAY_DIRECTION_KEYS)[0];
    if (fuzzy) return fuzzy.index < 3 ? "past" : "future";
  }
  return null;
}

/** @param {string} raw @returns {number | null} */
function parseWordOrInt(raw) {
  const t = raw.trim();
  if (!t) return null;
  if (/^\d+$/.test(t)) return Number(t);
  if (t === "a" || t === "an") return 1;
  if (t === "couple" || t === "a couple" || t === "a couple of") return 2;
  const oneIdx = WORD_ONES.indexOf(t);
  if (oneIdx !== -1) return oneIdx + 1;
  const tenIdx = WORD_TENS.indexOf(t);
  if (tenIdx !== -1) return (tenIdx + 2) * 10;
  const c = t.match(/^([a-z]+)[\s-]+([a-z]+)$/);
  if (c?.[1] && c[2]) {
    const ti = WORD_TENS.indexOf(c[1]);
    const oi = WORD_ONES.indexOf(c[2]);
    if (ti !== -1 && oi >= 0 && oi < 9) return (ti + 2) * 10 + oi + 1;
  }
  return null;
}

const PAST_OFFSET_RE = /^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+ago$/;
const FUTURE_IN_RE = /^in\s+(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))$/;
const FUTURE_AFTER_RE =
  /^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+(?:from\s+(?:now|today)|later|ahead)$/;

/** @param {string} unit */
function timeUnitMs(unit) {
  if (/^(h|hrs?|hours?)$/.test(unit)) return 3600000;
  if (/^(m|mins?|minutes?)$/.test(unit)) return 60000;
  if (/^(s|secs?|seconds?)$/.test(unit)) return 1000;
  return 0;
}

/** @param {string} str */
function matchRelativeOffset(str) {
  const past = str.match(PAST_OFFSET_RE);
  const m = past || str.match(FUTURE_IN_RE) || str.match(FUTURE_AFTER_RE);
  if (!m) return null;
  const amount = parseWordOrInt(m[1] || m[3] || "");
  if (amount === null) return null;
  return { amount, unit: m[2] || m[4] || "", sign: /** @type {1 | -1} */ (past ? -1 : 1) };
}

/** @param {string} unit @returns {"day" | "week" | "month" | "year" | null} */
function normalizeDurationUnit(unit) {
  if (/^(d|days?)$/.test(unit)) return "day";
  if (/^(w|wks?|weeks?)$/.test(unit)) return "week";
  if (/^(mos?|months?)$/.test(unit)) return "month";
  if (/^(y|yrs?|years?)$/.test(unit)) return "year";
  return null;
}

/** @param {string} tok @returns {"week" | "month" | "year" | null} */
function parseSingularPeriodUnit(tok) {
  if (tok.length < 2 || tok.endsWith("s")) return null;
  const u = normalizeDurationUnit(tok);
  return u && u !== "day" ? u : null;
}

/** @param {number} amount @param {string} unit @param {1 | -1} sign */
function parseDurationDelta(amount, unit, sign) {
  if (Number.isNaN(amount) || amount < 0) return null;
  const u = normalizeDurationUnit(unit);
  return u === "day"
    ? { days: sign * amount }
    : u === "week"
      ? { days: sign * amount * 7 }
      : u === "month"
        ? { months: sign * amount }
        : u === "year"
          ? { years: sign * amount }
          : null;
}

/** @param {boolean} hasPassed @param {number} todayYear @param {DateDayPreference} dayFavor */
const resolveYears = (hasPassed, todayYear, dayFavor) =>
  !hasPassed
    ? [todayYear]
    : dayFavor === "future"
      ? [todayYear + 1, todayYear]
      : [todayYear, todayYear + 1];

/**
 * Compute [start, end] calendar dates for week/month/year with offset (-1 | 0 | 1).
 * @param {"week" | "month" | "year"} unit
 * @param {-1 | 0 | 1} offset
 * @param {CalendarDate} today
 * @returns {[{ year: number, month: number, day: number }, { year: number, month: number, day: number }]}
 */
function getPeriodRange(unit, offset, today) {
  if (unit === "week") {
    const base = shiftDate(startOfWeek(today, 1), { days: offset * 7 });
    return [base, shiftDate(base, { days: 6 })];
  }
  if (unit === "month") {
    const t = shiftDate({ year: today.year, month: today.month, day: 1 }, { months: offset });
    return [
      { year: t.year, month: t.month, day: 1 },
      { year: t.year, month: t.month, day: daysInMonth(t.year, t.month) },
    ];
  }
  const y = today.year + offset;
  return [
    { year: y, month: 1, day: 1 },
    { year: y, month: 12, day: 31 },
  ];
}

/**
 * @param {{ year: number, month: number, day: number }} date
 * @param {Set<number>} used
 * @param {Partial<ParsedDate>} [overrides]
 * @returns {ParsedDate}
 */
function makeParsedDate(date, used, overrides = {}) {
  return {
    year: date.year,
    month: date.month,
    day: date.day,
    used,
    exY: true,
    exM: true,
    exD: true,
    ambig: false,
    orderTag: "",
    pen: 0,
    part: false,
    boundary: "none",
    weekday: null,
    ...overrides,
  };
}

/** @param {string} joined @param {Set<number>} allIndices @param {CalendarDate} today @param {DateDayPreference} dayFavor */
function parsePeriodBoundaryCandidates(joined, allIndices, today, dayFavor) {
  /** @param {"start" | "end"} edge @param {"week" | "month" | "year"} unit @param {-1 | 0 | 1} offset */
  const build = (edge, unit, offset) => {
    const r = getPeriodRange(unit, offset, today);
    return [
      makeParsedDate(r[edge === "end" ? 1 : 0], allIndices, {
        boundary: makeBoundary(edge, unit),
      }),
    ];
  };

  const sh = joined.match(/^([se])o([wmy])$/);
  if (sh?.[1] && sh[2]) {
    const unit = sh[2] === "w" ? "week" : sh[2] === "m" ? "month" : "year";
    return build(sh[1] === "e" ? "end" : "start", unit, 0);
  }

  const bm = joined.match(/^(start|beginning|begin|end)\s+of\s+(?:the\s+)?(.+)$/);
  if (!bm?.[1] || !bm[2]) return [];
  const edge = bm[1] === "end" ? "end" : "start";
  const target = bm[2].trim();

  const parts = target.split(" ");
  if (parts.length <= 2) {
    const uTok = parts[parts.length - 1] || "";
    const unit = parseSingularPeriodUnit(uTok);
    const dir = parts.length === 1 ? 0 : getDirectionOffset(parts[0] || "");
    if (unit && dir !== null) return build(edge, unit, dir);
  }

  if (/^\d{4}$/.test(target)) {
    const y = Number(target);
    return [
      makeParsedDate(
        edge === "end" ? { year: y, month: 12, day: 31 } : { year: y, month: 1, day: 1 },
        allIndices,
        { boundary: makeBoundary(edge, "year") },
      ),
    ];
  }

  const qm = target.match(/^(?:q([1-4])(?:\s+(\d{2,4}))?|(\d{4})\s+q([1-4]))$/);
  if (qm) {
    const q = Number(qm[1] || qm[4]);
    const rawY = qm[2] || qm[3];
    const year = rawY ? normalizeYear(Number(rawY), today.year) : today.year;
    if (year !== null) {
      const m = (q - 1) * 3 + (edge === "end" ? 3 : 1);
      return [
        makeParsedDate(
          { year, month: m, day: edge === "end" ? daysInMonth(year, m) : 1 },
          allIndices,
          { boundary: makeBoundary(edge, "month") },
        ),
      ];
    }
  }

  const mm = target.match(/^(?:([a-z]{3,})(?:\s+(\d{2,4}))?|(\d{4})\s+([a-z]{3,}))$/);
  if (mm) {
    const exact = monthMatches(mm[1] || mm[4] || "").filter((x) => !x.part);
    const rawY = mm[2] || mm[3] || "";
    const explicitYear = rawY ? normalizeYear(Number(rawY), today.year) : null;
    if (exact.length === 1 && exact[0] && (!rawY || explicitYear !== null)) {
      const month = exact[0].month;
      const years =
        explicitYear !== null
          ? [explicitYear]
          : resolveYears(month < today.month, today.year, dayFavor);
      return years.map((year, idx) =>
        makeParsedDate(
          { year, month, day: edge === "end" ? daysInMonth(year, month) : 1 },
          allIndices,
          { exY: explicitYear !== null, pen: idx * 2, boundary: makeBoundary(edge, "month") },
        ),
      );
    }
  }
  return [];
}

/** @param {string[]} tokens @param {Set<number>} consumed @param {CalendarDate} today @param {DateDayPreference} dayFavor */
function parseRelativeDateCandidates(tokens, consumed, today, dayFavor) {
  const rem = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (token) rem.push({ index: i, token });
  }
  if (!rem.length) return [];
  const allIndices = new Set(rem.map((x) => x.index));

  if (rem.length === 1 && rem[0]) {
    const kw = matchRelativeDayKeyword(rem[0].token);
    if (kw) {
      return [
        makeParsedDate(shiftDate(today, { days: kw.days }), new Set([rem[0].index]), {
          part: kw.part,
        }),
      ];
    }
  }

  const joined = rem.map((x) => x.token).join(" ");
  if (/^(?:the )?day (?:after tomorrow|before yesterday)$/.test(joined)) {
    return [
      makeParsedDate(shiftDate(today, { days: joined.includes("after") ? 2 : -2 }), allIndices),
    ];
  }

  const boundaryCands = parsePeriodBoundaryCandidates(joined, allIndices, today, dayFavor);
  if (boundaryCands.length) return boundaryCands;

  if (rem.length === 2 && rem[0] && rem[1]) {
    const [mod, target] = rem;
    const dir = matchWeekdayDirection(mod.token);
    if (dir) {
      const pu = parseSingularPeriodUnit(target.token);
      if (pu) {
        const sign = dir === "future" ? 1 : -1;
        const startOfPeriod = getPeriodRange(pu, dir === "this" ? 0 : sign, today)[0];
        const rawDates =
          dir === "this"
            ? [startOfPeriod]
            : [
                shiftDate(
                  today,
                  pu === "week"
                    ? { days: 7 * sign }
                    : pu === "month"
                      ? { months: sign }
                      : { years: sign },
                ),
                startOfPeriod,
              ];
        const seen = new Set();
        /** @type {ParsedDate[]} */
        const out = [];
        for (const d of rawDates) {
          const k = formatISODate(d);
          if (!seen.has(k)) {
            seen.add(k);
            out.push(makeParsedDate(d, allIndices, { pen: out.length }));
          }
        }
        return out;
      }

      const wMatches = weekdayMatches(target.token);
      if (wMatches.length) {
        /** @type {ParsedDate[]} */
        const out = [];
        const todayIso = (today.weekday + 6) % 7;
        for (const w of wMatches) {
          let cands;
          if (dir === "this") {
            const targetIso = (w.weekday + 6) % 7;
            const sameWeek = shiftDate(today, { days: targetIso - todayIso });
            if (w.weekday === today.weekday) cands = [today];
            else if (targetIso > todayIso) cands = [sameWeek];
            else {
              const up = getWeekdayDate(today, w.weekday, "future");
              cands = dayFavor === "future" ? [up, sameWeek] : [sameWeek, up];
            }
          } else {
            const step = dir === "future" ? 7 : -7;
            if (w.weekday === today.weekday) cands = [shiftDate(today, { days: step })];
            else {
              const nearest = getWeekdayDate(today, w.weekday, dir);
              cands = [nearest, shiftDate(nearest, { days: step })];
            }
          }
          cands.forEach((c, idx) => {
            out.push(
              makeParsedDate(c, new Set([mod.index, target.index]), {
                exY: false,
                exM: false,
                exD: false,
                pen: w.pen + idx,
                part: w.part,
                weekday: w.weekday,
              }),
            );
          });
        }
        return out;
      }
    }
  }

  const offset = matchRelativeOffset(joined);
  if (offset) {
    const delta = parseDurationDelta(offset.amount, offset.unit, offset.sign);
    if (delta) return [makeParsedDate(shiftDate(today, delta), allIndices)];
  }

  // Fallback when extra unrecognized tokens accompany a relative day or direction+weekday
  // (e.g. "tomorrow 3pm xyz"), so the date keyword is not silently dropped.
  if (rem.length > 1) {
    const hasNonRelDate = rem.some(
      (r) => /^(\d{1,4})[/.-](\d{1,2})/.test(r.token) || monthMatches(r.token).length > 0,
    );
    if (!hasNonRelDate) {
      for (let i = 0; i < rem.length - 1; i += 1) {
        const a = rem[i];
        const b = rem[i + 1];
        if (a && b && matchWeekdayDirection(a.token) && weekdayMatches(b.token).length) {
          return parseRelativeDateCandidates(
            tokens,
            new Set(
              tokens.map((_, idx) => idx).filter((idx) => idx !== a.index && idx !== b.index),
            ),
            today,
            dayFavor,
          );
        }
      }
      for (const r of rem) {
        const kw = matchRelativeDayKeyword(r.token);
        if (kw && !kw.part) {
          return [makeParsedDate(shiftDate(today, { days: kw.days }), new Set([r.index]))];
        }
      }
    }
  }
  return [];
}

/**
 * @param {string[]} tokens
 * @param {Set<number>} consumed
 * @param {CalendarDate} today
 * @param {DateOrder} order
 * @param {DateBoundaryPreference} timeFavor
 * @param {DateDayPreference} dayFavor
 * @param {{ bad: boolean }} [diag]
 * @returns {ParsedDate[]}
 */
function parseDateCandidates(tokens, consumed, today, order, timeFavor, dayFavor, diag) {
  const rel = parseRelativeDateCandidates(tokens, consumed, today, dayFavor);
  if (rel.length) return rel;

  /** @type {ParsedDate[]} */
  const out = [];
  const todayUTC = Date.UTC(today.year, today.month - 1, today.day);

  /** @param {number} year @param {number} month @param {number} day @param {Set<number>} used @param {Partial<ParsedDate>} [opts] */
  const push = (year, month, day, used, opts = {}) => {
    if (!isValidDate(year, month, day)) {
      if (diag) diag.bad = true;
      return;
    }
    out.push(makeParsedDate({ year, month, day }, used, opts));
  };

  /** @param {number} month @param {number} day @param {Set<number>} used @param {boolean} ambig @param {number} basePen @param {boolean} part @param {"" | "M/D" | "D/M"} [orderTag=""] */
  const pushYearless = (month, day, used, ambig, basePen, part, orderTag = "") => {
    const passed =
      isValidDate(today.year, month, day) && Date.UTC(today.year, month - 1, day) < todayUTC;
    resolveYears(passed, today.year, dayFavor).forEach((y, i) =>
      push(y, month, day, used, { exY: false, ambig, orderTag, pen: basePen + i * 1.5, part }),
    );
  };

  /** @param {number} a @param {number} b @param {number | null} year @param {Set<number>} used */
  const pushPair = (a, b, year, used) => {
    for (const p of getPairMonthDay(a, b, order)) {
      if (year !== null)
        push(year, p.month, p.day, used, { ambig: p.ambig, orderTag: p.orderTag, pen: p.pen });
      else pushYearless(p.month, p.day, used, p.ambig, p.pen, false, p.orderTag);
    }
  };

  /** @type {Array<{ orig: number, a: number, b: number, c: number | null }>} */
  const separated = [];
  /** @type {Array<{ pos: number, orig: number, len: number, months: ReturnType<typeof monthMatches> }>} */
  const monthToks = [];
  /** @type {Array<{ pos: number, orig: number, value: number, len: number }>} */
  const numToks = [];
  /** @type {Array<{ pos: number, orig: number, value: number }>} */
  const dayToks = [];
  /** @type {Array<{ orig: number, weekdays: ReturnType<typeof weekdayMatches> }>} */
  const weekdayToks = [];
  let hadNamedSep = false;

  /** @param {string} tok @param {number} pos @param {number} orig */
  const classify = (tok, pos, orig) => {
    const months = monthMatches(tok);
    if (months.length) monthToks.push({ pos, orig, len: tok.length, months });
    const weekdays = weekdayMatches(tok);
    if (weekdays.length) weekdayToks.push({ orig, weekdays });
    if (months.length || weekdays.length) return;
    const day = toDayNumber(tok);
    if (day !== null) dayToks.push({ pos, orig, value: day });
    const num = toInt(tok);
    if (num !== null) numToks.push({ pos, orig, value: num, len: tok.length });
  };

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    const sm = token.match(/^(\d{1,4})[/.-](\d{1,2})(?:[/.-](\d{1,4}))?$/);
    if (sm) {
      separated.push({
        orig: i,
        a: Number(sm[1]),
        b: Number(sm[2]),
        c: sm[3] ? Number(sm[3]) : null,
      });
      continue;
    }
    const nm = token.match(/^([a-z0-9]+)[/.-]([a-z0-9]+)(?:[/.-]([a-z0-9]+))?$/);
    if (nm) {
      const parts = [nm[1] || "", nm[2] || "", ...(nm[3] ? [nm[3]] : [])];
      const mIdx = parts.findIndex((p) => /^[a-z]+$/.test(p) && monthMatches(p).length);
      if (
        mIdx !== -1 &&
        parts.every((p, idx) => idx === mIdx || toInt(p) !== null || toDayNumber(p) !== null)
      ) {
        hadNamedSep = true;
        parts.forEach((p, sub) => classify(p, i * 4 + sub, i));
        continue;
      }
    }
    classify(token, i * 4, i);
  }

  for (const { a, b, c, orig } of separated) {
    const used = new Set([orig]);
    if (c !== null) {
      if (a >= 1000 && a <= 9999) push(a, b, c, used);
      else {
        const ny = normalizeYear(c, today.year);
        if (ny !== null) pushPair(a, b, ny, used);
      }
    } else if (a >= 1000 && a <= 9999 && b >= 1 && b <= 12) {
      const isEnd = timeFavor === "end";
      push(a, b, isEnd ? daysInMonth(a, b) : 1, used, {
        exD: false,
        boundary: isEnd ? "endOfMonth" : "startOfMonth",
      });
    } else {
      pushPair(a, b, null, used);
    }
  }

  const yearNums = numToks
    .filter((t) => t.value >= 1000 && t.value <= 9999)
    .map((t) => ({ pos: t.pos, orig: t.orig, value: t.value, isShort: false }));
  const shortYears = numToks
    .filter((t) => t.len === 2 && t.value >= 0 && t.value <= 99)
    .map((t) => ({
      pos: t.pos,
      orig: t.orig,
      value: normalizeYear(t.value, today.year) ?? 2000 + t.value,
      isShort: true,
    }));
  const allYears = [...yearNums, ...shortYears];

  if (monthToks.length && dayToks.length) {
    for (const mt of monthToks) {
      for (const m of mt.months) {
        for (const dt of dayToks) {
          const years = allYears.filter((t) => t.pos !== dt.pos);
          if (years.length) {
            for (const yt of years) {
              const posPen = !yt.isShort
                ? 0
                : mt.pos < yt.pos && yt.pos < dt.pos
                  ? 2
                  : yt.pos < dt.pos
                    ? order === "YMD"
                      ? 0
                      : 1
                    : order === "YMD"
                      ? 1
                      : 0;
              push(yt.value, m.month, dt.value, new Set([mt.orig, dt.orig, yt.orig]), {
                pen: m.pen + posPen,
                part: m.part,
              });
            }
          } else {
            pushYearless(m.month, dt.value, new Set([mt.orig, dt.orig]), false, m.pen, m.part);
          }
        }
      }
    }
  } else if (monthToks.length) {
    const hasOutDay = numToks.some((t) => t.value >= 32 && t.value < 1000);
    if (numToks.some((t) => t.value === 0) || (yearNums.length > 0 && hasOutDay)) {
      if (diag) diag.bad = true;
    } else if (!separated.length && !hasOutDay && numToks.length === yearNums.length) {
      for (const mt of monthToks) {
        if (mt.len < 3) continue;
        for (const m of mt.months) {
          if (m.part) continue;
          const entries = yearNums.length
            ? yearNums.map((y) => ({
                year: y.value,
                exY: true,
                yOrig: /** @type {number | null} */ (y.orig),
                pen: 0,
              }))
            : resolveYears(m.month < today.month, today.year, dayFavor).map((year, idx) => ({
                year,
                exY: false,
                yOrig: /** @type {number | null} */ (null),
                pen: idx * 2,
              }));
          for (const e of entries) {
            const used = new Set([mt.orig, ...(e.yOrig !== null ? [e.yOrig] : [])]);
            const endDay = daysInMonth(e.year, m.month);
            /** @type {Array<[number, InferredBoundary]>} */
            const bounds =
              timeFavor === "end"
                ? [
                    [endDay, "endOfMonth"],
                    [1, "startOfMonth"],
                  ]
                : [
                    [1, "startOfMonth"],
                    [endDay, "endOfMonth"],
                  ];
            bounds.forEach(([day, boundary], idx) =>
              push(e.year, m.month, day, used, {
                exY: e.exY,
                exD: false,
                pen: m.pen + e.pen + idx * 0.5,
                boundary,
              }),
            );
          }
        }
      }
    }
  }

  if (!monthToks.length && !separated.length) {
    if (yearNums.length === 1 && yearNums[0] && !dayToks.length && numToks.length === 1) {
      const isEnd = timeFavor === "end";
      push(yearNums[0].value, isEnd ? 12 : 1, isEnd ? 31 : 1, new Set([yearNums[0].orig]), {
        exM: false,
        exD: false,
        boundary: isEnd ? "endOfYear" : "startOfYear",
      });
    }

    const nonYear = numToks.filter((t) => t.value < 1000);
    if (nonYear.length >= 2 && nonYear[0] && nonYear[1]) {
      const [first, second] = nonYear;
      const fy =
        yearNums[0] ||
        (nonYear.length >= 3
          ? shortYears.find((t) => t.pos !== first.pos && t.pos !== second.pos) || null
          : null);
      pushPair(
        first.value,
        second.value,
        fy ? fy.value : null,
        new Set([first.orig, second.orig, ...(fy ? [fy.orig] : [])]),
      );
    }

    if (dayToks[0] && !weekdayToks.length) {
      const fd = dayToks[0];
      const fy = yearNums[0] || null;
      push(
        fy ? fy.value : today.year,
        today.month,
        fd.value,
        new Set([fd.orig, ...(fy ? [fy.orig] : [])]),
        { exY: Boolean(fy), exM: false },
      );
    }
  }

  if (
    !separated.length &&
    !hadNamedSep &&
    !numToks.length &&
    !dayToks.length &&
    weekdayToks.length
  ) {
    for (const wt of weekdayToks) {
      for (const w of wt.weekdays) {
        const past = getWeekdayDate(today, w.weekday, "past");
        const up = getWeekdayDate(today, w.weekday, "future");
        const cands =
          w.weekday === today.weekday
            ? dayFavor === "future"
              ? [up, today, shiftDate(today, { days: -7 })]
              : [shiftDate(today, { days: -7 }), today, up]
            : dayFavor === "future"
              ? [up, past]
              : [past, up];
        cands.forEach((c, idx) =>
          push(c.year, c.month, c.day, new Set([wt.orig]), {
            exY: false,
            exM: false,
            exD: false,
            pen: idx + w.pen,
            part: w.part,
            weekday: w.weekday,
          }),
        );
      }
    }
  }

  if (diag && (separated.length || hadNamedSep) && !out.length) diag.bad = true;
  return out;
}

/** @param {ParsedDate} c @param {boolean} exTime @param {boolean} assumed @param {number} ignored @param {DateParserMode} mode */
function scoreCandidate(c, exTime, assumed, ignored, mode) {
  return (
    100 +
    (c.exY ? 9 : -9) +
    (c.exM ? 8 : -8) +
    (c.exD ? 8 : -8) +
    (exTime ? 12 : mode === "datetime" ? -4 : 0) -
    (c.ambig ? 3 : 0) -
    c.pen * 2 -
    (c.part ? 2 : 0) -
    (assumed ? 2 : 0) -
    (c.boundary !== "none" ? 2 : 0) -
    ignored * 2
  );
}

/** @param {number} h @param {number} min @param {number} s @param {number} ms @param {boolean} incS @param {boolean} incMs */
function toTimeLabel(h, min, s, ms, incS, incMs) {
  const sec = incMs ? `:${pad(s)}.${pad(ms, 3)}` : incS ? `:${pad(s)}` : "";
  return `${h % 12 || 12}:${pad(min)}${sec} ${h >= 12 ? "PM" : "AM"}`;
}

/** @param {number} y @param {number} m @param {number} d */
const toDateLabel = (y, m, d) => `${MONTH_SHORT[m - 1] || MONTH_SHORT[0]} ${d}, ${y}`;

/**
 * @param {number} y @param {number} m @param {number} d @param {number} h @param {number} min @param {number} s @param {number} ms
 * @param {string} tz @param {boolean} allowS @param {boolean} allowMs
 */
const formatDateTimeLabel = (y, m, d, h, min, s, ms, tz, allowS, allowMs) =>
  `${toDateLabel(y, m, d)} - ${toTimeLabel(
    h,
    min,
    s,
    ms,
    (allowS || allowMs) && (s !== 0 || ms !== 0),
    allowMs && ms !== 0,
  )} (${tz})`;

/** @param {ParsedDate} d @param {CalendarDate} today */
function toParsedDateLabel(d, today) {
  const base = toDateLabel(d.year, d.month, d.day);
  if (d.weekday == null) return base;
  const diff =
    Date.UTC(d.year, d.month - 1, d.day) - Date.UTC(today.year, today.month - 1, today.day);
  return `${diff < 0 ? "Past" : diff > 0 ? "Upcoming" : "Today"} ${WEEKDAY_LABELS[d.weekday]}, ${base}`;
}

/**
 * @param {{ year: number, month: number, day: number, hour: number, minute: number, second: number }} p
 * @param {number} ms @param {string} tz @param {boolean} [allowGapShift=false]
 */
function resolveZonedDateTime(p, ms, tz, allowGapShift = false) {
  const exact = calendarPartsToUTCISO(p, tz, ms);
  if (exact.iso) return { iso: exact.iso, dstGap: false, parts: { ...p, millisecond: ms } };
  if (!allowGapShift) return { iso: null, dstGap: exact.dstGap, parts: null };
  const desired = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second, 0);
  const shifted = desired - getOffsetMs(desired - 21600000, tz) + ms;
  return {
    iso: new Date(shifted).toISOString(),
    dstGap: false,
    parts: { ...getZonedParts(shifted, tz), millisecond: ms },
  };
}

/**
 * @param {string} value @param {string} srcTz @param {string} tz
 * @param {{ year: number, month: number, day: number, hour: number, minute: number, second: number, millisecond: number }} fallback
 */
function projectToTimeZone(value, srcTz, tz, fallback) {
  if (srcTz !== tz) {
    const ms = Date.parse(value);
    if (!Number.isNaN(ms)) {
      return {
        parts: { ...getZonedParts(ms, tz), millisecond: new Date(ms).getUTCMilliseconds() },
        conv: true,
      };
    }
  }
  return { parts: fallback, conv: false };
}

/** @param {string | undefined} value @param {DateParserMode} mode */
function toComparableValue(value, mode) {
  if (!value) return null;
  if (mode === "date") {
    const p = value.length === 10 ? parseISODate(value) : null;
    return p ? Date.UTC(p.year, p.month - 1, p.day) : null;
  }
  const t = Date.parse(value);
  return Number.isNaN(t) ? null : t;
}

/** @param {DateSuggestion} s @param {number | null} min @param {number | null} max */
function isWithinBounds(s, min, max) {
  const v = s.mode === "date" ? Date.UTC(s.year, s.month - 1, s.day) : Date.parse(s.value);
  return !Number.isNaN(v) && (min === null || v >= min) && (max === null || v <= max);
}

/** @param {DateSuggestion[]} items @param {ResolvedOpts} opts */
function getOutOfBoundsInfo(items, opts) {
  const { min, max, minIso, maxIso, mode, timezone, allowS, allowMs } = opts;
  if (min !== null && max !== null && min > max) return undefined;
  let belowMin = false;
  let aboveMax = false;
  for (const s of items) {
    const v = s.mode === "date" ? Date.UTC(s.year, s.month - 1, s.day) : Date.parse(s.value);
    if (Number.isNaN(v)) continue;
    if (min !== null && v < min) belowMin = true;
    if (max !== null && v > max) aboveMax = true;
  }
  return {
    minLabel: belowMin ? formatBoundLabel(minIso, mode, timezone, allowS || allowMs) : null,
    maxLabel: aboveMax ? formatBoundLabel(maxIso, mode, timezone, allowS || allowMs) : null,
  };
}

/**
 * @param {number} year @param {number} month @param {number} day @param {string} valueIso
 * @param {boolean} inferredTime @param {CalendarDate} today @param {Date} now @param {DateParserMode} mode
 */
function formatRelativeHint(year, month, day, valueIso, inferredTime, today, now, mode) {
  const diffDays = Math.round(
    (Date.UTC(year, month - 1, day) - Date.UTC(today.year, today.month - 1, today.day)) / 86400000,
  );
  /** @param {number} diff @param {string} lbl */
  const rel = (diff, lbl) => (diff > 0 ? `in ${lbl}` : `${lbl} ago`);

  if (mode === "datetime" && diffDays === 0 && !inferredTime) {
    const ms = Date.parse(valueIso);
    if (!Number.isNaN(ms)) {
      const diffMins = Math.round((ms - now.getTime()) / 60000);
      if (diffMins === 0) return "now";
      const abs = Math.abs(diffMins);
      return rel(diffMins, abs < 60 ? `${abs} min` : plural(Math.round(abs / 60), "hour"));
    }
  }
  if (diffDays === 0) return "today";
  if (diffDays === 1) return "tomorrow";
  if (diffDays === -1) return "yesterday";

  const abs = Math.abs(diffDays);
  if (abs < 30) return rel(diffDays, `${abs} days`);
  if (abs < 365)
    return rel(diffDays, plural(Math.max(1, Math.min(11, Math.round(abs / 30.4375))), "month"));
  return rel(diffDays, plural(Math.max(1, Math.round(abs / 365.25)), "year"));
}

/**
 * @param {Omit<DateSuggestion, "hint" | "inferredBoundary" | "hour" | "minute" | "second" | "millisecond"> & Partial<Pick<DateSuggestion, "hint" | "inferredBoundary" | "hour" | "minute" | "second" | "millisecond">>} f
 * @param {CalendarDate} today @param {Date} now @returns {DateSuggestion}
 */
function makeSuggestion(f, today, now) {
  return {
    inferredBoundary: "none",
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
    ...f,
    hint:
      f.hint ??
      formatRelativeHint(f.year, f.month, f.day, f.value, f.inferredTime, today, now, f.mode),
  };
}

/**
 * Build a boundary-based date or datetime suggestion (shared by default option and parsePointInput).
 * @param {ParsedDate} dc
 * @param {ResolvedOpts} opts
 * @param {CalendarDate} today
 * @param {{ boundary: InferredBoundary, score: number, inferredTime: boolean, srcTz: string }} meta
 * @returns {DateSuggestion | null}
 */
function buildBoundarySuggestion(dc, opts, today, { boundary, score, inferredTime, srcTz }) {
  const { mode, timezone, now, allowS, allowMs } = opts;
  const base = {
    timezone,
    mode,
    score,
    inferredYear: !dc.exY,
    inferredMonth: !dc.exM,
    inferredDay: !dc.exD,
    inferredBoundary: boundary,
    inferredTime,
  };
  if (mode === "date") {
    const value = formatISODate(dc);
    const rel = formatRelativeHint(dc.year, dc.month, dc.day, value, true, today, now, mode);
    return makeSuggestion(
      {
        ...base,
        label: toParsedDateLabel(dc, today),
        hint: [dc.orderTag, boundaryLabel(boundary), rel].filter(Boolean).join(" · "),
        value,
        year: dc.year,
        month: dc.month,
        day: dc.day,
      },
      today,
      now,
    );
  }
  const [hour, minute, second, millisecond] = boundary.startsWith("end")
    ? [23, 59, 59, 999]
    : [0, 0, 0, 0];
  const res = resolveZonedDateTime(
    { year: dc.year, month: dc.month, day: dc.day, hour, minute, second },
    millisecond,
    srcTz,
    true,
  );
  if (!res.iso) return null;
  const { parts: p, conv } = projectToTimeZone(
    res.iso,
    srcTz,
    timezone,
    res.parts || { year: dc.year, month: dc.month, day: dc.day, hour, minute, second, millisecond },
  );
  const rel = formatRelativeHint(p.year, p.month, p.day, res.iso, inferredTime, today, now, mode);
  return makeSuggestion(
    {
      ...base,
      label: conv
        ? formatDateTimeLabel(
            p.year,
            p.month,
            p.day,
            p.hour,
            p.minute,
            p.second,
            p.millisecond,
            timezone,
            allowS,
            allowMs,
          )
        : `${toParsedDateLabel(dc, today)} - ${boundaryLabel(boundary)} (${timezone})`,
      hint: dc.orderTag ? `${dc.orderTag} · ${rel}` : rel,
      value: res.iso,
      ...p,
    },
    today,
    now,
  );
}

/** @param {DateParserOptions} [options] @returns {ResolvedOpts} */
function resolveParserOptions(options = {}) {
  const mode = options.mode || "date";
  const now = options.now || new Date();
  return {
    mode,
    timeFavor: options.timeFavor === "end" ? "end" : "start",
    dayFavor: options.dayFavor === "future" ? "future" : "past",
    now,
    defaultDate: options.defaultDate || now,
    includeDefault: options.includeDefaultOption !== false,
    timezone: resolveTimezone(options.timezone),
    order: resolveDateOrder(options.dateOrder || "DMY", options.locale),
    allowS: Boolean(options.allowSeconds),
    allowMs: Boolean(options.allowMilliseconds),
    min: toComparableValue(options.minValue, mode),
    max: toComparableValue(options.maxValue, mode),
    minIso: options.minValue,
    maxIso: options.maxValue,
    maxOpts: Math.max(1, options.maxOptions || 10),
  };
}

/** @param {string} rawTz @param {string} fallback */
function resolveCanonicalTimeZone(rawTz, fallback) {
  if (!rawTz) return null;
  if (rawTz.toLowerCase() === fallback.toLowerCase()) return fallback;
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: rawTz }).resolvedOptions().timeZone;
  } catch {
    return null;
  }
}

/** @param {string[]} tokens @param {string} defaultTz */
function extractExplicitDisplayHints(tokens, defaultTz) {
  const consumed = new Set();
  /** @type {InferredBoundary | null} */
  let explicitBoundary = null;
  let sourceTimezone = defaultTz;

  const lastIdx = tokens.length - 1;
  const lastTok = tokens[lastIdx] || "";
  const tzMatch = lastTok.match(/^\(([^()]+)\)$/);
  const rawTz =
    tzMatch?.[1] ||
    (tokens.length > 1 &&
    (/^(utc|gmt)$/.test(lastTok) ||
      /^[a-z][a-z_+-]+\/[a-z][a-z0-9_+-]+(?:\/[a-z0-9_+-]+)?$/.test(lastTok))
      ? lastTok
      : "");
  if (rawTz) {
    const canonical = resolveCanonicalTimeZone(rawTz, defaultTz);
    if (canonical) {
      sourceTimezone = canonical;
      consumed.add(lastIdx);
    }
  }

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const t = normalizeToken(tokens[i] || "");
    if (t === "eod" || t === "sod") {
      explicitBoundary = t === "eod" ? "endOfDay" : "startOfDay";
      consumed.add(i);
      if (i > 0 && tokens[i - 1] === "-") consumed.add(i - 1);
      break;
    }
    if (i + 2 >= tokens.length || consumed.has(i + 1) || consumed.has(i + 2)) continue;
    const third = normalizeToken(tokens[i + 2] || "");
    if (
      normalizeToken(tokens[i + 1] || "") !== "of" ||
      (t !== "start" && t !== "end") ||
      !/^(day|week|month|year)$/.test(third) ||
      (third !== "day" && !(i > 0 && tokens[i - 1] === "-"))
    ) {
      continue;
    }
    explicitBoundary = makeBoundary(t, third);
    consumed.add(i);
    consumed.add(i + 1);
    consumed.add(i + 2);
    if (i > 0 && tokens[i - 1] === "-") consumed.add(i - 1);
    break;
  }

  return { consumed, explicitBoundary, sourceTimezone };
}

/** @param {string[]} tokens @param {Set<number>} timeIndices @param {Set<number>} target */
function addTimeIndices(tokens, timeIndices, target) {
  for (const idx of timeIndices) {
    target.add(idx);
    if (idx > 0 && (tokens[idx - 1] === "-" || tokens[idx - 1] === "at")) target.add(idx - 1);
  }
}

/** @param {string} input @param {ResolvedOpts} opts @returns {{ suggestion: DateSuggestion | null, detail: InvalidDateDetail, bounds?: { minLabel?: string | null, maxLabel?: string | null } } | null} */
function parseISODateTimeSuggestion(input, opts) {
  const m = input.match(
    /^(\d{4})-(\d{2})-(\d{2})t(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(z|[+-]\d{2}:?\d{2})?$/,
  );
  if (!m) return null;

  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const hour = Number(m[4]);
  const minute = Number(m[5]);
  const second = m[6] ? Number(m[6]) : 0;
  const millisecond = m[7] ? Number(m[7].padEnd(3, "0").slice(0, 3)) : 0;
  const offsetRaw = m[8] || null;
  if (!isValidDate(year, month, day)) return { suggestion: null, detail: "invalid_date" };
  if (hour > 23 || minute > 59 || second > 59) return { suggestion: null, detail: null };

  const { mode, timezone, allowS, allowMs, min, max } = opts;
  let target = { year, month, day, hour, minute, second, millisecond };
  let isoValue = "";

  if (offsetRaw) {
    let offsetMs = 0;
    if (offsetRaw !== "z") {
      const digits = offsetRaw.slice(1).replace(":", "");
      const oh = Number(digits.slice(0, 2));
      const om = Number(digits.slice(2, 4));
      if (oh > 23 || om > 59) return { suggestion: null, detail: null };
      offsetMs = (offsetRaw[0] === "-" ? -1 : 1) * (oh * 60 + om) * 60000;
    }
    const epochMs = Date.UTC(year, month - 1, day, hour, minute, second, millisecond) - offsetMs;
    target = {
      ...getZonedParts(epochMs, timezone),
      millisecond: new Date(epochMs).getUTCMilliseconds(),
    };
    isoValue = new Date(epochMs).toISOString();
  } else if (mode === "datetime") {
    const res = resolveZonedDateTime(target, millisecond, timezone);
    if (!res.iso) return { suggestion: null, detail: res.dstGap ? "dst_gap" : null };
    isoValue = res.iso;
  }

  const today = getCalendarDateInTimeZone(opts.now, timezone);
  const suggestion = makeSuggestion(
    {
      score: 140,
      timezone,
      mode,
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: mode === "date",
      ...(mode === "date"
        ? {
            label: toDateLabel(target.year, target.month, target.day),
            value: formatISODate(target),
            year: target.year,
            month: target.month,
            day: target.day,
          }
        : {
            label: formatDateTimeLabel(
              target.year,
              target.month,
              target.day,
              target.hour,
              target.minute,
              target.second,
              target.millisecond,
              timezone,
              allowS,
              allowMs,
            ),
            value: isoValue,
            ...target,
          }),
    },
    today,
    opts.now,
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return {
    suggestion: ok ? suggestion : null,
    detail: ok ? null : "out_of_bounds",
    bounds: ok ? undefined : getOutOfBoundsInfo([suggestion], opts),
  };
}

/** @param {string} input @param {ResolvedOpts} opts @returns {{ suggestion: DateSuggestion | null, detail: InvalidDateDetail, bounds?: { minLabel?: string | null, maxLabel?: string | null } } | null} */
function parseRelativeTimeSuggestion(input, opts) {
  const isNow = input === "now" || input === "right now";
  let deltaMs = 0;
  let hadSec = false;

  if (!isNow) {
    const offset = matchRelativeOffset(input);
    if (!offset) return null;
    const unitMs = timeUnitMs(offset.unit);
    if (!unitMs) return null;
    deltaMs = offset.sign * offset.amount * unitMs;
    hadSec = unitMs === 1000;
  }

  if (opts.mode !== "datetime") return { suggestion: null, detail: "time_not_allowed" };
  if (hadSec && !opts.allowS && !opts.allowMs) return { suggestion: null, detail: null };

  const { now, timezone, allowS, allowMs, min, max } = opts;
  const rawMs = now.getTime();
  const baseMs = allowMs
    ? rawMs
    : allowS || hadSec
      ? Math.floor(rawMs / 1000) * 1000
      : Math.floor(rawMs / 60000) * 60000;
  const epochMs = baseMs + deltaMs;
  const z = getZonedParts(epochMs, timezone);
  const ms = new Date(epochMs).getUTCMilliseconds();
  const today = getCalendarDateInTimeZone(now, timezone);
  const suggestion = makeSuggestion(
    {
      label: formatDateTimeLabel(
        z.year,
        z.month,
        z.day,
        z.hour,
        z.minute,
        z.second,
        ms,
        timezone,
        allowS || hadSec,
        allowMs,
      ),
      value: new Date(epochMs).toISOString(),
      score: 135,
      timezone,
      mode: "datetime",
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: false,
      ...(isNow ? { hint: "now" } : {}),
      ...z,
      millisecond: ms,
    },
    today,
    now,
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return {
    suggestion: ok ? suggestion : null,
    detail: ok ? null : "out_of_bounds",
    bounds: ok ? undefined : getOutOfBoundsInfo([suggestion], opts),
  };
}

/** @param {string} input @param {ResolvedOpts} opts @returns {{ suggestions: DateSuggestion[], invalidDetail: InvalidDateDetail, invalidTimezone: string | null, bounds?: { minLabel?: string | null, maxLabel?: string | null } }} */
function parsePointInput(input, opts) {
  const normalized = normalizeInput(input || "");
  const {
    mode,
    timeFavor,
    dayFavor,
    now,
    defaultDate,
    includeDefault,
    timezone,
    order,
    allowS,
    allowMs,
    min,
    max,
    maxOpts,
  } = opts;
  const inverted = min !== null && max !== null && min > max;
  const today = getCalendarDateInTimeZone(now, timezone);

  if (!normalized) {
    if (!includeDefault || inverted)
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    const boundary = mode === "date" ? "none" : timeFavor === "end" ? "endOfDay" : "startOfDay";
    /** @param {{ year: number, month: number, day: number }} d */
    const makeDefault = (d) =>
      buildBoundarySuggestion(
        makeParsedDate(d, new Set(), { exY: false, exM: false, exD: false }),
        opts,
        today,
        { boundary, score: -1000, inferredTime: true, srcTz: timezone },
      );
    let def = makeDefault(getCalendarDateInTimeZone(defaultDate, timezone));
    if (def && !isWithinBounds(def, min, max)) {
      const defVal =
        mode === "date" ? Date.UTC(def.year, def.month - 1, def.day) : Date.parse(def.value);
      const bound = min !== null && defVal < min ? min : max;
      if (bound !== null) {
        const bd = new Date(bound);
        const boundDate =
          mode === "date"
            ? { year: bd.getUTCFullYear(), month: bd.getUTCMonth() + 1, day: bd.getUTCDate() }
            : getCalendarDateInTimeZone(bd, timezone);
        const clampedDay = makeDefault(boundDate);
        if (clampedDay && isWithinBounds(clampedDay, min, max)) {
          def = clampedDay;
        } else if (mode === "datetime") {
          const z = getZonedParts(bound, timezone);
          const ms = bd.getUTCMilliseconds();
          def = makeSuggestion(
            {
              label: formatDateTimeLabel(
                z.year,
                z.month,
                z.day,
                z.hour,
                z.minute,
                z.second,
                ms,
                timezone,
                allowS,
                allowMs,
              ),
              value: bd.toISOString(),
              score: -1000,
              timezone,
              mode,
              inferredYear: true,
              inferredMonth: true,
              inferredDay: true,
              inferredTime: true,
              ...z,
              millisecond: ms,
            },
            today,
            now,
          );
        } else {
          def = null;
        }
      }
    }
    return {
      suggestions: def && isWithinBounds(def, min, max) ? [def] : [],
      invalidDetail: null,
      invalidTimezone: null,
    };
  }

  const iso = parseISODateTimeSuggestion(normalized, opts);
  if (iso) {
    return {
      suggestions: iso.suggestion ? [iso.suggestion] : [],
      invalidDetail: iso.detail,
      invalidTimezone: iso.detail === "dst_gap" ? timezone : null,
      bounds: iso.bounds,
    };
  }

  const relTime = parseRelativeTimeSuggestion(normalized, opts);
  if (relTime) {
    return {
      suggestions: relTime.suggestion ? [relTime.suggestion] : [],
      invalidDetail: relTime.detail,
      invalidTimezone: null,
      bounds: relTime.bounds,
    };
  }

  const tokens = normalized.split(" ").filter(Boolean);
  const {
    consumed: hintIndices,
    explicitBoundary,
    sourceTimezone,
  } = extractExplicitDisplayHints(tokens, timezone);
  const effFavor = explicitBoundary?.startsWith("end")
    ? "end"
    : explicitBoundary?.startsWith("start")
      ? "start"
      : timeFavor;
  const timeCands = parseTimeCandidates(tokens, allowS, allowMs);
  const consumed = new Set(hintIndices);
  for (const t of timeCands) addTimeIndices(tokens, t.used, consumed);

  const diag = { bad: false };
  let dateCands = parseDateCandidates(tokens, consumed, today, order, effFavor, dayFavor, diag);

  // In datetime mode, if no explicit time was parsed and an unconsumed bare hour (0-23,
  // e.g. "fri 9", "tomorrow 9", "next fri at 14") remains alongside a date, treat it as a time.
  if (mode === "datetime" && !timeCands.length) {
    for (let i = tokens.length - 1; i >= 0; i -= 1) {
      if (consumed.has(i)) continue;
      const t = normalizeToken(tokens[i] || "");
      const h = toInt(t);
      if (h === null || h > 23 || t.length > 2) continue;
      const unusedByDates =
        dateCands.length > 0 &&
        dateCands.every((dc) => !dc.used.has(i) && (dc.exM || dc.weekday != null));
      if (!unusedByDates && dateCands.length > 0) continue;

      let nextDates = dateCands;
      if (!nextDates.length) {
        const tryConsumed = new Set(consumed);
        addTimeIndices(tokens, new Set([i]), tryConsumed);
        if (tryConsumed.size >= tokens.length) continue;
        nextDates = parseDateCandidates(tokens, tryConsumed, today, order, effFavor, dayFavor);
      }
      if (nextDates.length) {
        const parsedHours = parseTimeFields(
          t,
          undefined,
          undefined,
          undefined,
          null,
          allowS,
          allowMs,
        );
        if (parsedHours.length) {
          dateCands = nextDates;
          for (const item of parsedHours) timeCands.push({ ...item, used: new Set([i]) });
          addTimeIndices(tokens, new Set([i]), consumed);
          break;
        }
      }
    }
  }

  if (
    !dateCands.length &&
    mode === "datetime" &&
    consumed.size === tokens.length &&
    (timeCands.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")
  ) {
    const fallbackDay =
      sourceTimezone !== timezone ? getCalendarDateInTimeZone(now, sourceTimezone) : today;
    dateCands = [makeParsedDate(fallbackDay, new Set(), { exY: false, exM: false, exD: false })];
  }
  if (!dateCands.length) {
    const timeOnlyInDateMode =
      mode === "date" &&
      consumed.size === tokens.length &&
      (timeCands.length > 0 ||
        explicitBoundary === "startOfDay" ||
        explicitBoundary === "endOfDay");
    return {
      suggestions: [],
      invalidDetail: diag.bad ? "invalid_date" : timeOnlyInDateMode ? "time_not_allowed" : null,
      invalidTimezone: null,
    };
  }

  /** @type {DateSuggestion[]} */
  const suggestions = [];
  const seen = new Set();
  let sawDstGap = false;

  for (const dc of dateCands) {
    const baseUsed = new Set([...dc.used, ...hintIndices]);
    const baseIgnored = Math.max(0, tokens.length - baseUsed.size);

    if (mode === "datetime" && timeCands.length) {
      for (const tc of timeCands) {
        const rawParts = {
          year: dc.year,
          month: dc.month,
          day: dc.day,
          hour: tc.hour,
          minute: tc.minute,
          second: tc.second,
        };
        const res = resolveZonedDateTime(rawParts, tc.millisecond, sourceTimezone);
        if (!res.iso) {
          if (res.dstGap) sawDstGap = true;
          continue;
        }
        if (seen.has(res.iso)) continue;
        seen.add(res.iso);
        const used = new Set(baseUsed);
        addTimeIndices(tokens, tc.used, used);
        const { parts: p, conv } = projectToTimeZone(res.iso, sourceTimezone, timezone, {
          ...rawParts,
          millisecond: tc.millisecond,
        });
        const dLbl = conv ? toDateLabel(p.year, p.month, p.day) : toParsedDateLabel(dc, today);
        const rel = formatRelativeHint(p.year, p.month, p.day, res.iso, false, today, now, mode);
        suggestions.push(
          makeSuggestion(
            {
              timezone,
              mode,
              inferredYear: !dc.exY,
              inferredMonth: !dc.exM,
              inferredDay: !dc.exD,
              label: `${dLbl} - ${toTimeLabel(p.hour, p.minute, p.second, p.millisecond, tc.hadS, tc.hadMs)} (${timezone})`,
              hint: dc.orderTag ? `${dc.orderTag} · ${rel}` : rel,
              value: res.iso,
              score: scoreCandidate(
                dc,
                true,
                tc.assumed,
                Math.max(0, tokens.length - used.size),
                mode,
              ),
              inferredTime: false,
              ...p,
            },
            today,
            now,
          ),
        );
      }
      continue;
    }

    const boundary =
      mode === "date"
        ? dc.boundary
        : explicitBoundary ||
          (dc.boundary === "none" ? (effFavor === "end" ? "endOfDay" : "startOfDay") : dc.boundary);
    const score =
      scoreCandidate(dc, false, false, baseIgnored, mode) +
      (mode === "datetime" && (boundary === "startOfYear" || boundary === "endOfYear") ? 1 : 0);
    const s = buildBoundarySuggestion(dc, opts, today, {
      boundary,
      score,
      inferredTime: mode === "date" || !explicitBoundary,
      srcTz: sourceTimezone,
    });
    if (s && !seen.has(s.value)) {
      seen.add(s.value);
      suggestions.push(s);
    }
  }

  const sliced = (inverted ? [] : suggestions.filter((s) => isWithinBounds(s, min, max)))
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.year - b.year ||
        a.month - b.month ||
        a.day - b.day ||
        a.hour - b.hour ||
        a.minute - b.minute ||
        a.second - b.second ||
        a.millisecond - b.millisecond ||
        a.label.localeCompare(b.label),
    )
    .slice(0, maxOpts);

  /** @type {InvalidDateDetail} */
  const invalidDetail = sliced.length
    ? null
    : suggestions.length
      ? "out_of_bounds"
      : sawDstGap
        ? "dst_gap"
        : diag.bad
          ? "invalid_date"
          : null;
  return {
    suggestions: sliced,
    invalidDetail,
    invalidTimezone: invalidDetail === "dst_gap" ? sourceTimezone : null,
    bounds: invalidDetail === "out_of_bounds" ? getOutOfBoundsInfo(suggestions, opts) : undefined,
  };
}

/**
 * Parse and validate user date/datetime text in a single pass, returning ranked
 * suggestions together with validation status and specific error details.
 *
 * @param {string} input
 * @param {DateParserOptions} [options]
 * @returns {ParseDateResult}
 */
export function parseDate(input, options = {}) {
  const isEmpty = !normalizeInput(input || "");
  const parsed = parsePointInput(input, resolveParserOptions(options));
  const isValid = isEmpty ? !options.required : parsed.suggestions.length > 0;
  const invalidDetail = isEmpty || isValid ? null : parsed.invalidDetail;
  return {
    suggestions: parsed.suggestions,
    isEmpty,
    isValid,
    reason: isValid ? null : isEmpty ? "empty" : "invalid",
    invalidDetail,
    error: formatInvalidDateMessage(invalidDetail, parsed.invalidTimezone, parsed.bounds),
  };
}

const GHOST_UNITS = ["minute", "hour", "day", "week", "month", "year"];
const GHOST_PLURAL_UNITS = GHOST_UNITS.map((u) => `${u}s`);
const GHOST_GENERAL_WORDS = [
  ...RELATIVE_DAY_KEYS,
  ...WEEKDAY_KEYS,
  ...MONTH_KEYS,
  ...WEEKDAY_DIRECTION_KEYS,
  "this",
  "from",
  "start",
  "beginning",
  "end",
  "midnight",
];

/**
 * Compute an inline ghost-text completion tail for partially typed natural-language
 * date words (e.g. "tom" -> "orrow", "next fr" -> "iday", "30 d" -> "ays").
 *
 * @param {string} input
 * @returns {string}
 */
export function getDateGhostCompletion(input) {
  if (!input || /\s$/.test(input)) return "";
  const m = input.match(/^(.*?)([a-zA-Z]+)$/);
  if (!m) return "";
  const rawWord = m[2] || "";
  const word = rawWord.toLowerCase();
  const prevTokens = (m[1] || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const prev = prevTokens[prevTokens.length - 1] || "";

  let candidates = GHOST_GENERAL_WORDS;
  let minLen = 2;
  const prevNum = prev ? parseWordOrInt(prev) : null;

  if (prevNum !== null) {
    const isDigit = /^\d+$/.test(prev);
    candidates =
      prevNum === 1
        ? [...GHOST_UNITS, ...(isDigit ? MONTH_KEYS : [])]
        : isDigit && prevNum <= 31
          ? [...GHOST_PLURAL_UNITS, ...MONTH_KEYS]
          : prev === "couple"
            ? [...GHOST_PLURAL_UNITS, "of"]
            : GHOST_PLURAL_UNITS;
    minLen = 1;
  } else if (/^(start|beginning|begin|end)$/.test(prev)) {
    candidates = ["of"];
    minLen = 1;
  } else if (prev === "of") {
    candidates = [
      "week",
      "month",
      "year",
      "this",
      "next",
      "last",
      ...(word.length > 1 ? MONTH_KEYS : []),
    ];
    minLen = 1;
  } else if (getDirectionOffset(prev) !== null && prev !== "current") {
    candidates = [...WEEKDAY_KEYS, "week", "month", "year"];
  } else if (
    /^(seconds?|secs?|minutes?|mins?|hours?|hrs?|days?|weeks?|months?|years?)$/.test(prev)
  ) {
    candidates = ["ago", "from"];
    minLen = 1;
  } else if (prev === "from") {
    candidates = ["now", "today"];
    minLen = 1;
  }

  if (word.length < minLen || candidates.includes(word)) return "";
  let best = "";
  for (const c of candidates) {
    if (c.startsWith(word) && c !== word && (!best || c.length < best.length)) best = c;
  }
  if (!best) return "";
  const tail = best.slice(word.length);
  return rawWord.length > 1 && rawWord === rawWord.toUpperCase() ? tail.toUpperCase() : tail;
}

/**
 * Convert an ISO value back to a display label without running the NLP parser.
 *
 * @param {string} value - ISO string: "2026-03-25" (date) or "2026-03-25T06:00:00.000Z" (datetime)
 * @param {Object} [options]
 * @param {DateParserMode} [options.mode="date"]
 * @param {string} [options.timezone]
 * @param {boolean} [options.allowSeconds=false]
 * @param {boolean} [options.allowMilliseconds=false]
 * @param {(suggestion: { year: number, month: number, day: number, hour: number, minute: number, second: number, millisecond: number, timezone: string, mode: DateParserMode }) => string} [options.labelFormatter]
 * @returns {string} The display label, or "" if the value cannot be parsed
 */
export function isoToDisplayLabel(value, options = {}) {
  if (!value) return "";
  const mode = options.mode || "date";
  const timezone = resolveTimezone(options.timezone);
  if (mode === "datetime" && Number.isNaN(Date.parse(value))) return "";
  const p = isoToCalendarParts(value, mode, timezone);
  if (!p) return "";
  if (options.labelFormatter) return options.labelFormatter({ ...p, timezone, mode });
  return mode === "date"
    ? toDateLabel(p.year, p.month, p.day)
    : formatDateTimeLabel(
        p.year,
        p.month,
        p.day,
        p.hour,
        p.minute,
        p.second,
        p.millisecond,
        timezone,
        Boolean(options.allowSeconds),
        Boolean(options.allowMilliseconds),
      );
}
