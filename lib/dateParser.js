import {
  calendarPartsToUTCISO,
  daysInMonth,
  formatISODate,
  getOffsetMs,
  getZonedParts,
  pad,
  parseISODate,
} from "./calendarUtils.js";

const MONTH_KEYS =
  "january february march april may june july august september october november december".split(
    " ",
  );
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
 * @typedef {"dst_gap" | "invalid_date" | "out_of_bounds" | null} InvalidDateDetail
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
 * @typedef {Object} DateRangeSuggestion
 * @property {string} label
 * @property {string} hint
 * @property {string} startLabel
 * @property {string} endLabel
 * @property {string} startValue
 * @property {string} endValue
 * @property {number} score
 * @property {string} timezone
 * @property {DateParserMode} mode
 *
 * @typedef {Object} ValidateDateInputOptions
 * @property {boolean} [required=false]
 * @property {DateParserMode} [mode="date"]
 * @property {DateBoundaryPreference} [timeFavor="start"]
 * @property {DateDayPreference} [dayFavor="past"]
 * @property {string} [timezone]
 * @property {Date} [now]
 * @property {string} [locale]
 * @property {DateOrder} [dateOrder="DMY"]
 * @property {boolean} [allowSeconds=false]
 * @property {boolean} [allowMilliseconds=false]
 * @property {string} [minValue]
 * @property {string} [maxValue]
 * @property {number} [maxOptions=10]
 *
 * @typedef {Object} ValidateDateInputResult
 * @property {boolean} isValid
 * @property {boolean} isEmpty
 * @property {"empty" | "invalid" | null} reason
 * @property {InvalidDateDetail} invalidDetail
 * @property {string | null} message
 * @property {DateSuggestion[]} suggestions
 *
 * @typedef {{ mode: DateParserMode, timeFavor: DateBoundaryPreference, dayFavor: DateDayPreference, now: Date, defaultDate: Date, includeDefault: boolean, timezone: string, order: DateOrder, allowS: boolean, allowMs: boolean, min: number | null, max: number | null, maxOpts: number }} ResolvedOpts
 * @typedef {{ year: number, month: number, day: number, weekday: number }} CalendarDate
 * @typedef {{ hour: number, minute: number, second: number, millisecond: number, used: Set<number>, assumed: boolean, hadS: boolean, hadMs: boolean }} ParsedTime
 * @typedef {{ year: number, month: number, day: number, used: Set<number>, exY: boolean, exM: boolean, exD: boolean, ambig: boolean, pen: number, part: boolean, boundary: InferredBoundary, weekday: number | null }} ParsedDate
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
/** @param {number} y @param {number} m @param {number} d */
const isValidDate = (y, m, d) => m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
/** @param {InferredBoundary} b */
const boundaryLabel = (b) => (b === "none" ? "" : b.replace(/([A-Z])/g, " $1").toLowerCase());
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

/**
 * @param {string} token
 * @returns {Array<{ month: number, part: boolean, pen: number }>}
 */
function monthMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < 12; i += 1) {
    const full = MONTH_KEYS[i] || "";
    const short = full.slice(0, 3);
    if (full.startsWith(token) || short.startsWith(token)) {
      out.push({ month: i + 1, part: token !== full && token !== short, pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, MONTH_KEYS).map((m) => ({
    month: m.index + 1,
    part: true,
    pen: m.distance + 1,
  }));
}

/**
 * @param {string} token
 * @returns {Array<{ weekday: number, part: boolean, pen: number }>}
 */
function weekdayMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < 7; i += 1) {
    const full = WEEKDAY_KEYS[i] || "";
    const aliases = WEEKDAY_ALIASES[i] || [];
    if (full.startsWith(token) || aliases.some((a) => a.startsWith(token))) {
      out.push({ weekday: i, part: full !== token && !aliases.includes(token), pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, WEEKDAY_KEYS).map((m) => ({
    weekday: m.index,
    part: true,
    pen: m.distance + 1,
  }));
}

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

/** @param {number} first @param {number} second @param {DateOrder} order */
function getPairMonthDay(first, second, order) {
  if (first < 1 || second < 1 || first > 31 || second > 31 || (first > 12 && second > 12))
    return [];
  if (first > 12) return [{ month: second, day: first, ambig: false, pen: 0 }];
  if (second > 12) return [{ month: first, day: second, ambig: false, pen: 0 }];
  return order === "DMY"
    ? [
        { month: second, day: first, ambig: true, pen: 0 },
        { month: first, day: second, ambig: true, pen: 1 },
      ]
    : [
        { month: first, day: second, ambig: true, pen: 0 },
        { month: second, day: first, ambig: true, pen: 1 },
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

/** @param {Date} date @param {string} timezone @returns {CalendarDate} */
function getCalendarDateInTimeZone(date, timezone) {
  try {
    const p = getZonedParts(date.getTime(), timezone);
    if (p.year && p.month && p.day) {
      return {
        year: p.year,
        month: p.month,
        day: p.day,
        weekday: new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay(),
      };
    }
  } catch {}
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay(),
  };
}

/** @param {{ year: number, month: number, day: number }} date @param {{ days?: number, months?: number, years?: number }} delta */
function shiftDate(date, delta) {
  const s = new Date(
    Date.UTC(date.year + (delta.years || 0), date.month - 1 + (delta.months || 0), 1),
  );
  s.setUTCDate(
    Math.min(date.day, daysInMonth(s.getUTCFullYear(), s.getUTCMonth() + 1)) + (delta.days || 0),
  );
  return { year: s.getUTCFullYear(), month: s.getUTCMonth() + 1, day: s.getUTCDate() };
}

/** @param {CalendarDate} today @param {number} targetWeekday @param {DateDayPreference} dayFavor */
function getWeekdayDate(today, targetWeekday, dayFavor) {
  if (dayFavor === "past") {
    return shiftDate(today, { days: -((today.weekday - targetWeekday + 7) % 7) });
  }
  return shiftDate(today, { days: (targetWeekday - today.weekday + 7) % 7 || 7 });
}

/** @param {CalendarDate} date */
const startOfIsoWeek = (date) => shiftDate(date, { days: -((date.weekday + 6) % 7) });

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

/** @param {string} unit @returns {"day" | "week" | "month" | "year" | null} */
function normalizeDurationUnit(unit) {
  if (/^(d|days?)$/.test(unit)) return "day";
  if (/^(w|wks?|weeks?)$/.test(unit)) return "week";
  if (/^(mos?|months?)$/.test(unit)) return "month";
  if (/^(y|yrs?|years?)$/.test(unit)) return "year";
  return null;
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
 * Compute [start, end] calendar dates for week/weekend/month/year with offset (-1 | 0 | 1).
 * @param {"week" | "weekend" | "month" | "year"} unit
 * @param {-1 | 0 | 1} offset
 * @param {CalendarDate} today
 * @returns {[{ year: number, month: number, day: number }, { year: number, month: number, day: number }]}
 */
function getPeriodRange(unit, offset, today) {
  if (unit === "week" || unit === "weekend") {
    const base = shiftDate(startOfIsoWeek(today), {
      days: offset * 7 + (unit === "weekend" ? 5 : 0),
    });
    return [base, shiftDate(base, { days: unit === "weekend" ? 1 : 6 })];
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
 * @param {string} str @param {number} refYear
 * @returns {[{ year: number, month: number, day: number }, { year: number, month: number, day: number }] | null}
 */
function parseQuarterRange(str, refYear) {
  const m = str.match(/^(?:q([1-4])(?:\s+(\d{2,4}))?|(\d{4})\s+q([1-4]))$/);
  if (!m) return null;
  const q = Number(m[1] || m[4]);
  const rawY = m[2] || m[3];
  const year = rawY ? normalizeYear(Number(rawY), refYear) : refYear;
  if (year === null) return null;
  const sm = (q - 1) * 3 + 1;
  const em = sm + 2;
  return [
    { year, month: sm, day: 1 },
    { year, month: em, day: daysInMonth(year, em) },
  ];
}

/** @param {string} str @param {CalendarDate} today @param {DateDayPreference} dayFavor @param {boolean} allowShortYear */
function parseMonthTarget(str, today, dayFavor, allowShortYear) {
  const m = str.match(
    allowShortYear
      ? /^(?:([a-z]{3,})(?:\s+(\d{2,4}))?|(\d{4})\s+([a-z]{3,}))$/
      : /^(?:([a-z]{3,})(?:\s+(\d{4}))?|(\d{4})\s+([a-z]{3,}))$/,
  );
  if (!m) return null;
  const exact = monthMatches(m[1] || m[4] || "").filter((x) => !x.part);
  if (exact.length !== 1 || !exact[0]) return null;
  const month = exact[0].month;
  const rawY = m[2] || m[3] || "";
  const explicitYear = rawY ? normalizeYear(Number(rawY), today.year) : null;
  if (rawY && explicitYear === null) return null;
  const years =
    explicitYear !== null
      ? [explicitYear]
      : resolveYears(month < today.month, today.year, dayFavor);
  return { month, exY: explicitYear !== null, years };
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
    const boundary = /** @type {InferredBoundary} */ (
      `${edge}Of${(unit[0] || "").toUpperCase()}${unit.slice(1)}`
    );
    return [makeParsedDate(r[edge === "end" ? 1 : 0], allIndices, { boundary })];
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

  const rm = target.match(
    /^(?:(this|current|last|past|previous|prev|next|coming|upcoming|following)\s+)?(week|wk|month|mo|year|yr)$/,
  );
  if (rm?.[2]) {
    const offset = getDirectionOffset(rm[1] || "this") ?? 0;
    const unit = rm[2].startsWith("w") ? "week" : rm[2].startsWith("m") ? "month" : "year";
    return build(edge, unit, offset);
  }

  if (/^\d{4}$/.test(target)) {
    const y = Number(target);
    return [
      makeParsedDate(
        edge === "end" ? { year: y, month: 12, day: 31 } : { year: y, month: 1, day: 1 },
        allIndices,
        { boundary: edge === "end" ? "endOfYear" : "startOfYear" },
      ),
    ];
  }

  const qRange = parseQuarterRange(target, today.year);
  if (qRange) {
    return [
      makeParsedDate(qRange[edge === "end" ? 1 : 0], allIndices, {
        boundary: edge === "end" ? "endOfMonth" : "startOfMonth",
      }),
    ];
  }

  const mt = parseMonthTarget(target, today, dayFavor, true);
  if (mt) {
    return mt.years.map((year, idx) =>
      makeParsedDate(
        { year, month: mt.month, day: edge === "end" ? daysInMonth(year, mt.month) : 1 },
        allIndices,
        {
          exY: mt.exY,
          pen: idx * 2,
          boundary: edge === "end" ? "endOfMonth" : "startOfMonth",
        },
      ),
    );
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
      const pu = /^(week|wk)$/.test(target.token)
        ? "week"
        : /^(month|mo)$/.test(target.token)
          ? "month"
          : /^(year|yr)$/.test(target.token)
            ? "year"
            : null;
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

  const pastMatch = joined.match(/^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+ago$/);
  const futureMatch =
    joined.match(/^in\s+(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))$/) ||
    joined.match(/^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+(?:from\s+(?:now|today)|later|ahead)$/);
  const om = pastMatch || futureMatch;
  if (!om) return [];
  const amount = parseWordOrInt(om[1] || om[3] || "");
  if (amount === null) return [];
  const delta = parseDurationDelta(amount, om[2] || om[4] || "", pastMatch ? -1 : 1);
  return delta ? [makeParsedDate(shiftDate(today, delta), allIndices)] : [];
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

  /** @param {number} month @param {number} day @param {Set<number>} used @param {boolean} ambig @param {number} basePen @param {boolean} part */
  const pushYearless = (month, day, used, ambig, basePen, part) => {
    const passed =
      isValidDate(today.year, month, day) && Date.UTC(today.year, month - 1, day) < todayUTC;
    resolveYears(passed, today.year, dayFavor).forEach((y, i) =>
      push(y, month, day, used, { exY: false, ambig, pen: basePen + i * 1.5, part }),
    );
  };

  /** @type {Array<{ index: number, a: number, b: number, c: number | null }>} */
  const separated = [];
  /** @type {Array<{ index: number, other: string[], months: ReturnType<typeof monthMatches> }>} */
  const namedSep = [];
  /** @type {Array<{ index: number, len: number, months: ReturnType<typeof monthMatches> }>} */
  const monthToks = [];
  /** @type {Array<{ index: number, value: number, len: number }>} */
  const numToks = [];
  /** @type {Array<{ index: number, value: number }>} */
  const dayToks = [];
  /** @type {Array<{ index: number, weekdays: ReturnType<typeof weekdayMatches> }>} */
  const weekdayToks = [];

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    const sm = token.match(/^(\d{1,4})[/.-](\d{1,2})(?:[/.-](\d{1,4}))?$/);
    if (sm) {
      separated.push({
        index: i,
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
      if (mIdx !== -1) {
        namedSep.push({
          index: i,
          other: parts.filter((_, idx) => idx !== mIdx),
          months: monthMatches(parts[mIdx] || ""),
        });
        continue;
      }
    }
    const months = monthMatches(token);
    if (months.length) monthToks.push({ index: i, len: token.length, months });
    const weekdays = weekdayMatches(token);
    if (weekdays.length) weekdayToks.push({ index: i, weekdays });
    if (months.length || weekdays.length) continue;
    const day = toDayNumber(token);
    if (day !== null) dayToks.push({ index: i, value: day });
    const num = toInt(token);
    if (num !== null) numToks.push({ index: i, value: num, len: token.length });
  }

  for (const { a, b, c, index } of separated) {
    const used = new Set([index]);
    if (c !== null) {
      if (a >= 1000 && a <= 9999) {
        push(a, b, c, used);
      } else {
        const ny = normalizeYear(c, today.year);
        if (ny !== null) {
          for (const p of getPairMonthDay(a, b, order)) {
            push(ny, p.month, p.day, used, { ambig: p.ambig, pen: p.pen });
          }
        }
      }
    } else if (a >= 1000 && a <= 9999 && b >= 1 && b <= 12) {
      const isEnd = timeFavor === "end";
      push(a, b, isEnd ? daysInMonth(a, b) : 1, used, {
        exD: false,
        boundary: isEnd ? "endOfMonth" : "startOfMonth",
      });
    } else {
      for (const p of getPairMonthDay(a, b, order)) {
        pushYearless(p.month, p.day, used, p.ambig, p.pen, false);
      }
    }
  }

  for (const { other, months, index } of namedSep) {
    const entries = other.map((raw) => ({ raw, num: toInt(raw), day: toDayNumber(raw) }));
    if (entries.some((e) => e.num === null && e.day === null)) continue;
    const used = new Set([index]);

    if (entries.length === 1 && entries[0]) {
      const e = entries[0];
      if (e.day !== null && e.raw.length <= 4 && (e.num === null || e.num <= 31)) {
        for (const m of months) pushYearless(m.month, e.day, used, false, m.pen, m.part);
      } else if (diag && e.num !== null && (e.num === 0 || (e.num >= 32 && e.num < 1000))) {
        diag.bad = true;
      }
    } else if (entries.length === 2 && entries[0] && entries[1]) {
      const [e1, e2] = entries;
      /** @type {Array<{ day: number, year: number, pen: number }>} */
      const interps = [];
      /** @param {typeof e1} dE @param {typeof e1} yE @param {number} pen */
      const addInterp = (dE, yE, pen) => {
        if (dE.day === null || yE.num === null || (yE.raw.length !== 4 && yE.raw.length !== 2)) {
          return;
        }
        const ny = normalizeYear(yE.num, today.year);
        if (ny !== null) interps.push({ day: dE.day, year: ny, pen });
      };
      if (e1.raw.length === 4 && e1.num !== null && e1.num >= 1000) addInterp(e2, e1, 0);
      else if (e2.raw.length === 4 && e2.num !== null && e2.num >= 1000) addInterp(e1, e2, 0);
      else {
        addInterp(e1, e2, order === "YMD" ? 1 : 0);
        addInterp(e2, e1, order === "YMD" ? 0 : 1);
      }
      if (!interps.length && diag) diag.bad = true;
      for (const m of months) {
        for (const it of interps) {
          push(it.year, m.month, it.day, used, { pen: m.pen + it.pen, part: m.part });
        }
      }
    }
  }

  const yearNums = numToks
    .filter((t) => t.value >= 1000 && t.value <= 9999)
    .map((t) => ({ index: t.index, value: t.value, isShort: false }));
  const shortYears = numToks
    .filter((t) => t.len === 2 && t.value >= 0 && t.value <= 99)
    .map((t) => ({
      index: t.index,
      value: normalizeYear(t.value, today.year) ?? 2000 + t.value,
      isShort: true,
    }));
  const allYears = [...yearNums, ...shortYears];

  if (monthToks.length && dayToks.length) {
    for (const mt of monthToks) {
      for (const m of mt.months) {
        for (const dt of dayToks) {
          const years = allYears.filter((t) => t.index !== dt.index);
          if (years.length) {
            for (const yt of years) {
              const posPen = !yt.isShort
                ? 0
                : mt.index < yt.index && yt.index < dt.index
                  ? 2
                  : yt.index < dt.index
                    ? order === "YMD"
                      ? 0
                      : 1
                    : order === "YMD"
                      ? 1
                      : 0;
              push(yt.value, m.month, dt.value, new Set([mt.index, dt.index, yt.index]), {
                pen: m.pen + posPen,
                part: m.part,
              });
            }
          } else {
            pushYearless(m.month, dt.value, new Set([mt.index, dt.index]), false, m.pen, m.part);
          }
        }
      }
    }
  } else if (monthToks.length) {
    const hasOutDay = numToks.some((t) => t.value >= 32 && t.value < 1000);
    if (numToks.some((t) => t.value === 0) || (yearNums.length > 0 && hasOutDay)) {
      if (diag) diag.bad = true;
    } else if (
      !separated.length &&
      !namedSep.length &&
      !hasOutDay &&
      numToks.length === yearNums.length
    ) {
      for (const mt of monthToks) {
        if (mt.len < 3) continue;
        for (const m of mt.months) {
          if (m.part) continue;
          const entries = yearNums.length
            ? yearNums.map((y) => ({
                year: y.value,
                exY: true,
                yIdx: /** @type {number | null} */ (y.index),
                pen: 0,
              }))
            : resolveYears(m.month < today.month, today.year, dayFavor).map((year, idx) => ({
                year,
                exY: false,
                yIdx: /** @type {number | null} */ (null),
                pen: idx * 2,
              }));
          for (const e of entries) {
            const used = new Set([mt.index, ...(e.yIdx !== null ? [e.yIdx] : [])]);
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

  if (!monthToks.length && !separated.length && !namedSep.length) {
    if (yearNums.length === 1 && yearNums[0] && !dayToks.length && numToks.length === 1) {
      const isEnd = timeFavor === "end";
      push(yearNums[0].value, isEnd ? 12 : 1, isEnd ? 31 : 1, new Set([yearNums[0].index]), {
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
          ? shortYears.find((t) => t.index !== first.index && t.index !== second.index) || null
          : null);
      for (const p of getPairMonthDay(first.value, second.value, order)) {
        if (fy) {
          push(fy.value, p.month, p.day, new Set([first.index, second.index, fy.index]), {
            ambig: p.ambig,
            pen: p.pen,
          });
        } else {
          pushYearless(p.month, p.day, new Set([first.index, second.index]), p.ambig, p.pen, false);
        }
      }
    }

    if (dayToks[0]) {
      const fd = dayToks[0];
      const fy = yearNums[0] || null;
      push(
        fy ? fy.value : today.year,
        today.month,
        fd.value,
        new Set([fd.index, ...(fy ? [fy.index] : [])]),
        { exY: Boolean(fy), exM: false },
      );
    }
  }

  if (
    !separated.length &&
    !namedSep.length &&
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
          push(c.year, c.month, c.day, new Set([wt.index]), {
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

  if (diag && (separated.length || namedSep.length) && !out.length) diag.bad = true;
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
 * @param {string} tz @param {boolean} allowS @param {boolean} allowMs @param {string} [dateLbl]
 */
const formatDateTimeLabel = (y, m, d, h, min, s, ms, tz, allowS, allowMs, dateLbl) =>
  `${dateLbl || toDateLabel(y, m, d)} - ${toTimeLabel(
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

/** @param {DateSuggestion} s */
const suggestionComparableValue = (s) =>
  s.mode === "date" ? Date.UTC(s.year, s.month - 1, s.day) : Date.parse(s.value);

/** @param {DateSuggestion} s @param {number | null} min @param {number | null} max */
function isWithinBounds(s, min, max) {
  const v = suggestionComparableValue(s);
  return !Number.isNaN(v) && (min === null || v >= min) && (max === null || v <= max);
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

/** @param {DateSuggestion} start @param {DateSuggestion} end @param {DateParserMode} mode @param {boolean} [swapped=false] */
function formatRangeDurationHint(start, end, mode, swapped = false) {
  let base = "";
  if (mode === "datetime" && !start.inferredTime && !end.inferredTime) {
    const sm = Date.parse(start.value);
    const em = Date.parse(end.value);
    if (!Number.isNaN(sm) && !Number.isNaN(em) && em >= sm) {
      const mins = Math.round((em - sm) / 60000);
      if (mins < 2880) {
        base =
          mins < 60
            ? `${mins} min`
            : mins % 60 === 0
              ? plural(mins / 60, "hour")
              : `${Math.floor(mins / 60)}h ${mins % 60}m`;
      }
    }
  }
  if (!base) {
    const days = Math.max(
      1,
      Math.round(
        (Date.UTC(end.year, end.month - 1, end.day) -
          Date.UTC(start.year, start.month - 1, start.day)) /
          86400000,
      ) + 1,
    );
    base =
      days <= 31
        ? plural(days, "day")
        : days < 365
          ? `~${plural(Math.max(1, Math.round(days / 30.4375)), "month")}`
          : `~${plural(Math.max(1, Math.round(days / 365.25)), "year")}`;
  }
  return swapped ? `${base} (swapped)` : base;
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

/** @param {DateParserMode} mode @param {DateBoundaryPreference} timeFavor @param {string} timezone @param {Date} defaultDate @param {Date} now */
function buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now) {
  const { year, month, day } = getCalendarDateInTimeZone(defaultDate, timezone);
  const today = getCalendarDateInTimeZone(now, timezone);
  const common = {
    score: -1000,
    timezone,
    mode,
    inferredYear: true,
    inferredMonth: true,
    inferredDay: true,
    inferredTime: true,
  };
  if (mode === "date") {
    return makeSuggestion(
      {
        ...common,
        label: toDateLabel(year, month, day),
        value: formatISODate({ year, month, day }),
        year,
        month,
        day,
      },
      today,
      now,
    );
  }
  const isEnd = timeFavor === "end";
  const [hour, minute, second, millisecond] = isEnd ? [23, 59, 59, 999] : [0, 0, 0, 0];
  const inferredBoundary = isEnd ? "endOfDay" : "startOfDay";
  const res = resolveZonedDateTime(
    { year, month, day, hour, minute, second },
    millisecond,
    timezone,
    true,
  );
  return makeSuggestion(
    {
      ...common,
      label: `${toDateLabel(year, month, day)} - ${boundaryLabel(inferredBoundary)} (${timezone})`,
      value: res.iso || "",
      inferredBoundary,
      ...(res.parts || { year, month, day, hour, minute, second, millisecond }),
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
    timezone: options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    order: resolveDateOrder(options.dateOrder || "DMY", options.locale),
    allowS: Boolean(options.allowSeconds),
    allowMs: Boolean(options.allowMilliseconds),
    min: toComparableValue(options.minValue, mode),
    max: toComparableValue(options.maxValue, mode),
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
  const tzMatch = (tokens[lastIdx] || "").match(/^\(([^()]+)\)$/);
  if (tzMatch?.[1]) {
    const canonical = resolveCanonicalTimeZone(tzMatch[1], defaultTz);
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
    explicitBoundary = /** @type {InferredBoundary} */ (
      `${t}Of${(third[0] || "").toUpperCase()}${third.slice(1)}`
    );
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

/** @param {string} input @param {ResolvedOpts} opts @returns {{ suggestion: DateSuggestion | null, detail: InvalidDateDetail } | null} */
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
    mode === "date"
      ? {
          label: toDateLabel(target.year, target.month, target.day),
          value: formatISODate(target),
          score: 140,
          timezone,
          mode,
          inferredYear: false,
          inferredMonth: false,
          inferredDay: false,
          inferredTime: true,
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
          score: 140,
          timezone,
          mode,
          inferredYear: false,
          inferredMonth: false,
          inferredDay: false,
          inferredTime: false,
          ...target,
        },
    today,
    opts.now,
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return { suggestion: ok ? suggestion : null, detail: ok ? null : "out_of_bounds" };
}

/** @param {string} input @param {ResolvedOpts} opts @returns {{ suggestions: DateSuggestion[], invalidDetail: InvalidDateDetail, invalidTimezone: string | null }} */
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

  if (!normalized) {
    if (!includeDefault || inverted)
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    const def = buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now);
    return {
      suggestions: isWithinBounds(def, min, max) ? [def] : [],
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

  const today = getCalendarDateInTimeZone(now, timezone);
  const diag = { bad: false };
  let dateCands = parseDateCandidates(tokens, consumed, today, order, effFavor, dayFavor, diag);

  if (
    !dateCands.length &&
    mode === "datetime" &&
    (timeCands.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")
  ) {
    dateCands = [makeParsedDate(today, new Set(), { exY: false, exM: false, exD: false })];
  }
  if (!dateCands.length) {
    return {
      suggestions: [],
      invalidDetail: diag.bad ? "invalid_date" : null,
      invalidTimezone: null,
    };
  }

  /** @type {DateSuggestion[]} */
  const suggestions = [];
  const seen = new Set();
  let sawDstGap = false;

  for (const dc of dateCands) {
    const baseUsed = new Set([...dc.used, ...hintIndices]);
    const inferredFlags = {
      timezone,
      mode,
      inferredYear: !dc.exY,
      inferredMonth: !dc.exM,
      inferredDay: !dc.exD,
    };

    if (mode === "date") {
      const value = formatISODate(dc);
      if (seen.has(value)) continue;
      seen.add(value);
      const rel = formatRelativeHint(dc.year, dc.month, dc.day, value, true, today, now, mode);
      const pref = boundaryLabel(dc.boundary);
      suggestions.push(
        makeSuggestion(
          {
            ...inferredFlags,
            label: toParsedDateLabel(dc, today),
            hint: pref ? `${pref} · ${rel}` : rel,
            value,
            score: scoreCandidate(
              dc,
              false,
              false,
              Math.max(0, tokens.length - baseUsed.size),
              mode,
            ),
            inferredBoundary: dc.boundary,
            inferredTime: true,
            year: dc.year,
            month: dc.month,
            day: dc.day,
          },
          today,
          now,
        ),
      );
      continue;
    }

    if (timeCands.length) {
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
        suggestions.push(
          makeSuggestion(
            {
              ...inferredFlags,
              label: `${dLbl} - ${toTimeLabel(p.hour, p.minute, p.second, p.millisecond, tc.hadS, tc.hadMs)} (${timezone})`,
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

    const b =
      explicitBoundary ||
      (dc.boundary === "none" ? (effFavor === "end" ? "endOfDay" : "startOfDay") : dc.boundary);
    const [hour, minute, second, millisecond] = b.startsWith("end")
      ? [23, 59, 59, 999]
      : [0, 0, 0, 0];
    const res = resolveZonedDateTime(
      { year: dc.year, month: dc.month, day: dc.day, hour, minute, second },
      millisecond,
      sourceTimezone,
      true,
    );
    if (!res.iso || seen.has(res.iso)) continue;
    seen.add(res.iso);
    const { parts: p, conv } = projectToTimeZone(
      res.iso,
      sourceTimezone,
      timezone,
      res.parts || {
        year: dc.year,
        month: dc.month,
        day: dc.day,
        hour,
        minute,
        second,
        millisecond,
      },
    );
    const score =
      scoreCandidate(dc, false, false, Math.max(0, tokens.length - baseUsed.size), mode) +
      (b === "startOfYear" || b === "endOfYear" ? 1 : 0);
    suggestions.push(
      makeSuggestion(
        {
          ...inferredFlags,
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
            : `${toParsedDateLabel(dc, today)} - ${boundaryLabel(b)} (${timezone})`,
          value: res.iso,
          score,
          inferredBoundary: b,
          inferredTime: !explicitBoundary,
          ...p,
        },
        today,
        now,
      ),
    );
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
  };
}

/** @param {string} input @param {ResolvedOpts} opts */
const buildPointSuggestions = (input, opts) => parsePointInput(input, opts).suggestions;

/**
 * Parse user text into ranked date/datetime suggestions.
 *
 * @param {string} input
 * @param {DateParserOptions} [options]
 * @returns {DateSuggestion[]}
 */
export function buildDateSuggestions(input, options = {}) {
  return buildPointSuggestions(input, resolveParserOptions(options));
}

/** @param {number} y @param {number} m @param {number} d @param {string} tz */
function anchorDate(y, m, d, tz) {
  const { iso } = calendarPartsToUTCISO(
    { year: y, month: m, day: d, hour: 12, minute: 0, second: 0 },
    tz,
  );
  return new Date(iso || Date.UTC(y, m - 1, d, 12));
}

/** @param {string} input @param {ResolvedOpts} opts */
function isTimeOnlySegment(input, opts) {
  if (opts.mode !== "datetime") return false;
  const norm = normalizeInput(input || "");
  if (!norm || parseISODateTimeSuggestion(norm, opts)) return false;
  const tokens = norm.split(" ").filter(Boolean);
  const { consumed, explicitBoundary } = extractExplicitDisplayHints(tokens, opts.timezone);
  const times = parseTimeCandidates(tokens, opts.allowS, opts.allowMs);
  if (!times.length && explicitBoundary !== "startOfDay" && explicitBoundary !== "endOfDay")
    return false;
  for (const t of times) addTimeIndices(tokens, t.used, consumed);
  return !parseDateCandidates(
    tokens,
    consumed,
    getCalendarDateInTimeZone(opts.now, opts.timezone),
    opts.order,
    opts.timeFavor,
    opts.dayFavor,
  ).length;
}

/** @param {DateSuggestion[]} list */
const isBareDaySegment = (list) =>
  list.length > 0 && list.every((s) => s.inferredMonth && !s.inferredDay);
/** @param {DateSuggestion} s */
const isYearlessMonthDay = (s) => s.inferredYear && !s.inferredMonth;

const GHOST_UNIT_WORDS = ["days", "weeks", "months", "years"];
const GHOST_GENERAL_WORDS = [
  ...RELATIVE_DAY_KEYS,
  ...WEEKDAY_KEYS,
  ...MONTH_KEYS,
  ...WEEKDAY_DIRECTION_KEYS,
  "this",
  "from",
  "between",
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
        ? ["day", "week", "month", "year", ...(isDigit ? MONTH_KEYS : [])]
        : isDigit && prevNum <= 31
          ? [...GHOST_UNIT_WORDS, ...MONTH_KEYS]
          : GHOST_UNIT_WORDS;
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
    candidates = [...WEEKDAY_KEYS, "week", "weekend", "month", "year"];
  } else if (/^(days?|weeks?|months?|years?)$/.test(prev)) {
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

const RANGE_CONNECTOR_FUZZY_KEYS = ["until", "through", "upto"];

/** @param {string} norm @returns {[string, string] | null} */
function splitRangeInput(norm) {
  const between = norm.match(/^between\s+(.+?)\s+and\s+(.+)$/);
  if (between?.[1] && between[2]) return [between[1], between[2]];

  const cleaned = norm.replace(/^from\s+/, "");
  const direct = cleaned.match(
    /^(.*?)\s(?:to|until|til|till|through|thru|upto|up to|->|[–—])\s(.*)$|^(.*?)\s*\.\.\s*(.*)$/,
  );
  if (direct) {
    const l = direct[1] || direct[3] || "";
    const r = direct[2] || direct[4] || "";
    if (l && r) return [l, r];
  }

  const yr = cleaned.match(/^(\d{4})-(\d{4})$/);
  if (yr?.[1] && yr[2]) return [yr[1], yr[2]];

  const md = cleaned.match(/^([a-z]+)\s+(\d{1,2})-(\d{1,2})(?:\s+(\d{2,4}))?$/);
  if (md?.[1] && monthMatches(md[1]).length) {
    return [`${md[1]} ${md[2]}`, `${md[3]}${md[4] ? ` ${md[4]}` : ""}`];
  }
  const dm = cleaned.match(/^(\d{1,2})-(\d{1,2})\s+([a-z]+)(?:\s+(\d{2,4}))?$/);
  if (dm?.[3] && monthMatches(dm[3]).length) {
    return [dm[1] || "", `${dm[2]} ${dm[3]}${dm[4] ? ` ${dm[4]}` : ""}`];
  }

  const tokens = cleaned.split(" ").filter(Boolean);
  for (let i = 1; i < tokens.length - 1; i += 1) {
    const t = normalizeToken(tokens[i] || "");
    if (
      t.length >= 4 &&
      /^[a-z]+$/.test(t) &&
      !monthMatches(t).length &&
      !weekdayMatches(t).length &&
      !matchRelativeDayKeyword(t) &&
      fuzzyWordMatches(t, RANGE_CONNECTOR_FUZZY_KEYS).length
    ) {
      return [tokens.slice(0, i).join(" "), tokens.slice(i + 1).join(" ")];
    }
  }

  const hy = cleaned.match(/^(.*?)\s-\s(.*)$/);
  return hy?.[1] && hy[2] ? [hy[1], hy[2]] : null;
}

/**
 * @param {string} norm @param {CalendarDate} today @param {DateDayPreference} dayFavor
 * @returns {Array<[{ year: number, month: number, day: number }, { year: number, month: number, day: number }]>}
 */
function resolveRangePresetBounds(norm, today, dayFavor) {
  const rm = norm.match(
    /^(last|past|previous|prev|next|coming|upcoming)\s+(?:(\d+)\s*([a-z]+)|(.+?)\s+([a-z]+))$/,
  );
  if (rm) {
    const amount = parseWordOrInt(rm[2] || rm[4] || "");
    const unit = normalizeDurationUnit(rm[3] || rm[5] || "");
    if (amount && amount >= 1 && unit) {
      const sign = getDirectionOffset(rm[1] || "") === 1 ? 1 : -1;
      const shift =
        unit === "day"
          ? { days: sign * (amount - 1) }
          : unit === "week"
            ? { days: sign * (amount * 7 - 1) }
            : unit === "month"
              ? { months: sign * amount, days: -sign }
              : { years: sign * amount, days: -sign };
      const other = shiftDate(today, shift);
      return [sign > 0 ? [today, other] : [other, today]];
    }
  }

  const pm = norm.match(
    /^(this|last|past|previous|prev|next|coming|upcoming)\s+(week|wk|month|mo|year|yr|weekend)$/,
  );
  if (pm?.[1] && pm[2]) {
    const unit =
      pm[2] === "weekend"
        ? "weekend"
        : pm[2].startsWith("w")
          ? "week"
          : pm[2].startsWith("m")
            ? "month"
            : "year";
    return [getPeriodRange(unit, getDirectionOffset(pm[1]) ?? 0, today)];
  }

  const qRange = parseQuarterRange(norm, today.year);
  if (qRange) return [qRange];

  if (norm === "ytd" || norm === "year to date")
    return [[{ year: today.year, month: 1, day: 1 }, today]];
  if (norm === "mtd" || norm === "month to date")
    return [[{ year: today.year, month: today.month, day: 1 }, today]];
  if (norm === "wtd" || norm === "week to date") return [[startOfIsoWeek(today), today]];

  const mt = parseMonthTarget(norm, today, dayFavor, false);
  if (mt) {
    return mt.years.map((year) => [
      { year, month: mt.month, day: 1 },
      { year, month: mt.month, day: daysInMonth(year, mt.month) },
    ]);
  }
  return [];
}

/** @param {DateSuggestion} s @param {DateSuggestion} e @param {string} tz @param {DateParserMode} mode */
function formatRangeLabel(s, e, tz, mode) {
  const hasWd =
    /^(Past|Upcoming|Today)\s+/.test(s.label) || /^(Past|Upcoming|Today)\s+/.test(e.label);
  const sameDay = s.year === e.year && s.month === e.month && s.day === e.day;

  if (mode === "date") {
    if (hasWd) return `${s.label} to ${e.label}`;
    if (sameDay) return s.label;
    const sm = MONTH_SHORT[s.month - 1] || MONTH_SHORT[0];
    const em = MONTH_SHORT[e.month - 1] || MONTH_SHORT[0];
    if (s.year === e.year && s.month === e.month) return `${sm} ${s.day} – ${e.day}, ${s.year}`;
    if (s.year === e.year) return `${sm} ${s.day} – ${em} ${e.day}, ${s.year}`;
    return `${s.label} – ${e.label}`;
  }

  const suf = ` (${tz})`;
  const strip = (/** @type {string} */ lbl) =>
    lbl.endsWith(suf) ? lbl.slice(0, -suf.length) : lbl;
  const sc = strip(s.label);
  const ec = strip(e.label);
  if (sameDay && !hasWd) {
    const si = sc.indexOf(" - ");
    const ei = ec.indexOf(" - ");
    if (si !== -1 && ei !== -1)
      return `${sc.slice(0, si)} - ${sc.slice(si + 3)} – ${ec.slice(ei + 3)}${suf}`;
  }
  return `${sc} to ${ec}${suf}`;
}

/**
 * Parse user text into ranked date/datetime range suggestions.
 * @param {string} input
 * @param {DateParserOptions} [options]
 * @returns {DateRangeSuggestion[]}
 */
export function buildDateRangeSuggestions(input, options = {}) {
  const norm = normalizeInput(input || "");
  if (!norm) return [];

  const opts = resolveParserOptions({ ...options, includeDefaultOption: false });
  const { min, max, maxOpts, mode, now, timezone } = opts;
  const unbounded = { ...opts, min: null, max: null };
  const leftOpts = { ...unbounded, timeFavor: /** @type {const} */ ("start") };
  const rightOpts = { ...unbounded, timeFavor: /** @type {const} */ ("end") };

  /** @param {string} seg @param {ResolvedOpts} so @param {number} y @param {number} m @param {number} d */
  const parseAt = (seg, so, y, m, d) =>
    buildPointSuggestions(seg, { ...so, now: anchorDate(y, m, d, timezone) });

  /** @type {DateRangeSuggestion[]} */
  const ranges = [];
  const seen = new Set();

  /** @param {DateSuggestion} s @param {DateSuggestion} e @param {number} [bonus=10] @param {boolean} [swapped=false] */
  const addPair = (s, e, bonus = 10, swapped = false) => {
    const sc = suggestionComparableValue(s);
    const ec = suggestionComparableValue(e);
    if (
      Number.isNaN(sc) ||
      Number.isNaN(ec) ||
      sc > ec ||
      !isWithinBounds(s, min, max) ||
      !isWithinBounds(e, min, max)
    ) {
      return false;
    }
    const key = `${s.value}::${e.value}`;
    if (seen.has(key)) return true;
    seen.add(key);
    ranges.push({
      label: formatRangeLabel(s, e, timezone, mode),
      hint: formatRangeDurationHint(s, e, mode, swapped),
      startLabel: s.label,
      endLabel: e.label,
      startValue: s.value,
      endValue: e.value,
      score: s.score + e.score + bonus,
      timezone,
      mode,
    });
    return true;
  };

  const today = getCalendarDateInTimeZone(now, timezone);
  const presets = resolveRangePresetBounds(norm, today, opts.dayFavor);
  if (presets.length) {
    presets.forEach(([sd, ed], idx) => {
      const s = buildPointSuggestions(formatISODate(sd), leftOpts)[0];
      const e = buildPointSuggestions(formatISODate(ed), rightOpts)[0];
      if (s && e) addPair(s, e, 20 - idx * 2);
    });
    return ranges.slice(0, maxOpts);
  }

  const split = splitRangeInput(norm);
  if (!split) return [];
  let [leftInput, rightInput] = split;
  let sharedTz = null;
  const rTz = rightInput.match(/\s\(([^()]+)\)$/);
  if (rTz?.[1] && !/\([^()]+\)$/.test(leftInput)) {
    const canonical = resolveCanonicalTimeZone(rTz[1], timezone);
    if (canonical) {
      sharedTz = canonical;
      leftInput = `${leftInput} (${canonical})`;
    }
  }

  const lTime = isTimeOnlySegment(leftInput, leftOpts);
  const rTime = isTimeOnlySegment(rightInput, rightOpts);

  if (rTime && !lTime) {
    for (const s of buildPointSuggestions(leftInput, leftOpts)) {
      const cal =
        sharedTz && sharedTz !== timezone
          ? getCalendarDateInTimeZone(new Date(s.value), sharedTz)
          : s;
      let matched = false;
      for (const e of parseAt(rightInput, rightOpts, cal.year, cal.month, cal.day)) {
        if (addPair(s, e, 12)) matched = true;
      }
      if (!matched) {
        const next = shiftDate(cal, { days: 1 });
        for (const e of parseAt(rightInput, rightOpts, next.year, next.month, next.day))
          addPair(s, e, 10);
      }
    }
  } else if (lTime && !rTime) {
    for (const e of buildPointSuggestions(rightInput, rightOpts)) {
      for (const s of parseAt(leftInput, leftOpts, e.year, e.month, e.day)) addPair(s, e, 12);
    }
  } else if (lTime && rTime) {
    const starts = buildPointSuggestions(leftInput, leftOpts);
    const ends = buildPointSuggestions(rightInput, rightOpts);
    let matched = false;
    for (const s of starts) for (const e of ends) if (addPair(s, e, 10)) matched = true;
    if (!matched) {
      for (const s of starts) {
        const next = shiftDate(s, { days: 1 });
        for (const e of parseAt(rightInput, rightOpts, next.year, next.month, next.day))
          addPair(s, e, 8);
      }
    }
  } else {
    let starts = buildPointSuggestions(leftInput, leftOpts);
    let ends = buildPointSuggestions(rightInput, rightOpts);

    /** @param {DateSuggestion[]} known @param {string} target @param {ResolvedOpts} to @param {1 | -1} dy */
    const recover = (known, target, to, dy) =>
      known.flatMap((s) =>
        s.inferredYear
          ? []
          : [...parseAt(target, to, s.year, s.month, 1), ...parseAt(target, to, s.year + dy, 1, 1)],
      );
    if (starts.length && !ends.length) ends = recover(starts, rightInput, rightOpts, 1);
    else if (ends.length && !starts.length) starts = recover(ends, leftInput, leftOpts, -1);
    if (!starts.length || !ends.length) return [];

    const lBare = isBareDaySegment(starts);
    const rBare = isBareDaySegment(ends);

    if (rBare && !lBare) {
      /** @param {DateSuggestion} s @param {DateSuggestion} e @param {number} bonus */
      const addBareEnd = (s, e, bonus) => {
        if (s.inferredYear && !e.inferredYear) {
          let ok = false;
          for (const rs of parseAt(leftInput, leftOpts, e.year, 1, 1))
            if (addPair(rs, e, bonus)) ok = true;
          return ok;
        }
        return addPair(s, e, bonus);
      };
      for (const s of starts) {
        if (s.inferredMonth) continue;
        const ctxEnds = parseAt(rightInput, rightOpts, s.year, s.month, 1);
        let matched = false;
        for (const e of ctxEnds) if (addBareEnd(s, e, 14)) matched = true;
        if (!matched && ctxEnds.length) {
          const nm = shiftDate({ year: s.year, month: s.month, day: 1 }, { months: 1 });
          for (const e of parseAt(rightInput, rightOpts, nm.year, nm.month, 1))
            addBareEnd(s, e, 10);
        }
      }
    } else if (lBare && !rBare) {
      for (const e of ends) {
        if (e.inferredMonth) continue;
        for (const s of parseAt(leftInput, leftOpts, e.year, e.month, 1)) addPair(s, e, 14);
      }
    } else {
      /** @param {string} seg @param {ResolvedOpts} so @param {number} y1 @param {number} y2 @param {(cand: DateSuggestion, bonus: number) => boolean} fn */
      const tryYears = (seg, so, y1, y2, fn) => {
        let ok = false;
        for (const c of parseAt(seg, so, y1, 1, 1)) if (fn(c, 16)) ok = true;
        if (!ok) for (const c of parseAt(seg, so, y2, 1, 1)) fn(c, 14);
      };

      for (const s of starts) {
        for (const e of ends) {
          if (isYearlessMonthDay(s) && !e.inferredYear) {
            tryYears(leftInput, leftOpts, e.year, e.year - 1, (rs, b) => addPair(rs, e, b));
            addPair(s, e, 10);
          } else if (!s.inferredYear && isYearlessMonthDay(e)) {
            tryYears(rightInput, rightOpts, s.year, s.year + 1, (re, b) => addPair(s, re, b));
          } else {
            addPair(s, e, 10);
          }
        }
      }

      if (!ranges.length && ends.some(isYearlessMonthDay)) {
        for (const s of starts) {
          for (const re of parseAt(rightInput, rightOpts, s.year + 1, 1, 1)) addPair(s, re, 10);
        }
      }

      const [pS, pE] = [starts[0], ends[0]];
      const sameMonthRev = Boolean(
        pS && pE && pS.year === pE.year && pS.month === pE.month && pS.day > pE.day,
      );
      if (!ranges.length || sameMonthRev) {
        const swStarts = buildPointSuggestions(rightInput, leftOpts);
        const swEnds = buildPointSuggestions(leftInput, rightOpts);
        for (const ss of swStarts) {
          for (const se of swEnds) {
            if (sameMonthRev && (ss.year !== se.year || ss.month !== se.month)) continue;
            addPair(ss, se, sameMonthRev ? 14 : -5, true);
          }
        }
      }
    }
  }

  return ranges
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.startValue.localeCompare(b.startValue) ||
        a.endValue.localeCompare(b.endValue) ||
        a.label.localeCompare(b.label),
    )
    .slice(0, maxOpts);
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
  const timezone = options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  try {
    if (mode === "date") {
      const p = parseISODate(value);
      if (!p) return "";
      if (options.labelFormatter) {
        return options.labelFormatter({
          ...p,
          hour: 0,
          minute: 0,
          second: 0,
          millisecond: 0,
          timezone,
          mode,
        });
      }
      return toDateLabel(p.year, p.month, p.day);
    }
    const msEpoch = Date.parse(value);
    if (Number.isNaN(msEpoch)) return "";
    const z = getZonedParts(msEpoch, timezone);
    const ms = new Date(msEpoch).getUTCMilliseconds();
    if (options.labelFormatter)
      return options.labelFormatter({ ...z, millisecond: ms, timezone, mode });
    return formatDateTimeLabel(
      z.year,
      z.month,
      z.day,
      z.hour,
      z.minute,
      z.second,
      ms,
      timezone,
      Boolean(options.allowSeconds),
      Boolean(options.allowMilliseconds),
    );
  } catch {
    return "";
  }
}

/**
 * Validate date text independently from UI concerns.
 * @param {string} input
 * @param {ValidateDateInputOptions} [options]
 * @returns {ValidateDateInputResult}
 */
export function validateDateInput(input, options = {}) {
  if (!normalizeInput(input || "")) {
    return {
      isValid: !options.required,
      isEmpty: true,
      reason: options.required ? "empty" : null,
      invalidDetail: null,
      message: null,
      suggestions: [],
    };
  }
  const parsed = parsePointInput(
    input,
    resolveParserOptions({ ...options, includeDefaultOption: false }),
  );
  const isValid = parsed.suggestions.length > 0;
  const invalidDetail = isValid ? null : parsed.invalidDetail;
  const message =
    invalidDetail === "dst_gap"
      ? `Invalid time (skipped for daylight saving in ${parsed.invalidTimezone || "selected timezone"})`
      : invalidDetail === "invalid_date"
        ? "Invalid calendar date"
        : invalidDetail === "out_of_bounds"
          ? "Outside allowed date range"
          : null;
  return {
    isValid,
    isEmpty: false,
    reason: isValid ? null : "invalid",
    invalidDetail,
    message,
    suggestions: parsed.suggestions,
  };
}
