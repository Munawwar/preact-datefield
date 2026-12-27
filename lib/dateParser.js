const MONTH_KEYS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const MONTH_SHORT_KEYS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];
const WEEKDAY_KEYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const WEEKDAY_LABELS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const WEEKDAY_ALIASES = [
  ["sun"],
  ["mon"],
  ["tue", "tues"],
  ["wed", "weds"],
  ["thu", "thur", "thurs"],
  ["fri"],
  ["sat"],
];
const timeZoneFormatterCache = new Map();

/**
 * @typedef {"date" | "datetime"} DateParserMode
 * @typedef {"start" | "end"} DateBoundaryPreference
 * @typedef {"past" | "future"} DateDayPreference
 * @typedef {"inclusive" | "exclusive"} DateBounds
 * @typedef {"auto" | "MDY" | "DMY" | "YMD"} DateOrder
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
 * @property {DateBounds} [bounds="inclusive"]
 * @property {number} [maxOptions=10]
 *
 * @typedef {"none" | "startOfDay" | "endOfDay" | "startOfMonth" | "endOfMonth" | "startOfYear" | "endOfYear"} InferredBoundary
 *
 * @typedef {Object} DateSuggestion
 * @property {string} label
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
 */

/**
 * @typedef {Object} DateRangeSuggestion
 * @property {string} label
 * @property {string} startLabel
 * @property {string} endLabel
 * @property {string} startValue
 * @property {string} endValue
 * @property {number} score
 * @property {string} timezone
 * @property {DateParserMode} mode
 */

/**
 * @typedef {Object} ResolvedDateParserOptions
 * @property {DateParserMode} mode
 * @property {DateBoundaryPreference} timeFavor
 * @property {DateDayPreference} dayFavor
 * @property {Date} now
 * @property {Date} defaultDate
 * @property {boolean} includeDefaultOption
 * @property {string} timezone
 * @property {DateOrder} resolvedOrder
 * @property {boolean} allowSeconds
 * @property {boolean} allowMilliseconds
 * @property {DateBounds} bounds
 * @property {number | null} minComparable
 * @property {number | null} maxComparable
 * @property {number} maxOptions
 */

/**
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
 * @property {DateBounds} [bounds="inclusive"]
 * @property {number} [maxOptions=10]
 *
 * @typedef {"dst_gap" | "invalid_date" | "out_of_bounds" | null} InvalidDateDetail
 *
 * @typedef {Object} ValidateDateInputResult
 * @property {boolean} isValid
 * @property {boolean} isEmpty
 * @property {"empty" | "invalid" | null} reason
 * @property {InvalidDateDetail} invalidDetail
 * @property {string | null} message
 * @property {DateSuggestion[]} suggestions
 */

/**
 * @typedef {Object} ParsedTime
 * @property {number} hour
 * @property {number} minute
 * @property {number} second
 * @property {number} millisecond
 * @property {Set<number>} usedIndices
 * @property {boolean} assumedMeridiem
 * @property {boolean} hadSeconds
 * @property {boolean} hadMilliseconds
 */

/**
 * @typedef {Object} ParsedDate
 * @property {number} year
 * @property {number} month
 * @property {number} day
 * @property {Set<number>} usedIndices
 * @property {boolean} explicitYear
 * @property {boolean} explicitMonth
 * @property {boolean} explicitDay
 * @property {boolean} ambiguousOrder
 * @property {number} orderPenalty
 * @property {boolean} partialMonth
 * @property {InferredBoundary} boundary
 * @property {number | null} weekday
 */

/**
 * @param {string} input
 */
function normalizeInput(input) {
  return input.toLowerCase().replace(/[,]+/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * @param {string} token
 */
function normalizeToken(token) {
  return token
    .toLowerCase()
    .replace(/,/g, "")
    .replace(/^[.]+|[.]+$/g, "");
}

/**
 * @param {string} token
 * @returns {number | null}
 */
function toInt(token) {
  if (!/^\d+$/.test(token)) return null;
  const value = Number(token);
  return Number.isNaN(value) ? null : value;
}

/**
 * @param {string} token
 * @returns {number | null}
 */
function toDayNumber(token) {
  const asInt = toInt(token);
  if (asInt !== null) return asInt >= 1 && asInt <= 31 ? asInt : null;
  const ordinalMatch = token.toLowerCase().match(/^(\d{1,2})([a-z]{1,4})$/);
  if (!ordinalMatch) return null;
  const suffix = ordinalMatch[2] || "";
  if (suffix === "a" || suffix === "am" || suffix === "p" || suffix === "pm") return null;
  const day = Number(ordinalMatch[1]);
  if (Number.isNaN(day) || day < 1 || day > 31) return null;
  return day;
}

/**
 * @param {number} value
 * @param {number} [size=2]
 */
function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}

/**
 * @param {number} year
 * @param {number} month
 * @param {number} day
 */
function isValidDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

/**
 * @param {number} year
 * @param {number} month
 */
function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * @param {string} token
 * @returns {Array<{ month: number, partial: boolean, matchPenalty: number }>}
 */
function monthMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < MONTH_KEYS.length; i += 1) {
    const full = MONTH_KEYS[i] || "";
    const short = MONTH_SHORT_KEYS[i] || "";
    if (full.startsWith(token) || short.startsWith(token)) {
      out.push({ month: i + 1, partial: token !== full && token !== short, matchPenalty: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  for (const match of fuzzyWordMatches(token, MONTH_KEYS)) {
    out.push({ month: match.index + 1, partial: true, matchPenalty: match.distance + 1 });
  }
  return out;
}

/**
 * @param {string} token
 * @returns {Array<{ weekday: number, partial: boolean, matchPenalty: number }>}
 */
function weekdayMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i = 0; i < WEEKDAY_KEYS.length; i += 1) {
    const full = WEEKDAY_KEYS[i] || "";
    const aliases = WEEKDAY_ALIASES[i] || [];
    let matches = full.startsWith(token);
    for (const alias of aliases) {
      if (alias.startsWith(token)) {
        matches = true;
        break;
      }
    }
    if (!matches) continue;
    const isExact = full === token || aliases.includes(token);
    out.push({ weekday: i, partial: !isExact, matchPenalty: 0 });
  }
  if (out.length || token.length < 4) return out;
  for (const match of fuzzyWordMatches(token, WEEKDAY_KEYS)) {
    out.push({ weekday: match.index, partial: true, matchPenalty: match.distance + 1 });
  }
  return out;
}

const QWERTY_COORDS = /** @type {Record<string, [number, number]>} */ ({});
["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((row, r) => {
  for (let c = 0; c < row.length; c += 1) {
    const ch = row[c];
    if (ch) QWERTY_COORDS[ch] = [r, c + r * 0.5];
  }
});

/**
 * @param {string} a
 * @param {string} b
 */
function qwertySubstitutionCost(a, b) {
  if (a === b) return 0;
  const posA = QWERTY_COORDS[a];
  const posB = QWERTY_COORDS[b];
  if (!posA || !posB) return 1;
  const dr = posA[0] - posB[0];
  const dc = posA[1] - posB[1];
  return dr * dr + dc * dc <= 1.5 ? 0.5 : 1;
}

/**
 * @param {number} keyLength
 */
function maxTypoDistance(keyLength) {
  return keyLength >= 8 ? 2 : 1;
}

/**
 * QWERTY-weighted restricted Damerau-Levenshtein distance (adjacent transpositions
 * and adjacent-key substitutions weighted at 0.5).
 * @param {string} a
 * @param {string} b
 */
function damerauLevenshtein(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const matrix = new Float32Array(rows * cols);
  for (let i = 0; i < rows; i += 1) matrix[i * cols] = i;
  for (let j = 0; j < cols; j += 1) matrix[j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cell = i * cols + j;
      const substitutionCost = qwertySubstitutionCost(a[i - 1] || "", b[j - 1] || "");
      let dist = Math.min(
        (matrix[cell - cols] ?? 0) + 1,
        (matrix[cell - 1] ?? 0) + 1,
        (matrix[cell - cols - 1] ?? 0) + substitutionCost,
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dist = Math.min(dist, (matrix[cell - cols * 2 - 2] ?? 0) + 1);
      }
      matrix[cell] = dist;
    }
  }
  return matrix[rows * cols - 1] ?? 0;
}

/**
 * @param {string} token
 * @param {string[]} keys
 * @returns {Array<{ index: number, distance: number }>}
 */
function fuzzyWordMatches(token, keys) {
  const out = [];
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (!key) continue;
    const distance = damerauLevenshtein(token, key);
    if (distance > maxTypoDistance(key.length)) continue;
    out.push({ index: i, distance });
  }
  out.sort((a, b) => a.distance - b.distance || a.index - b.index);
  return out;
}

/**
 * @param {string} token
 * @returns {"am" | "pm" | null}
 */
function parseMeridiem(token) {
  const normalized = normalizeToken(token).replace(/\./g, "");
  if (normalized === "a" || normalized === "am") return "am";
  if (normalized === "p" || normalized === "pm") return "pm";
  return null;
}

/**
 * @param {DateOrder} dateOrder
 * @param {string | undefined} locale
 * @returns {DateOrder}
 */
function resolveDateOrder(dateOrder, locale) {
  if (dateOrder && dateOrder !== "auto") return dateOrder;
  if (!locale) return "DMY";
  const parts = new Intl.DateTimeFormat(locale)
    .formatToParts(new Date(Date.UTC(2006, 0, 2)))
    .filter((part) => part.type === "year" || part.type === "month" || part.type === "day")
    .map((part) => part.type);
  const joined = parts.join("-");
  if (joined === "month-day-year") return "MDY";
  if (joined === "day-month-year") return "DMY";
  if (joined === "year-month-day") return "YMD";
  return "DMY";
}

/**
 * @param {number} year
 * @param {number} referenceYear
 * @returns {number | null}
 */
function normalizeYear(year, referenceYear) {
  if (year >= 1000 && year <= 9999) return year;
  if (year >= 0 && year <= 99) {
    const baseCentury = Math.floor(referenceYear / 100) * 100;
    const candidate = baseCentury + year;
    return candidate > referenceYear + 20 ? candidate - 100 : candidate;
  }
  return null;
}

/**
 * @param {number} first
 * @param {number} second
 * @param {DateOrder} resolvedOrder
 * @returns {Array<{ month: number, day: number, ambiguousOrder: boolean, orderPenalty: number }>}
 */
function getPairMonthDay(first, second, resolvedOrder) {
  if (first < 1 || second < 1 || first > 31 || second > 31) return [];
  if (first > 12 && second > 12) return [];
  if (first > 12) return [{ month: second, day: first, ambiguousOrder: false, orderPenalty: 0 }];
  if (second > 12) return [{ month: first, day: second, ambiguousOrder: false, orderPenalty: 0 }];
  const order = resolvedOrder === "DMY" ? "DMY" : "MDY";
  if (order === "DMY") {
    return [
      { month: second, day: first, ambiguousOrder: true, orderPenalty: 0 },
      { month: first, day: second, ambiguousOrder: true, orderPenalty: 1 },
    ];
  }
  return [
    { month: first, day: second, ambiguousOrder: true, orderPenalty: 0 },
    { month: second, day: first, ambiguousOrder: true, orderPenalty: 1 },
  ];
}

/**
 * @param {string} hourRaw
 * @param {string | undefined} minuteRaw
 * @param {string | undefined} secondRaw
 * @param {string | undefined} millisecondRaw
 * @param {"am" | "pm" | null} meridiem
 * @param {boolean} allowSeconds
 * @param {boolean} allowMilliseconds
 * @returns {Array<{
 *   hour: number,
 *   minute: number,
 *   second: number,
 *   millisecond: number,
 *   assumedMeridiem: boolean,
 *   hadSeconds: boolean,
 *   hadMilliseconds: boolean
 * }>}
 */
function parseTimeFields(
  hourRaw,
  minuteRaw,
  secondRaw,
  millisecondRaw,
  meridiem,
  allowSeconds,
  allowMilliseconds,
) {
  const hourBase = Number(hourRaw);
  const minute = minuteRaw ? Number(minuteRaw) : 0;
  const second = secondRaw ? Number(secondRaw) : 0;
  const millisecond = millisecondRaw ? Number(millisecondRaw.padEnd(3, "0").slice(0, 3)) : 0;
  if ([hourBase, minute, second, millisecond].some((value) => Number.isNaN(value))) return [];
  if (minute < 0 || minute > 59) return [];
  if (second < 0 || second > 59) return [];
  if (millisecond < 0 || millisecond > 999) return [];
  if (!allowSeconds && !allowMilliseconds && secondRaw) return [];
  if (!allowMilliseconds && millisecondRaw) return [];
  const hadSeconds = Boolean(secondRaw);
  const hadMilliseconds = Boolean(millisecondRaw);
  if (meridiem) {
    if (hourBase < 1 || hourBase > 12) return [];
    const hour = meridiem === "pm" ? (hourBase % 12) + 12 : hourBase % 12;
    return [
      { hour, minute, second, millisecond, assumedMeridiem: false, hadSeconds, hadMilliseconds },
    ];
  }
  if (hourBase < 0 || hourBase > 23) return [];
  if (hourBase >= 13 || hourBase === 0) {
    return [
      {
        hour: hourBase,
        minute,
        second,
        millisecond,
        assumedMeridiem: false,
        hadSeconds,
        hadMilliseconds,
      },
    ];
  }
  return [
    {
      hour: hourBase % 12,
      minute,
      second,
      millisecond,
      assumedMeridiem: true,
      hadSeconds,
      hadMilliseconds,
    },
    {
      hour: (hourBase % 12) + 12,
      minute,
      second,
      millisecond,
      assumedMeridiem: true,
      hadSeconds,
      hadMilliseconds,
    },
  ];
}

/**
 * @param {string[]} tokens
 * @param {boolean} allowSeconds
 * @param {boolean} allowMilliseconds
 * @returns {ParsedTime[]}
 */
function parseTimeCandidates(tokens, allowSeconds, allowMilliseconds) {
  /** @type {ParsedTime[]} */
  const out = [];
  const consumed = new Set();

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumed.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;

    let match = token.match(
      /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?(a(?:\.?m)?|p(?:\.?m)?)$/,
    );
    if (match) {
      const meridiem = match[5]?.startsWith("a") ? "am" : "pm";
      const parsed = parseTimeFields(
        match[1] || "",
        match[2],
        match[3],
        match[4],
        meridiem,
        allowSeconds,
        allowMilliseconds,
      );
      if (parsed.length) {
        consumed.add(i);
        for (const item of parsed) out.push({ ...item, usedIndices: new Set([i]) });
      }
      continue;
    }

    const nextMeridiem = i + 1 < tokens.length ? parseMeridiem(tokens[i + 1] || "") : null;
    match = token.match(/^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?$/);
    if (match && nextMeridiem) {
      const parsed = parseTimeFields(
        match[1] || "",
        match[2],
        match[3],
        match[4],
        nextMeridiem,
        allowSeconds,
        allowMilliseconds,
      );
      if (parsed.length) {
        consumed.add(i);
        consumed.add(i + 1);
        for (const item of parsed) out.push({ ...item, usedIndices: new Set([i, i + 1]) });
      }
      continue;
    }

    match = token.match(/^(\d{1,2}):(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?$/);
    if (!match) continue;
    const parsed = parseTimeFields(
      match[1] || "",
      match[2],
      match[3],
      match[4],
      null,
      allowSeconds,
      allowMilliseconds,
    );
    if (!parsed.length) continue;
    consumed.add(i);
    for (const item of parsed) out.push({ ...item, usedIndices: new Set([i]) });
  }

  return out;
}

/**
 * @param {DateBoundaryPreference} timeFavor
 * @returns {{ month: number, day: number, boundary: InferredBoundary }}
 */
function buildYearOnlyDate(timeFavor) {
  if (timeFavor === "end") return { month: 12, day: 31, boundary: "endOfYear" };
  return { month: 1, day: 1, boundary: "startOfYear" };
}

/**
 * @typedef {{ year: number, month: number, day: number, weekday: number }} CalendarDate
 */

/**
 * Get the calendar date and day-of-week for a Date in the given IANA timezone.
 *
 * @param {Date} date
 * @param {string} timezone
 * @returns {CalendarDate}
 */
function getCalendarDateInTimeZone(date, timezone) {
  try {
    const parts = getZonedParts(date.getTime(), timezone);
    if (parts.year && parts.month && parts.day) {
      const weekday = new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).getUTCDay();
      return { year: parts.year, month: parts.month, day: parts.day, weekday };
    }
  } catch (_error) {}
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay(),
  };
}

/**
 * @param {CalendarDate} today
 * @param {number} targetWeekday
 * @param {DateDayPreference} dayFavor
 */
function getWeekdayDate(today, targetWeekday, dayFavor) {
  const currentWeekday = today.weekday;
  if (dayFavor === "past") {
    const delta = (currentWeekday - targetWeekday + 7) % 7;
    return shiftDate(today, { days: -delta });
  }
  let delta = (targetWeekday - currentWeekday + 7) % 7;
  if (delta === 0) delta = 7;
  return shiftDate(today, { days: delta });
}

/**
 * @param {{ year: number, month: number, day: number }} date
 * @param {{ days?: number, months?: number, years?: number }} delta
 */
function shiftDate(date, delta) {
  const years = delta.years || 0;
  const months = delta.months || 0;
  const days = delta.days || 0;
  const shifted = new Date(Date.UTC(date.year, date.month - 1, 1));
  shifted.setUTCFullYear(shifted.getUTCFullYear() + years);
  shifted.setUTCMonth(shifted.getUTCMonth() + months);
  shifted.setUTCDate(
    Math.min(date.day, daysInMonth(shifted.getUTCFullYear(), shifted.getUTCMonth() + 1)),
  );

  if (days) {
    shifted.setUTCDate(shifted.getUTCDate() + days);
  }

  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
  };
}

const RELATIVE_DAY_KEYS = ["today", "tomorrow", "yesterday"];
const RELATIVE_DAY_SHORTHANDS = /** @type {Record<string, number>} */ ({
  today: 0,
  tdy: 0,
  "2day": 0,
  tomorrow: 1,
  tmr: 1,
  tmrw: 1,
  tmrrw: 1,
  "2mrw": 1,
  tomrrow: 1,
  tomorow: 1,
  yesterday: -1,
  yest: -1,
  ydy: -1,
  ystrdy: -1,
  yestrday: -1,
  yesturday: -1,
});
const WEEKDAY_DIRECTION_KEYS = ["last", "past", "next", "coming"];

/**
 * @param {string} token
 * @returns {{ days: number, partial: boolean } | null}
 */
function matchRelativeDayKeyword(token) {
  if (!token) return null;
  if (Object.hasOwn(RELATIVE_DAY_SHORTHANDS, token)) {
    return { days: RELATIVE_DAY_SHORTHANDS[token] ?? 0, partial: false };
  }
  if (!/^[a-z]+$/.test(token)) return null;
  if (token.length >= 3) {
    if ("today".startsWith(token)) return { days: 0, partial: true };
    if ("tomorrow".startsWith(token)) return { days: 1, partial: true };
    if ("yesterday".startsWith(token)) return { days: -1, partial: true };
  }
  if (token.length >= 4) {
    const fuzzy = fuzzyWordMatches(token, RELATIVE_DAY_KEYS)[0];
    if (fuzzy) {
      const days = fuzzy.index === 0 ? 0 : fuzzy.index === 1 ? 1 : -1;
      return { days, partial: true };
    }
  }
  return null;
}

/**
 * @param {string} token
 * @returns {"past" | "future" | null}
 */
function matchWeekdayDirection(token) {
  if (token === "last" || token === "past") return "past";
  if (token === "next" || token === "coming") return "future";
  if (token.length >= 4 && /^[a-z]+$/.test(token)) {
    const fuzzy = fuzzyWordMatches(token, WEEKDAY_DIRECTION_KEYS)[0];
    if (fuzzy) {
      const matched = WEEKDAY_DIRECTION_KEYS[fuzzy.index];
      if (matched === "last" || matched === "past") return "past";
      if (matched === "next" || matched === "coming") return "future";
    }
  }
  return null;
}

/**
 * @param {string[]} tokens
 * @param {Set<number>} consumedTimeIndices
 * @param {CalendarDate} today
 * @returns {ParsedDate[]}
 */
function parseRelativeDateCandidates(tokens, consumedTimeIndices, today) {
  const remainingTokens = [];

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumedTimeIndices.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (token) remainingTokens.push({ index: i, token });
  }

  if (!remainingTokens.length) return [];
  if (remainingTokens.length === 1 && remainingTokens[0]) {
    const keyword = matchRelativeDayKeyword(remainingTokens[0].token);
    if (keyword) {
      return [
        {
          ...shiftDate(today, { days: keyword.days }),
          usedIndices: new Set([remainingTokens[0].index]),
          explicitYear: true,
          explicitMonth: true,
          explicitDay: true,
          ambiguousOrder: false,
          orderPenalty: 0,
          partialMonth: keyword.partial,
          boundary: "none",
          weekday: null,
        },
      ];
    }
  }

  const joinedPhrase = remainingTokens.map((item) => item.token).join(" ");
  if (
    joinedPhrase === "day after tomorrow" ||
    joinedPhrase === "the day after tomorrow" ||
    joinedPhrase === "day before yesterday" ||
    joinedPhrase === "the day before yesterday"
  ) {
    const days = joinedPhrase.includes("after") ? 2 : -2;
    return [
      {
        ...shiftDate(today, { days }),
        usedIndices: new Set(remainingTokens.map((item) => item.index)),
        explicitYear: true,
        explicitMonth: true,
        explicitDay: true,
        ambiguousOrder: false,
        orderPenalty: 0,
        partialMonth: false,
        boundary: "none",
        weekday: null,
      },
    ];
  }

  if (remainingTokens.length === 2) {
    const [modifier, weekdayToken] = remainingTokens;
    const direction = modifier ? matchWeekdayDirection(modifier.token) : null;

    if (direction && modifier && weekdayToken) {
      return weekdayMatches(weekdayToken.token).map((weekdayItem) => {
        const candidate =
          weekdayItem.weekday === today.weekday
            ? shiftDate(today, { days: direction === "past" ? -7 : 7 })
            : getWeekdayDate(today, weekdayItem.weekday, direction);
        return {
          ...candidate,
          usedIndices: new Set([modifier.index, weekdayToken.index]),
          explicitYear: false,
          explicitMonth: false,
          explicitDay: false,
          ambiguousOrder: false,
          orderPenalty: weekdayItem.matchPenalty,
          partialMonth: weekdayItem.partial,
          boundary: "none",
          weekday: weekdayItem.weekday,
        };
      });
    }
  }

  let amount = null;
  let unit = "";

  if (remainingTokens.length === 2 && remainingTokens[1]?.token === "ago") {
    const match = remainingTokens[0]?.token.match(/^(\d+)([a-z]+)$/);
    if (match) {
      amount = Number(match[1]);
      unit = match[2] || "";
    }
  } else if (remainingTokens.length === 3 && remainingTokens[2]?.token === "ago") {
    amount = toInt(remainingTokens[0]?.token || "");
    unit = remainingTokens[1]?.token || "";
  }

  if (amount === null || Number.isNaN(amount) || amount < 0) return [];

  const delta =
    unit === "d" || unit === "day" || unit === "days"
      ? { days: -amount }
      : unit === "w" || unit === "wk" || unit === "wks" || unit === "week" || unit === "weeks"
        ? { days: -amount * 7 }
        : unit === "mo" || unit === "mos" || unit === "month" || unit === "months"
          ? { months: -amount }
          : unit === "y" || unit === "yr" || unit === "yrs" || unit === "year" || unit === "years"
            ? { years: -amount }
            : null;

  if (!delta) return [];

  return [
    {
      ...shiftDate(today, delta),
      usedIndices: new Set(remainingTokens.map((item) => item.index)),
      explicitYear: true,
      explicitMonth: true,
      explicitDay: true,
      ambiguousOrder: false,
      orderPenalty: 0,
      partialMonth: false,
      boundary: "none",
      weekday: null,
    },
  ];
}

/**
 * @param {ParsedDate[]} list
 * @param {number} year
 * @param {number} month
 * @param {number} day
 * @param {Set<number>} usedIndices
 * @param {boolean} explicitYear
 * @param {boolean} explicitMonth
 * @param {boolean} explicitDay
 * @param {boolean} ambiguousOrder
 * @param {number} orderPenalty
 * @param {boolean} partialMonth
 * @param {InferredBoundary} boundary
 * @param {number | null} [weekday]
 * @param {{ sawInvalidCalendarDate: boolean }} [diagnostics]
 */
function addDateCandidate(
  list,
  year,
  month,
  day,
  usedIndices,
  explicitYear,
  explicitMonth,
  explicitDay,
  ambiguousOrder,
  orderPenalty,
  partialMonth,
  boundary,
  weekday = null,
  diagnostics = undefined,
) {
  if (!isValidDate(year, month, day)) {
    if (diagnostics) diagnostics.sawInvalidCalendarDate = true;
    return;
  }
  list.push({
    year,
    month,
    day,
    usedIndices,
    explicitYear,
    explicitMonth,
    explicitDay,
    ambiguousOrder,
    orderPenalty,
    partialMonth,
    boundary,
    weekday,
  });
}

/**
 * @param {string[]} tokens
 * @param {Set<number>} consumedTimeIndices
 * @param {CalendarDate} today
 * @param {DateOrder} resolvedOrder
 * @param {DateBoundaryPreference} timeFavor
 * @param {DateDayPreference} dayFavor
 * @param {{ sawInvalidCalendarDate: boolean }} [diagnostics]
 * @returns {ParsedDate[]}
 */
function parseDateCandidates(
  tokens,
  consumedTimeIndices,
  today,
  resolvedOrder,
  timeFavor,
  dayFavor,
  diagnostics = undefined,
) {
  const relativeCandidates = parseRelativeDateCandidates(tokens, consumedTimeIndices, today);
  if (relativeCandidates.length) return relativeCandidates;

  /** @type {ParsedDate[]} */
  const out = [];
  /**
   * @param {number} year
   * @param {number} month
   * @param {number} day
   * @param {Set<number>} usedIndices
   * @param {boolean} explicitYear
   * @param {boolean} explicitMonth
   * @param {boolean} explicitDay
   * @param {boolean} ambiguousOrder
   * @param {number} orderPenalty
   * @param {boolean} partialMonth
   * @param {InferredBoundary} boundary
   * @param {number | null} [weekday]
   */
  const pushCandidate = (
    year,
    month,
    day,
    usedIndices,
    explicitYear,
    explicitMonth,
    explicitDay,
    ambiguousOrder,
    orderPenalty,
    partialMonth,
    boundary,
    weekday = null,
  ) => {
    addDateCandidate(
      out,
      year,
      month,
      day,
      usedIndices,
      explicitYear,
      explicitMonth,
      explicitDay,
      ambiguousOrder,
      orderPenalty,
      partialMonth,
      boundary,
      weekday,
      diagnostics,
    );
  };
  /** @type {Array<{ index: number, a: number, b: number, c: number | null }>} */
  const separated = [];
  /** @type {Array<{ index: number, months: Array<{ month: number, partial: boolean, matchPenalty: number }> }>} */
  const monthWordTokens = [];
  /** @type {Array<{ index: number, value: number, length: number }>} */
  const numericTokens = [];
  /** @type {Array<{ index: number, value: number }>} */
  const dayTokens = [];
  /** @type {Array<{ index: number, weekdays: Array<{ weekday: number, partial: boolean, matchPenalty: number }> }>} */
  const weekdayTokens = [];

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumedTimeIndices.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (!token) continue;
    const separatedMatch = token.match(/^(\d{1,4})[\/.-](\d{1,2})(?:[\/.-](\d{1,4}))?$/);
    if (separatedMatch) {
      separated.push({
        index: i,
        a: Number(separatedMatch[1]),
        b: Number(separatedMatch[2]),
        c: separatedMatch[3] ? Number(separatedMatch[3]) : null,
      });
      continue;
    }
    const months = monthMatches(token);
    if (months.length) {
      monthWordTokens.push({ index: i, months });
    }
    const weekdays = weekdayMatches(token);
    if (weekdays.length) {
      weekdayTokens.push({ index: i, weekdays });
    }
    if (months.length || weekdays.length) {
      continue;
    }
    const day = toDayNumber(token);
    if (day !== null) dayTokens.push({ index: i, value: day });
    const numeric = toInt(token);
    if (numeric !== null) numericTokens.push({ index: i, value: numeric, length: token.length });
  }

  for (const item of separated) {
    const { a, b, c, index } = item;
    if (c !== null) {
      if (a >= 1000 && a <= 9999) {
        pushCandidate(a, b, c, new Set([index]), true, true, true, false, 0, false, "none");
        continue;
      }
      const normalizedYear = normalizeYear(c, today.year);
      if (normalizedYear !== null) {
        const pairs = getPairMonthDay(a, b, resolvedOrder);
        for (const pair of pairs) {
          pushCandidate(
            normalizedYear,
            pair.month,
            pair.day,
            new Set([index]),
            true,
            true,
            true,
            pair.ambiguousOrder,
            pair.orderPenalty,
            false,
            "none",
          );
        }
      }
      continue;
    }
    if (a >= 1000 && a <= 9999 && b >= 1 && b <= 12) {
      const day = timeFavor === "end" ? daysInMonth(a, b) : 1;
      pushCandidate(
        a,
        b,
        day,
        new Set([index]),
        true,
        true,
        false,
        false,
        0,
        false,
        timeFavor === "end" ? "endOfMonth" : "startOfMonth",
      );
      continue;
    }
    const pairs = getPairMonthDay(a, b, resolvedOrder);
    for (const pair of pairs) {
      pushCandidate(
        today.year,
        pair.month,
        pair.day,
        new Set([index]),
        false,
        true,
        true,
        pair.ambiguousOrder,
        pair.orderPenalty,
        false,
        "none",
      );
    }
  }

  const dayNumbers = dayTokens;
  const yearNumbers = numericTokens
    .filter((token) => token.value >= 1000 && token.value <= 9999)
    .map((token) => ({ index: token.index, value: token.value, isShort: false }));
  const shortYearNumbers = numericTokens
    .filter((token) => token.length === 2 && token.value >= 0 && token.value <= 99)
    .map((token) => ({
      index: token.index,
      value: normalizeYear(token.value, today.year) ?? 2000 + token.value,
      isShort: true,
    }));
  const candidateYearNumbers = [...yearNumbers, ...shortYearNumbers];
  if (monthWordTokens.length && dayNumbers.length) {
    for (const monthToken of monthWordTokens) {
      for (const monthItem of monthToken.months) {
        for (const dayToken of dayNumbers) {
          const years = candidateYearNumbers.filter((token) => token.index !== dayToken.index);
          if (years.length) {
            for (const yearToken of years) {
              let positionPenalty = 0;
              if (yearToken.isShort) {
                if (monthToken.index < yearToken.index && yearToken.index < dayToken.index) {
                  positionPenalty = 2;
                } else if (yearToken.index < dayToken.index) {
                  positionPenalty = resolvedOrder === "YMD" ? 0 : 1;
                } else if (resolvedOrder === "YMD" && dayToken.index < yearToken.index) {
                  positionPenalty = 1;
                }
              }
              pushCandidate(
                yearToken.value,
                monthItem.month,
                dayToken.value,
                new Set([monthToken.index, dayToken.index, yearToken.index]),
                true,
                true,
                true,
                false,
                monthItem.matchPenalty + positionPenalty,
                monthItem.partial,
                "none",
              );
            }
            continue;
          }
          pushCandidate(
            today.year,
            monthItem.month,
            dayToken.value,
            new Set([monthToken.index, dayToken.index]),
            false,
            true,
            true,
            false,
            monthItem.matchPenalty,
            monthItem.partial,
            "none",
          );
        }
      }
    }
  } else if (diagnostics && monthWordTokens.length && !dayNumbers.length) {
    const hasZero = numericTokens.some((token) => token.value === 0);
    const hasOutOfRangeDayWithYear =
      yearNumbers.length > 0 &&
      numericTokens.some((token) => token.value >= 32 && token.value < 1000);
    if (hasZero || hasOutOfRangeDayWithYear) {
      diagnostics.sawInvalidCalendarDate = true;
    }
  }

  if (!monthWordTokens.length && !separated.length) {
    const yearOnly = yearNumbers.length === 1 ? yearNumbers[0] : null;
    if (yearOnly && dayNumbers.length === 0 && numericTokens.length === 1) {
      const boundaryDate = buildYearOnlyDate(timeFavor);
      pushCandidate(
        yearOnly.value,
        boundaryDate.month,
        boundaryDate.day,
        new Set([yearOnly.index]),
        true,
        false,
        false,
        false,
        0,
        false,
        boundaryDate.boundary,
      );
    }

    const nonYear = numericTokens.filter((token) => token.value < 1000);
    if (nonYear.length >= 2) {
      const first = nonYear[0];
      const second = nonYear[1];
      const firstYear =
        yearNumbers[0] ||
        (nonYear.length >= 3
          ? shortYearNumbers.find(
              (token) => token.index !== first?.index && token.index !== second?.index,
            ) || null
          : null);
      if (first && second) {
        const inferredYear = firstYear ? firstYear.value : today.year;
        const pairs = getPairMonthDay(first.value, second.value, resolvedOrder);
        for (const pair of pairs) {
          pushCandidate(
            inferredYear,
            pair.month,
            pair.day,
            new Set([first.index, second.index, ...(firstYear ? [firstYear.index] : [])]),
            Boolean(firstYear),
            true,
            true,
            pair.ambiguousOrder,
            pair.orderPenalty,
            false,
            "none",
          );
        }
      }
    }

    if (dayNumbers.length) {
      const firstDay = dayNumbers[0];
      const firstYear = yearNumbers[0] || null;
      if (firstDay) {
        pushCandidate(
          firstYear ? firstYear.value : today.year,
          today.month,
          firstDay.value,
          new Set([firstDay.index, ...(firstYear ? [firstYear.index] : [])]),
          Boolean(firstYear),
          false,
          true,
          false,
          0,
          false,
          "none",
        );
      }
    }
  }

  if (!separated.length && !numericTokens.length && !dayNumbers.length && weekdayTokens.length) {
    const currentWeekday = today.weekday;
    for (const weekdayToken of weekdayTokens) {
      for (const weekdayItem of weekdayToken.weekdays) {
        const pastDate = getWeekdayDate(today, weekdayItem.weekday, "past");
        const upcomingDate = getWeekdayDate(today, weekdayItem.weekday, "future");
        const candidates =
          weekdayItem.weekday === currentWeekday
            ? dayFavor === "future"
              ? [upcomingDate, today, shiftDate(today, { days: -7 })]
              : [shiftDate(today, { days: -7 }), today, upcomingDate]
            : dayFavor === "future"
              ? [upcomingDate, pastDate]
              : [pastDate, upcomingDate];
        for (let orderPenalty = 0; orderPenalty < candidates.length; orderPenalty += 1) {
          const candidate = candidates[orderPenalty];
          if (!candidate) continue;
          pushCandidate(
            candidate.year,
            candidate.month,
            candidate.day,
            new Set([weekdayToken.index]),
            false,
            false,
            false,
            false,
            orderPenalty + weekdayItem.matchPenalty,
            weekdayItem.partial,
            "none",
            weekdayItem.weekday,
          );
        }
      }
    }
  }

  if (diagnostics && separated.length > 0 && out.length === 0) {
    diagnostics.sawInvalidCalendarDate = true;
  }

  return out;
}

/**
 * @param {ParsedDate} candidate
 * @param {boolean} explicitTime
 * @param {boolean} assumedMeridiem
 * @param {number} ignoredTokenCount
 * @param {DateParserMode} mode
 */
function scoreCandidate(candidate, explicitTime, assumedMeridiem, ignoredTokenCount, mode) {
  let score = 100;
  score += candidate.explicitYear ? 9 : -9;
  score += candidate.explicitMonth ? 8 : -8;
  score += candidate.explicitDay ? 8 : -8;
  if (explicitTime) score += 12;
  if (mode === "datetime" && !explicitTime) score -= 4;
  if (candidate.ambiguousOrder) score -= 3;
  score -= candidate.orderPenalty * 2;
  if (candidate.partialMonth) score -= 2;
  if (assumedMeridiem) score -= 2;
  if (candidate.boundary !== "none") score -= 2;
  score -= ignoredTokenCount * 2;
  return score;
}

/**
 * @param {number} hour
 * @param {number} minute
 * @param {number} second
 * @param {number} millisecond
 * @param {boolean} includeSeconds
 * @param {boolean} includeMilliseconds
 */
function toTimeLabel(hour, minute, second, millisecond, includeSeconds, includeMilliseconds) {
  const meridiem = hour >= 12 ? "PM" : "AM";
  const clockHour = hour % 12 || 12;
  let text = `${clockHour}:${pad(minute)} ${meridiem}`;
  if (includeSeconds) text = `${clockHour}:${pad(minute)}:${pad(second)} ${meridiem}`;
  if (includeMilliseconds)
    text = `${clockHour}:${pad(minute)}:${pad(second)}.${pad(millisecond, 3)} ${meridiem}`;
  return text;
}

/**
 * @param {number} year
 * @param {number} month
 * @param {number} day
 */
function toDateLabel(year, month, day) {
  const monthName = MONTH_SHORT[month - 1] || MONTH_SHORT[0];
  return `${monthName} ${day}, ${year}`;
}

/**
 * @param {ParsedDate} parsedDate
 * @param {CalendarDate} today
 */
function toParsedDateLabel(parsedDate, today) {
  const base = toDateLabel(parsedDate.year, parsedDate.month, parsedDate.day);
  if (parsedDate.weekday == null) return base;
  const weekday = WEEKDAY_LABELS[parsedDate.weekday];
  const todayUTC = Date.UTC(today.year, today.month - 1, today.day);
  const candidateUTC = Date.UTC(parsedDate.year, parsedDate.month - 1, parsedDate.day);
  const prefix = candidateUTC < todayUTC ? "Past" : candidateUTC > todayUTC ? "Upcoming" : "Today";
  return `${prefix} ${weekday}, ${base}`;
}

/**
 * @param {number} year
 * @param {number} month
 * @param {number} day
 */
function toDateValue(year, month, day) {
  return `${year}-${pad(month)}-${pad(day)}`;
}

/**
 * @param {string} timezone
 */
function getTimeZoneFormatter(timezone) {
  const cached = timeZoneFormatterCache.get(timezone);
  if (cached) return cached;
  // Keep locale fixed and parse numeric parts by type only, so we avoid
  // locale-driven day/month order differences while computing zoned parts.
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    calendar: "iso8601",
    numberingSystem: "latn",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  timeZoneFormatterCache.set(timezone, formatter);
  return formatter;
}

/**
 * @param {number} epochMs
 * @param {string} timezone
 */
function getZonedParts(epochMs, timezone) {
  const formatter = getTimeZoneFormatter(timezone);
  /** @type {{ year?: number, month?: number, day?: number, hour?: number, minute?: number, second?: number }} */
  const parts = {};
  for (const part of formatter.formatToParts(new Date(epochMs))) {
    if (part.type === "year") parts.year = Number(part.value);
    else if (part.type === "month") parts.month = Number(part.value);
    else if (part.type === "day") parts.day = Number(part.value);
    else if (part.type === "hour") parts.hour = Number(part.value);
    else if (part.type === "minute") parts.minute = Number(part.value);
    else if (part.type === "second") parts.second = Number(part.value);
  }
  return {
    year: parts.year || 0,
    month: parts.month || 0,
    day: parts.day || 0,
    hour: parts.hour || 0,
    minute: parts.minute || 0,
    second: parts.second || 0,
  };
}

/**
 * @param {number} epochMs
 * @param {string} timezone
 */
function getOffsetMs(epochMs, timezone) {
  const baseMs = Math.trunc(epochMs / 1000) * 1000;
  const parts = getZonedParts(baseMs, timezone);
  const asUTC = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  return asUTC - baseMs;
}

/**
 * @param {number} year
 * @param {number} month
 * @param {number} day
 * @param {number} hour
 * @param {number} minute
 * @param {number} second
 * @param {number} millisecond
 * @param {string} timezone
 */
function zonedDateTimeToUTCISOString(
  year,
  month,
  day,
  hour,
  minute,
  second,
  millisecond,
  timezone,
) {
  const desiredLocalAsUTC = Date.UTC(year, month - 1, day, hour, minute, second, 0);
  let guess = desiredLocalAsUTC;
  for (let i = 0; i < 3; i += 1) {
    const next = desiredLocalAsUTC - getOffsetMs(guess, timezone);
    if (next === guess) break;
    guess = next;
  }
  const finalEpoch = guess + millisecond;
  const resolved = getZonedParts(finalEpoch, timezone);
  const isExact =
    resolved.year === year &&
    resolved.month === month &&
    resolved.day === day &&
    resolved.hour === hour &&
    resolved.minute === minute &&
    resolved.second === second;
  if (!isExact) return null;
  return new Date(finalEpoch).toISOString();
}

/**
 * Resolve a local wall-clock time in an IANA timezone to a UTC ISO string.
 * Detects DST spring-forward gaps using Intl.DateTimeFormat:
 * - When `allowGapShift` is false (explicit times), returns `{ iso: null, dstGap: true }`.
 * - When `allowGapShift` is true (inferred day/month/year boundaries), shifts forward by the gap
 *   duration so midnight-DST zones (e.g. America/Havana, Asia/Beirut) still resolve cleanly.
 *
 * @param {number} year
 * @param {number} month
 * @param {number} day
 * @param {number} hour
 * @param {number} minute
 * @param {number} second
 * @param {number} millisecond
 * @param {string} timezone
 * @param {{ allowGapShift?: boolean }} [options]
 * @returns {{
 *   iso: string | null,
 *   dstGap: boolean,
 *   shifted: boolean,
 *   parts: { year: number, month: number, day: number, hour: number, minute: number, second: number, millisecond: number } | null
 * }}
 */
function resolveZonedDateTime(
  year,
  month,
  day,
  hour,
  minute,
  second,
  millisecond,
  timezone,
  options = {},
) {
  const allowGapShift = Boolean(options.allowGapShift);
  try {
    const exactIso = zonedDateTimeToUTCISOString(
      year,
      month,
      day,
      hour,
      minute,
      second,
      millisecond,
      timezone,
    );
    if (exactIso) {
      return {
        iso: exactIso,
        dstGap: false,
        shifted: false,
        parts: { year, month, day, hour, minute, second, millisecond },
      };
    }
    if (!allowGapShift) {
      return { iso: null, dstGap: true, shifted: false, parts: null };
    }
    const desiredLocalAsUTC = Date.UTC(year, month - 1, day, hour, minute, second, 0);
    const offsetBefore = getOffsetMs(desiredLocalAsUTC - 6 * 3600 * 1000, timezone);
    const shiftedEpoch = desiredLocalAsUTC - offsetBefore + millisecond;
    const resolved = getZonedParts(shiftedEpoch, timezone);
    return {
      iso: new Date(shiftedEpoch).toISOString(),
      dstGap: false,
      shifted: true,
      parts: {
        year: resolved.year,
        month: resolved.month,
        day: resolved.day,
        hour: resolved.hour,
        minute: resolved.minute,
        second: resolved.second,
        millisecond,
      },
    };
  } catch (_error) {
    return {
      iso: new Date(
        Date.UTC(year, month - 1, day, hour, minute, second, millisecond),
      ).toISOString(),
      dstGap: false,
      shifted: false,
      parts: { year, month, day, hour, minute, second, millisecond },
    };
  }
}

/**
 * @param {string | undefined} value
 * @param {DateParserMode} mode
 * @returns {number | null}
 */
function toComparableValue(value, mode) {
  if (!value) return null;
  if (mode === "date") {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (!isValidDate(year, month, day)) return null;
    return Date.UTC(year, month - 1, day);
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.getTime();
}

/**
 * @param {DateSuggestion} suggestion
 * @returns {number}
 */
function suggestionComparableValue(suggestion) {
  return suggestion.mode === "date"
    ? Date.UTC(suggestion.year, suggestion.month - 1, suggestion.day)
    : new Date(suggestion.value).getTime();
}

/**
 * @param {DateSuggestion} suggestion
 * @param {number | null} minComparable
 * @param {number | null} maxComparable
 * @param {DateBounds} bounds
 */
function isWithinBounds(suggestion, minComparable, maxComparable, bounds) {
  const value = suggestionComparableValue(suggestion);
  if (Number.isNaN(value)) return false;
  if (minComparable !== null) {
    if (bounds === "exclusive" ? value <= minComparable : value < minComparable) return false;
  }
  if (maxComparable !== null) {
    if (bounds === "exclusive" ? value >= maxComparable : value > maxComparable) return false;
  }
  return true;
}

/**
 * @param {DateParserMode} mode
 * @param {DateBoundaryPreference} timeFavor
 * @param {string} timezone
 * @param {Date} defaultDate
 * @returns {DateSuggestion}
 */
function buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate) {
  const { year, month, day } = getCalendarDateInTimeZone(defaultDate, timezone);
  if (mode === "date") {
    return {
      label: toDateLabel(year, month, day),
      value: toDateValue(year, month, day),
      score: -1000,
      timezone,
      mode,
      inferredBoundary: "none",
      inferredYear: true,
      inferredMonth: true,
      inferredDay: true,
      inferredTime: true,
      year,
      month,
      day,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0,
    };
  }
  const isEnd = timeFavor === "end";
  const hour = isEnd ? 23 : 0;
  const minute = isEnd ? 59 : 0;
  const second = isEnd ? 59 : 0;
  const millisecond = isEnd ? 999 : 0;
  const inferredBoundary = isEnd ? "endOfDay" : "startOfDay";
  const resolved = resolveZonedDateTime(
    year,
    month,
    day,
    hour,
    minute,
    second,
    millisecond,
    timezone,
    { allowGapShift: true },
  );
  const parts = resolved.parts || { year, month, day, hour, minute, second, millisecond };
  return {
    label: `${toDateLabel(year, month, day)} - ${isEnd ? "end of day" : "start of day"} (${timezone})`,
    value:
      resolved.iso ||
      new Date(Date.UTC(year, month - 1, day, hour, minute, second, millisecond)).toISOString(),
    score: -1000,
    timezone,
    mode,
    inferredBoundary,
    inferredYear: true,
    inferredMonth: true,
    inferredDay: true,
    inferredTime: true,
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
    millisecond: parts.millisecond,
  };
}

/**
 * @param {DateParserOptions} [options]
 * @returns {ResolvedDateParserOptions}
 */
function resolveParserOptions(options = {}) {
  const mode = options.mode || "date";
  const timeFavor = options.timeFavor === "end" ? "end" : "start";
  const dayFavor = options.dayFavor === "future" ? "future" : "past";
  const now = options.now || new Date();
  const defaultDate = options.defaultDate || now;
  const includeDefaultOption = options.includeDefaultOption !== false;
  const timezone = options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const resolvedOrder = resolveDateOrder(options.dateOrder || "DMY", options.locale);
  const allowSeconds = Boolean(options.allowSeconds);
  const allowMilliseconds = Boolean(options.allowMilliseconds);
  const bounds = options.bounds === "exclusive" ? "exclusive" : "inclusive";
  const minComparable = toComparableValue(options.minValue, mode);
  const maxComparable = toComparableValue(options.maxValue, mode);
  const maxOptions = Math.max(1, options.maxOptions || 10);

  return {
    mode,
    timeFavor,
    dayFavor,
    now,
    defaultDate,
    includeDefaultOption,
    timezone,
    resolvedOrder,
    allowSeconds,
    allowMilliseconds,
    bounds,
    minComparable,
    maxComparable,
    maxOptions,
  };
}

/**
 * Validate an IANA timezone name (case-insensitive) and return its canonical name.
 * @param {string} rawTz
 * @param {string} fallbackTimezone
 * @returns {string | null}
 */
function resolveCanonicalTimeZone(rawTz, fallbackTimezone) {
  if (!rawTz) return null;
  if (rawTz.toLowerCase() === fallbackTimezone.toLowerCase()) return fallbackTimezone;
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: rawTz }).resolvedOptions().timeZone;
  } catch (_error) {
    return null;
  }
}

/**
 * Extract display-label hints (explicit boundary phrases like "end of day" and
 * trailing parenthesized timezone like "(Asia/Dubai)") so emitted labels round-trip cleanly.
 *
 * @param {string[]} tokens
 * @param {string} defaultTimezone
 * @returns {{
 *   consumedIndices: Set<number>,
 *   explicitBoundary: InferredBoundary | null,
 *   sourceTimezone: string,
 * }}
 */
function extractExplicitDisplayHints(tokens, defaultTimezone) {
  const consumedIndices = new Set();
  /** @type {InferredBoundary | null} */
  let explicitBoundary = null;
  let sourceTimezone = defaultTimezone;

  if (tokens.length > 0) {
    const lastIndex = tokens.length - 1;
    const lastToken = tokens[lastIndex] || "";
    const tzMatch = lastToken.match(/^\(([^()]+)\)$/);
    if (tzMatch?.[1]) {
      const canonical = resolveCanonicalTimeZone(tzMatch[1], defaultTimezone);
      if (canonical) {
        sourceTimezone = canonical;
        consumedIndices.add(lastIndex);
      }
    }
  }

  for (let i = 0; i < tokens.length; i += 1) {
    if (consumedIndices.has(i)) continue;
    const token = normalizeToken(tokens[i] || "");
    if (token === "eod") {
      explicitBoundary = "endOfDay";
      consumedIndices.add(i);
      if (i > 0 && tokens[i - 1] === "-") consumedIndices.add(i - 1);
      break;
    }
    if (token === "sod") {
      explicitBoundary = "startOfDay";
      consumedIndices.add(i);
      if (i > 0 && tokens[i - 1] === "-") consumedIndices.add(i - 1);
      break;
    }
    if (i + 2 >= tokens.length) continue;
    if (consumedIndices.has(i + 1) || consumedIndices.has(i + 2)) {
      continue;
    }
    const first = token;
    const second = normalizeToken(tokens[i + 1] || "");
    const third = normalizeToken(tokens[i + 2] || "");
    if (second !== "of") continue;
    if (first === "start" && third === "day") explicitBoundary = "startOfDay";
    else if (first === "end" && third === "day") explicitBoundary = "endOfDay";
    else if (first === "start" && third === "month") explicitBoundary = "startOfMonth";
    else if (first === "end" && third === "month") explicitBoundary = "endOfMonth";
    else if (first === "start" && third === "year") explicitBoundary = "startOfYear";
    else if (first === "end" && third === "year") explicitBoundary = "endOfYear";
    else continue;

    consumedIndices.add(i);
    consumedIndices.add(i + 1);
    consumedIndices.add(i + 2);
    if (i > 0 && tokens[i - 1] === "-") consumedIndices.add(i - 1);
    break;
  }

  return { consumedIndices, explicitBoundary, sourceTimezone };
}

/**
 * Parse an ISO 8601 datetime timestamp directly (e.g. "2026-03-25T14:30:00.000Z").
 *
 * @param {string} normalizedInput
 * @param {ResolvedDateParserOptions} options
 * @returns {{ matched: boolean, suggestion: DateSuggestion | null, invalidDetail: InvalidDateDetail }}
 */
function parseISODateTimeSuggestion(normalizedInput, options) {
  const match = normalizedInput.match(
    /^(\d{4})-(\d{2})-(\d{2})t(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(z|[+-]\d{2}:?\d{2})?$/,
  );
  if (!match) return { matched: false, suggestion: null, invalidDetail: null };

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = match[6] ? Number(match[6]) : 0;
  const millisecond = match[7] ? Number(match[7].padEnd(3, "0").slice(0, 3)) : 0;
  const offsetRaw = match[8] || null;

  if (!isValidDate(year, month, day)) {
    return { matched: true, suggestion: null, invalidDetail: "invalid_date" };
  }
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59) {
    return { matched: true, suggestion: null, invalidDetail: null };
  }

  const { mode, timezone, allowSeconds, allowMilliseconds, minComparable, maxComparable, bounds } =
    options;
  const hasInvertedBounds =
    minComparable !== null &&
    maxComparable !== null &&
    (bounds === "exclusive" ? minComparable >= maxComparable : minComparable > maxComparable);

  /** @type {DateSuggestion} */
  let suggestion;

  if (offsetRaw) {
    let offsetMs = 0;
    if (offsetRaw !== "z") {
      const sign = offsetRaw[0] === "-" ? -1 : 1;
      const digits = offsetRaw.slice(1).replace(":", "");
      const offsetHours = Number(digits.slice(0, 2));
      const offsetMinutes = Number(digits.slice(2, 4));
      if (offsetHours > 23 || offsetMinutes > 59) {
        return { matched: true, suggestion: null, invalidDetail: null };
      }
      offsetMs = sign * (offsetHours * 60 + offsetMinutes) * 60 * 1000;
    }
    const epochMs = Date.UTC(year, month - 1, day, hour, minute, second, millisecond) - offsetMs;
    const zoned = getZonedParts(epochMs, timezone);
    const ms = new Date(epochMs).getUTCMilliseconds();

    if (mode === "date") {
      suggestion = {
        label: toDateLabel(zoned.year, zoned.month, zoned.day),
        value: toDateValue(zoned.year, zoned.month, zoned.day),
        score: 140,
        timezone,
        mode,
        inferredBoundary: "none",
        inferredYear: false,
        inferredMonth: false,
        inferredDay: false,
        inferredTime: true,
        year: zoned.year,
        month: zoned.month,
        day: zoned.day,
        hour: 0,
        minute: 0,
        second: 0,
        millisecond: 0,
      };
    } else {
      const includeSeconds =
        (allowSeconds || allowMilliseconds) && (zoned.second !== 0 || ms !== 0);
      const includeMs = allowMilliseconds && ms !== 0;
      suggestion = {
        label: `${toDateLabel(zoned.year, zoned.month, zoned.day)} - ${toTimeLabel(
          zoned.hour,
          zoned.minute,
          zoned.second,
          ms,
          includeSeconds,
          includeMs,
        )} (${timezone})`,
        value: new Date(epochMs).toISOString(),
        score: 140,
        timezone,
        mode,
        inferredBoundary: "none",
        inferredYear: false,
        inferredMonth: false,
        inferredDay: false,
        inferredTime: false,
        year: zoned.year,
        month: zoned.month,
        day: zoned.day,
        hour: zoned.hour,
        minute: zoned.minute,
        second: zoned.second,
        millisecond: ms,
      };
    }
  } else if (mode === "date") {
    suggestion = {
      label: toDateLabel(year, month, day),
      value: toDateValue(year, month, day),
      score: 140,
      timezone,
      mode,
      inferredBoundary: "none",
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: true,
      year,
      month,
      day,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0,
    };
  } else {
    const resolved = resolveZonedDateTime(
      year,
      month,
      day,
      hour,
      minute,
      second,
      millisecond,
      timezone,
      { allowGapShift: false },
    );
    if (!resolved.iso) {
      return { matched: true, suggestion: null, invalidDetail: resolved.dstGap ? "dst_gap" : null };
    }
    const includeSeconds =
      (allowSeconds || allowMilliseconds) && (second !== 0 || millisecond !== 0);
    const includeMs = allowMilliseconds && millisecond !== 0;
    suggestion = {
      label: `${toDateLabel(year, month, day)} - ${toTimeLabel(
        hour,
        minute,
        second,
        millisecond,
        includeSeconds,
        includeMs,
      )} (${timezone})`,
      value: resolved.iso,
      score: 140,
      timezone,
      mode,
      inferredBoundary: "none",
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: false,
      year,
      month,
      day,
      hour,
      minute,
      second,
      millisecond,
    };
  }

  const inBounds =
    !hasInvertedBounds && isWithinBounds(suggestion, minComparable, maxComparable, bounds);
  return {
    matched: true,
    suggestion: inBounds ? suggestion : null,
    invalidDetail: inBounds ? null : "out_of_bounds",
  };
}

/**
 * @param {string} input
 * @param {ResolvedDateParserOptions} options
 * @returns {{
 *   suggestions: DateSuggestion[],
 *   invalidDetail: InvalidDateDetail,
 *   invalidTimezone: string | null,
 * }}
 */
function parsePointInput(input, options) {
  const normalizedInput = normalizeInput(input || "");
  const {
    mode,
    timeFavor,
    dayFavor,
    now,
    defaultDate,
    includeDefaultOption,
    timezone,
    resolvedOrder,
    allowSeconds,
    allowMilliseconds,
    bounds,
    minComparable,
    maxComparable,
    maxOptions,
  } = options;

  const hasInvertedBounds =
    minComparable !== null &&
    maxComparable !== null &&
    (bounds === "exclusive" ? minComparable >= maxComparable : minComparable > maxComparable);

  if (!normalizedInput) {
    if (!includeDefaultOption || hasInvertedBounds) {
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    }
    const defaultSuggestion = buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate);
    return {
      suggestions: isWithinBounds(defaultSuggestion, minComparable, maxComparable, bounds)
        ? [defaultSuggestion]
        : [],
      invalidDetail: null,
      invalidTimezone: null,
    };
  }

  const isoResult = parseISODateTimeSuggestion(normalizedInput, options);
  if (isoResult.matched) {
    return {
      suggestions: isoResult.suggestion ? [isoResult.suggestion] : [],
      invalidDetail: isoResult.invalidDetail,
      invalidTimezone: isoResult.invalidDetail === "dst_gap" ? timezone : null,
    };
  }

  const tokens = normalizedInput.split(" ").filter(Boolean);
  const {
    consumedIndices: hintIndices,
    explicitBoundary,
    sourceTimezone,
  } = extractExplicitDisplayHints(tokens, timezone);
  const effectiveTimeFavor =
    explicitBoundary === "endOfDay" ||
    explicitBoundary === "endOfMonth" ||
    explicitBoundary === "endOfYear"
      ? "end"
      : explicitBoundary === "startOfDay" ||
          explicitBoundary === "startOfMonth" ||
          explicitBoundary === "startOfYear"
        ? "start"
        : timeFavor;
  const timeCandidates = parseTimeCandidates(tokens, allowSeconds, allowMilliseconds);
  const consumedIndices = new Set(hintIndices);

  for (const time of timeCandidates) {
    for (const index of time.usedIndices) {
      consumedIndices.add(index);
      if (index > 0 && tokens[index - 1] === "-") consumedIndices.add(index - 1);
    }
  }

  const today = getCalendarDateInTimeZone(now, timezone);
  const diagnostics = { sawInvalidCalendarDate: false };

  let dateCandidates = parseDateCandidates(
    tokens,
    consumedIndices,
    today,
    resolvedOrder,
    effectiveTimeFavor,
    dayFavor,
    diagnostics,
  );

  if (
    !dateCandidates.length &&
    mode === "datetime" &&
    (timeCandidates.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")
  ) {
    dateCandidates = [
      {
        year: today.year,
        month: today.month,
        day: today.day,
        usedIndices: new Set(),
        explicitYear: false,
        explicitMonth: false,
        explicitDay: false,
        ambiguousOrder: false,
        orderPenalty: 0,
        partialMonth: false,
        boundary: "none",
        weekday: null,
      },
    ];
  }
  if (!dateCandidates.length) {
    return {
      suggestions: [],
      invalidDetail: diagnostics.sawInvalidCalendarDate ? "invalid_date" : null,
      invalidTimezone: null,
    };
  }

  /** @type {DateSuggestion[]} */
  const suggestions = [];
  const seen = new Set();
  let sawDstGap = false;

  for (const dateCandidate of dateCandidates) {
    if (mode === "date") {
      const usedIndices = new Set([...dateCandidate.usedIndices, ...hintIndices]);
      const ignoredTokenCount = Math.max(0, tokens.length - usedIndices.size);
      const score = scoreCandidate(dateCandidate, false, false, ignoredTokenCount, mode);
      const value = toDateValue(dateCandidate.year, dateCandidate.month, dateCandidate.day);
      if (seen.has(value)) continue;
      seen.add(value);
      suggestions.push({
        label: toParsedDateLabel(dateCandidate, today),
        value,
        score,
        timezone,
        mode,
        inferredBoundary: "none",
        inferredYear: !dateCandidate.explicitYear,
        inferredMonth: !dateCandidate.explicitMonth,
        inferredDay: !dateCandidate.explicitDay,
        inferredTime: true,
        year: dateCandidate.year,
        month: dateCandidate.month,
        day: dateCandidate.day,
        hour: 0,
        minute: 0,
        second: 0,
        millisecond: 0,
      });
      continue;
    }

    if (timeCandidates.length) {
      for (const timeCandidate of timeCandidates) {
        const usedIndices = new Set([
          ...dateCandidate.usedIndices,
          ...timeCandidate.usedIndices,
          ...hintIndices,
        ]);
        for (const index of timeCandidate.usedIndices) {
          if (index > 0 && tokens[index - 1] === "-") usedIndices.add(index - 1);
        }
        const ignoredTokenCount = Math.max(0, tokens.length - usedIndices.size);
        const score = scoreCandidate(
          dateCandidate,
          true,
          timeCandidate.assumedMeridiem,
          ignoredTokenCount,
          mode,
        );
        const resolved = resolveZonedDateTime(
          dateCandidate.year,
          dateCandidate.month,
          dateCandidate.day,
          timeCandidate.hour,
          timeCandidate.minute,
          timeCandidate.second,
          timeCandidate.millisecond,
          sourceTimezone,
          { allowGapShift: false },
        );
        if (!resolved.iso) {
          if (resolved.dstGap) sawDstGap = true;
          continue;
        }
        const value = resolved.iso;
        if (seen.has(value)) continue;
        seen.add(value);

        let displayYear = dateCandidate.year;
        let displayMonth = dateCandidate.month;
        let displayDay = dateCandidate.day;
        let displayHour = timeCandidate.hour;
        let displayMinute = timeCandidate.minute;
        let displaySecond = timeCandidate.second;
        let displayMillisecond = timeCandidate.millisecond;
        let displayDateLabel = toParsedDateLabel(dateCandidate, today);

        if (sourceTimezone !== timezone) {
          const epochMs = Date.parse(value);
          if (!Number.isNaN(epochMs)) {
            const zoned = getZonedParts(epochMs, timezone);
            displayYear = zoned.year;
            displayMonth = zoned.month;
            displayDay = zoned.day;
            displayHour = zoned.hour;
            displayMinute = zoned.minute;
            displaySecond = zoned.second;
            displayMillisecond = new Date(epochMs).getUTCMilliseconds();
            displayDateLabel = toDateLabel(displayYear, displayMonth, displayDay);
          }
        }

        const label = `${displayDateLabel} - ${toTimeLabel(
          displayHour,
          displayMinute,
          displaySecond,
          displayMillisecond,
          timeCandidate.hadSeconds,
          timeCandidate.hadMilliseconds,
        )} (${timezone})`;
        suggestions.push({
          label,
          value,
          score,
          timezone,
          mode,
          inferredBoundary: "none",
          inferredYear: !dateCandidate.explicitYear,
          inferredMonth: !dateCandidate.explicitMonth,
          inferredDay: !dateCandidate.explicitDay,
          inferredTime: false,
          year: displayYear,
          month: displayMonth,
          day: displayDay,
          hour: displayHour,
          minute: displayMinute,
          second: displaySecond,
          millisecond: displayMillisecond,
        });
      }
      continue;
    }

    const resolvedBoundary =
      explicitBoundary ||
      (dateCandidate.boundary === "none"
        ? effectiveTimeFavor === "end"
          ? "endOfDay"
          : "startOfDay"
        : dateCandidate.boundary);
    const isEnd =
      resolvedBoundary === "endOfDay" ||
      resolvedBoundary === "endOfMonth" ||
      resolvedBoundary === "endOfYear";
    const isYearBoundary = resolvedBoundary === "startOfYear" || resolvedBoundary === "endOfYear";
    const hour = isEnd ? 23 : 0;
    const minute = isEnd ? 59 : 0;
    const second = isEnd ? 59 : 0;
    const millisecond = isEnd ? 999 : 0;
    const inferredBoundary = resolvedBoundary;
    const usedIndices = new Set([...dateCandidate.usedIndices, ...hintIndices]);
    const ignoredTokenCount = Math.max(0, tokens.length - usedIndices.size);
    const score = scoreCandidate(dateCandidate, false, false, ignoredTokenCount, mode);
    const resolved = resolveZonedDateTime(
      dateCandidate.year,
      dateCandidate.month,
      dateCandidate.day,
      hour,
      minute,
      second,
      millisecond,
      sourceTimezone,
      { allowGapShift: true },
    );
    if (!resolved.iso) continue;
    const value = resolved.iso;
    if (seen.has(value)) continue;
    seen.add(value);
    const boundaryLabel =
      inferredBoundary === "startOfDay"
        ? "start of day"
        : inferredBoundary === "endOfDay"
          ? "end of day"
          : inferredBoundary === "startOfMonth"
            ? "start of month"
            : inferredBoundary === "endOfMonth"
              ? "end of month"
              : inferredBoundary === "startOfYear"
                ? "start of year"
                : "end of year";
    let label = `${toParsedDateLabel(dateCandidate, today)} - ${boundaryLabel} (${timezone})`;
    let displayYear = resolved.parts?.year ?? dateCandidate.year;
    let displayMonth = resolved.parts?.month ?? dateCandidate.month;
    let displayDay = resolved.parts?.day ?? dateCandidate.day;
    let displayHour = resolved.parts?.hour ?? hour;
    let displayMinute = resolved.parts?.minute ?? minute;
    let displaySecond = resolved.parts?.second ?? second;
    let displayMillisecond = resolved.parts?.millisecond ?? millisecond;

    if (sourceTimezone !== timezone) {
      const epochMs = Date.parse(value);
      if (!Number.isNaN(epochMs)) {
        const zoned = getZonedParts(epochMs, timezone);
        displayYear = zoned.year;
        displayMonth = zoned.month;
        displayDay = zoned.day;
        displayHour = zoned.hour;
        displayMinute = zoned.minute;
        displaySecond = zoned.second;
        displayMillisecond = new Date(epochMs).getUTCMilliseconds();
        const includeSeconds =
          (allowSeconds || allowMilliseconds) && (displaySecond !== 0 || displayMillisecond !== 0);
        const includeMs = allowMilliseconds && displayMillisecond !== 0;
        label = `${toDateLabel(displayYear, displayMonth, displayDay)} - ${toTimeLabel(
          displayHour,
          displayMinute,
          displaySecond,
          displayMillisecond,
          includeSeconds,
          includeMs,
        )} (${timezone})`;
      }
    }

    suggestions.push({
      label,
      value,
      score: isYearBoundary ? score + 1 : score,
      timezone,
      mode,
      inferredBoundary,
      inferredYear: !dateCandidate.explicitYear,
      inferredMonth: !dateCandidate.explicitMonth,
      inferredDay: !dateCandidate.explicitDay,
      inferredTime: !explicitBoundary,
      year: displayYear,
      month: displayMonth,
      day: displayDay,
      hour: displayHour,
      minute: displayMinute,
      second: displaySecond,
      millisecond: displayMillisecond,
    });
  }

  const boundedSuggestions = hasInvertedBounds
    ? []
    : suggestions.filter((suggestion) =>
        isWithinBounds(suggestion, minComparable, maxComparable, bounds),
      );
  boundedSuggestions.sort(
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
  );
  const sliced = boundedSuggestions.slice(0, maxOptions);
  /** @type {InvalidDateDetail} */
  let invalidDetail = null;
  let invalidTimezone = null;
  if (sliced.length === 0) {
    if (suggestions.length > 0) {
      invalidDetail = "out_of_bounds";
    } else if (sawDstGap) {
      invalidDetail = "dst_gap";
      invalidTimezone = sourceTimezone;
    } else if (diagnostics.sawInvalidCalendarDate) {
      invalidDetail = "invalid_date";
    }
  }
  return {
    suggestions: sliced,
    invalidDetail,
    invalidTimezone,
  };
}

/**
 * @param {string} input
 * @param {ResolvedDateParserOptions} options
 * @returns {DateSuggestion[]}
 */
function buildPointSuggestions(input, options) {
  return parsePointInput(input, options).suggestions;
}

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

/**
 * Create a Date representing midday of (year, month, day) in the given timezone
 * so calendar-date lookups stay exact regardless of host timezone.
 *
 * @param {number} year
 * @param {number} month
 * @param {number} day
 * @param {string} timezone
 */
function anchorDate(year, month, day, timezone) {
  try {
    const iso = zonedDateTimeToUTCISOString(year, month, day, 12, 0, 0, 0, timezone);
    if (iso) return new Date(iso);
  } catch (_error) {}
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0, 0));
}

/**
 * Check whether an input segment specifies only a time (no explicit or relative date).
 *
 * @param {string} input
 * @param {ResolvedDateParserOptions} options
 */
function isTimeOnlySegment(input, options) {
  if (options.mode !== "datetime") return false;
  const normalized = normalizeInput(input || "");
  if (!normalized) return false;
  if (parseISODateTimeSuggestion(normalized, options).matched) return false;
  const tokens = normalized.split(" ").filter(Boolean);
  const { consumedIndices: hintIndices, explicitBoundary } = extractExplicitDisplayHints(
    tokens,
    options.timezone,
  );
  const timeCandidates = parseTimeCandidates(
    tokens,
    options.allowSeconds,
    options.allowMilliseconds,
  );
  const hasDayBoundaryHint = explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay";
  if (!timeCandidates.length && !hasDayBoundaryHint) return false;
  const consumed = new Set(hintIndices);
  for (const time of timeCandidates) {
    for (const index of time.usedIndices) consumed.add(index);
  }
  const dateCandidates = parseDateCandidates(
    tokens,
    consumed,
    getCalendarDateInTimeZone(options.now, options.timezone),
    options.resolvedOrder,
    options.timeFavor,
    options.dayFavor,
  );
  return dateCandidates.length === 0;
}

/**
 * Check whether parsed suggestions represent a bare day-of-month (explicit day, inferred month).
 * @param {DateSuggestion[]} suggestions
 */
function isBareDaySegment(suggestions) {
  return suggestions.length > 0 && suggestions.every((s) => s.inferredMonth && !s.inferredDay);
}

/**
 * Check whether a suggestion is a calendar month/day without an explicit year.
 * @param {DateSuggestion} suggestion
 */
function isCalendarMonthDayWithoutYear(suggestion) {
  return suggestion.inferredYear && !suggestion.inferredMonth;
}

const GHOST_GENERAL_WORDS = [
  "today",
  "tomorrow",
  "yesterday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
  "last",
  "past",
  "next",
  "coming",
];
const GHOST_UNIT_WORDS = ["days", "weeks", "months", "years"];

/**
 * Compute an inline ghost-text completion tail for partially typed natural-language
 * date words (e.g. "tom" -> "orrow", "next fr" -> "iday", "30 d" -> "ays").
 *
 * @param {string} input
 * @returns {string}
 */
export function getDateGhostCompletion(input) {
  if (!input || /\s$/.test(input)) return "";
  const match = input.match(/^(.*?)([a-zA-Z]+)$/);
  if (!match) return "";

  const prefixText = (match[1] || "").trim().toLowerCase();
  const rawWord = match[2] || "";
  const word = rawWord.toLowerCase();
  const prevTokens = prefixText ? prefixText.split(/\s+/).filter(Boolean) : [];
  const prevToken = prevTokens[prevTokens.length - 1] || "";

  /** @type {string[]} */
  let candidates = [];
  let minLength = 2;

  if (/^\d+$/.test(prevToken)) {
    const num = Number(prevToken);
    if (num === 1) {
      candidates = ["day", "week", "month", "year", ...MONTH_KEYS];
    } else if (num <= 31) {
      candidates = [...GHOST_UNIT_WORDS, ...MONTH_KEYS];
    } else {
      candidates = GHOST_UNIT_WORDS;
    }
    minLength = 1;
  } else if (
    prevToken === "last" ||
    prevToken === "past" ||
    prevToken === "next" ||
    prevToken === "coming" ||
    prevToken === "previous" ||
    prevToken === "upcoming"
  ) {
    candidates = WEEKDAY_KEYS;
    minLength = 2;
  } else if (
    prevToken === "day" ||
    prevToken === "days" ||
    prevToken === "week" ||
    prevToken === "weeks" ||
    prevToken === "month" ||
    prevToken === "months" ||
    prevToken === "year" ||
    prevToken === "years"
  ) {
    candidates = ["ago"];
    minLength = 1;
  } else {
    candidates = GHOST_GENERAL_WORDS;
    minLength = 2;
  }

  if (word.length < minLength) return "";
  if (candidates.includes(word)) return "";

  let best = "";
  for (const candidate of candidates) {
    if (!candidate.startsWith(word) || candidate === word) continue;
    if (!best || candidate.length < best.length) {
      best = candidate;
    }
  }
  if (!best) return "";
  const tail = best.slice(word.length);
  const isAllUpper = rawWord.length > 1 && rawWord === rawWord.toUpperCase();
  return isAllUpper ? tail.toUpperCase() : tail;
}

const RANGE_CONNECTOR_FUZZY_KEYS = ["until", "through", "upto"];

/**
 * Split normalized range text into left and right endpoint phrases.
 * Recognizes word connectors, arrows, en/em dashes, common typos, and spaced hyphens.
 *
 * @param {string} normalizedInput
 * @returns {{ leftInput: string, rightInput: string } | null}
 */
function splitRangeInput(normalizedInput) {
  const directMatch = normalizedInput.match(
    /^(.*?)\s(?:to|until|til|till|through|thru|upto|->)\s(.*)$|^(.*?)\sup to\s(.*)$|^(.*?)\s[–—]\s(.*)$/,
  );
  if (directMatch) {
    const leftInput = directMatch[1] || directMatch[3] || directMatch[5] || "";
    const rightInput = directMatch[2] || directMatch[4] || directMatch[6] || "";
    if (leftInput && rightInput) return { leftInput, rightInput };
  }

  const tokens = normalizedInput.split(" ").filter(Boolean);
  for (let i = 1; i < tokens.length - 1; i += 1) {
    const token = normalizeToken(tokens[i] || "");
    if (token.length < 4 || !/^[a-z]+$/.test(token)) continue;
    if (
      monthMatches(token).length ||
      weekdayMatches(token).length ||
      matchRelativeDayKeyword(token)
    ) {
      continue;
    }
    const fuzzy = fuzzyWordMatches(token, RANGE_CONNECTOR_FUZZY_KEYS)[0];
    if (fuzzy) {
      return {
        leftInput: tokens.slice(0, i).join(" "),
        rightInput: tokens.slice(i + 1).join(" "),
      };
    }
  }

  const hyphenMatch = normalizedInput.match(/^(.*?)\s-\s(.*)$/);
  if (hyphenMatch?.[1] && hyphenMatch[2]) {
    return { leftInput: hyphenMatch[1], rightInput: hyphenMatch[2] };
  }

  return null;
}

/**
 * Format a clean, concise range label (no duplicate timezone, compact same-month/same-day forms).
 *
 * @param {DateSuggestion} startSuggestion
 * @param {DateSuggestion} endSuggestion
 * @param {string} timezone
 * @param {DateParserMode} mode
 */
function formatRangeLabel(startSuggestion, endSuggestion, timezone, mode) {
  const hasWeekdayPrefix =
    /^(Past|Upcoming|Today)\s+/.test(startSuggestion.label) ||
    /^(Past|Upcoming|Today)\s+/.test(endSuggestion.label);

  if (mode === "date") {
    if (hasWeekdayPrefix) {
      return `${startSuggestion.label} to ${endSuggestion.label}`;
    }
    if (
      startSuggestion.year === endSuggestion.year &&
      startSuggestion.month === endSuggestion.month &&
      startSuggestion.day === endSuggestion.day
    ) {
      return startSuggestion.label;
    }
    const startMonth = MONTH_SHORT[startSuggestion.month - 1] || MONTH_SHORT[0];
    const endMonth = MONTH_SHORT[endSuggestion.month - 1] || MONTH_SHORT[0];
    if (
      startSuggestion.year === endSuggestion.year &&
      startSuggestion.month === endSuggestion.month
    ) {
      return `${startMonth} ${startSuggestion.day} – ${endSuggestion.day}, ${startSuggestion.year}`;
    }
    if (startSuggestion.year === endSuggestion.year) {
      return `${startMonth} ${startSuggestion.day} – ${endMonth} ${endSuggestion.day}, ${startSuggestion.year}`;
    }
    return `${startSuggestion.label} – ${endSuggestion.label}`;
  }

  const tzSuffix = ` (${timezone})`;
  const startCore = startSuggestion.label.endsWith(tzSuffix)
    ? startSuggestion.label.slice(0, -tzSuffix.length)
    : startSuggestion.label;
  const endCore = endSuggestion.label.endsWith(tzSuffix)
    ? endSuggestion.label.slice(0, -tzSuffix.length)
    : endSuggestion.label;

  const sameCalendarDay =
    startSuggestion.year === endSuggestion.year &&
    startSuggestion.month === endSuggestion.month &&
    startSuggestion.day === endSuggestion.day;

  if (sameCalendarDay && !hasWeekdayPrefix) {
    const startSep = startCore.indexOf(" - ");
    const endSep = endCore.indexOf(" - ");
    if (startSep !== -1 && endSep !== -1) {
      const datePart = startCore.slice(0, startSep);
      const startTimePart = startCore.slice(startSep + 3);
      const endTimePart = endCore.slice(endSep + 3);
      return `${datePart} - ${startTimePart} – ${endTimePart}${tzSuffix}`;
    }
  }

  return `${startCore} to ${endCore}${tzSuffix}`;
}

/**
 * Parse user text into ranked date/datetime range suggestions.
 *
 * @param {string} input
 * @param {DateParserOptions} [options]
 * @returns {DateRangeSuggestion[]}
 */
export function buildDateRangeSuggestions(input, options = {}) {
  const normalizedInput = normalizeInput(input || "");
  if (!normalizedInput) return [];

  const parserOptions = resolveParserOptions({ ...options, includeDefaultOption: false });
  const { bounds, minComparable, maxComparable, maxOptions, mode, now, timezone } = parserOptions;

  const presetMatch = normalizedInput.match(
    /^(last|past)\s+(\d+)\s*(d|day|days|w|wk|wks|week|weeks|mo|mos|month|months|y|yr|yrs|year|years)$/,
  );

  if (presetMatch) {
    const amount = Number(presetMatch[2]);
    const unit = presetMatch[3] || "";
    const today = getCalendarDateInTimeZone(now, timezone);
    const shift =
      unit === "d" || unit === "day" || unit === "days"
        ? { days: -(amount - 1) }
        : unit === "w" || unit === "wk" || unit === "wks" || unit === "week" || unit === "weeks"
          ? { days: -(amount * 7 - 1) }
          : unit === "mo" || unit === "mos" || unit === "month" || unit === "months"
            ? { months: -amount, days: 1 }
            : { years: -amount, days: 1 };
    const startDate = shiftDate(today, shift);
    const startOptions = buildPointSuggestions(
      toDateValue(startDate.year, startDate.month, startDate.day),
      {
        ...parserOptions,
        timeFavor: "start",
      },
    );
    const endOptions = buildPointSuggestions(toDateValue(today.year, today.month, today.day), {
      ...parserOptions,
      timeFavor: "end",
    });
    const startSuggestion = startOptions[0];
    const endSuggestion = endOptions[0];

    if (!startSuggestion || !endSuggestion) return [];
    const startComparable = suggestionComparableValue(startSuggestion);
    const endComparable = suggestionComparableValue(endSuggestion);

    if (
      Number.isNaN(startComparable) ||
      Number.isNaN(endComparable) ||
      startComparable > endComparable
    ) {
      return [];
    }
    if (
      (minComparable !== null &&
        (bounds === "exclusive"
          ? startComparable <= minComparable || endComparable <= minComparable
          : startComparable < minComparable || endComparable < minComparable)) ||
      (maxComparable !== null &&
        (bounds === "exclusive"
          ? startComparable >= maxComparable || endComparable >= maxComparable
          : startComparable > maxComparable || endComparable > maxComparable))
    ) {
      return [];
    }

    return [
      {
        label: formatRangeLabel(startSuggestion, endSuggestion, timezone, mode),
        startLabel: startSuggestion.label,
        endLabel: endSuggestion.label,
        startValue: startSuggestion.value,
        endValue: endSuggestion.value,
        score: startSuggestion.score + endSuggestion.score + 20,
        timezone,
        mode,
      },
    ];
  }

  const split = splitRangeInput(normalizedInput);
  if (!split) return [];
  let { leftInput, rightInput } = split;
  let sharedSourceTimezone = null;
  const rightTzMatch = rightInput.match(/\s\(([^()]+)\)$/);
  if (rightTzMatch?.[1] && !/\([^()]+\)$/.test(leftInput)) {
    const canonical = resolveCanonicalTimeZone(rightTzMatch[1], timezone);
    if (canonical) {
      sharedSourceTimezone = canonical;
      leftInput = `${leftInput} (${canonical})`;
    }
  }

  const unboundedOptions = {
    ...parserOptions,
    minComparable: null,
    maxComparable: null,
  };
  const leftOptions = { ...unboundedOptions, timeFavor: /** @type {const} */ ("start") };
  const rightOptions = { ...unboundedOptions, timeFavor: /** @type {const} */ ("end") };

  /** @type {DateRangeSuggestion[]} */
  const ranges = [];
  const seen = new Set();

  /**
   * @param {DateSuggestion} startSuggestion
   * @param {DateSuggestion} endSuggestion
   * @param {number} [scoreBonus=10]
   * @returns {boolean}
   */
  const addRangePair = (startSuggestion, endSuggestion, scoreBonus = 10) => {
    const startComparable = suggestionComparableValue(startSuggestion);
    const endComparable = suggestionComparableValue(endSuggestion);
    if (
      Number.isNaN(startComparable) ||
      Number.isNaN(endComparable) ||
      startComparable > endComparable
    ) {
      return false;
    }
    if (
      !isWithinBounds(startSuggestion, minComparable, maxComparable, bounds) ||
      !isWithinBounds(endSuggestion, minComparable, maxComparable, bounds)
    ) {
      return false;
    }
    const key = `${startSuggestion.value}::${endSuggestion.value}`;
    if (seen.has(key)) return true;
    seen.add(key);
    ranges.push({
      label: formatRangeLabel(startSuggestion, endSuggestion, timezone, mode),
      startLabel: startSuggestion.label,
      endLabel: endSuggestion.label,
      startValue: startSuggestion.value,
      endValue: endSuggestion.value,
      score: startSuggestion.score + endSuggestion.score + scoreBonus,
      timezone,
      mode,
    });
    return true;
  };

  const leftIsTimeOnly = isTimeOnlySegment(leftInput, leftOptions);
  const rightIsTimeOnly = isTimeOnlySegment(rightInput, rightOptions);

  if (rightIsTimeOnly && !leftIsTimeOnly) {
    const startSuggestions = buildPointSuggestions(leftInput, leftOptions);
    for (const startSuggestion of startSuggestions) {
      const anchorCal =
        sharedSourceTimezone && sharedSourceTimezone !== timezone
          ? getCalendarDateInTimeZone(new Date(startSuggestion.value), sharedSourceTimezone)
          : startSuggestion;
      const sameDayEnds = buildPointSuggestions(rightInput, {
        ...rightOptions,
        now: anchorDate(anchorCal.year, anchorCal.month, anchorCal.day, timezone),
      });
      let matchedSameDay = false;
      for (const endSuggestion of sameDayEnds) {
        if (addRangePair(startSuggestion, endSuggestion, 12)) matchedSameDay = true;
      }
      if (!matchedSameDay) {
        const nextDay = shiftDate(anchorCal, { days: 1 });
        const nextDayEnds = buildPointSuggestions(rightInput, {
          ...rightOptions,
          now: anchorDate(nextDay.year, nextDay.month, nextDay.day, timezone),
        });
        for (const endSuggestion of nextDayEnds) {
          addRangePair(startSuggestion, endSuggestion, 10);
        }
      }
    }
  } else if (leftIsTimeOnly && !rightIsTimeOnly) {
    const endSuggestions = buildPointSuggestions(rightInput, rightOptions);
    for (const endSuggestion of endSuggestions) {
      const sameDayStarts = buildPointSuggestions(leftInput, {
        ...leftOptions,
        now: anchorDate(endSuggestion.year, endSuggestion.month, endSuggestion.day, timezone),
      });
      for (const startSuggestion of sameDayStarts) {
        addRangePair(startSuggestion, endSuggestion, 12);
      }
    }
  } else if (leftIsTimeOnly && rightIsTimeOnly) {
    const startSuggestions = buildPointSuggestions(leftInput, leftOptions);
    const endSuggestions = buildPointSuggestions(rightInput, rightOptions);
    let matchedSameDay = false;
    for (const startSuggestion of startSuggestions) {
      for (const endSuggestion of endSuggestions) {
        if (addRangePair(startSuggestion, endSuggestion, 10)) matchedSameDay = true;
      }
    }
    if (!matchedSameDay) {
      for (const startSuggestion of startSuggestions) {
        const nextDay = shiftDate(startSuggestion, { days: 1 });
        const nextDayEnds = buildPointSuggestions(rightInput, {
          ...rightOptions,
          now: anchorDate(nextDay.year, nextDay.month, nextDay.day, timezone),
        });
        for (const endSuggestion of nextDayEnds) {
          addRangePair(startSuggestion, endSuggestion, 8);
        }
      }
    }
  } else {
    let startSuggestions = buildPointSuggestions(leftInput, leftOptions);
    let endSuggestions = buildPointSuggestions(rightInput, rightOptions);

    if (startSuggestions.length > 0 && endSuggestions.length === 0) {
      const recoveredEnds = [];
      for (const startSuggestion of startSuggestions) {
        if (startSuggestion.inferredYear) continue;
        recoveredEnds.push(
          ...buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(startSuggestion.year, startSuggestion.month, 1, timezone),
          }),
          ...buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(startSuggestion.year + 1, 1, 1, timezone),
          }),
        );
      }
      endSuggestions = recoveredEnds;
    } else if (endSuggestions.length > 0 && startSuggestions.length === 0) {
      const recoveredStarts = [];
      for (const endSuggestion of endSuggestions) {
        if (endSuggestion.inferredYear) continue;
        recoveredStarts.push(
          ...buildPointSuggestions(leftInput, {
            ...leftOptions,
            now: anchorDate(endSuggestion.year, endSuggestion.month, 1, timezone),
          }),
          ...buildPointSuggestions(leftInput, {
            ...leftOptions,
            now: anchorDate(endSuggestion.year - 1, 1, 1, timezone),
          }),
        );
      }
      startSuggestions = recoveredStarts;
    }

    if (!startSuggestions.length || !endSuggestions.length) return [];

    const leftIsBareDay = isBareDaySegment(startSuggestions);
    const rightIsBareDay = isBareDaySegment(endSuggestions);

    if (rightIsBareDay && !leftIsBareDay) {
      for (const startSuggestion of startSuggestions) {
        if (startSuggestion.inferredMonth) continue;
        const contextualEnds = buildPointSuggestions(rightInput, {
          ...rightOptions,
          now: anchorDate(startSuggestion.year, startSuggestion.month, 1, timezone),
        });
        let matchedSameMonth = false;
        for (const endSuggestion of contextualEnds) {
          if (startSuggestion.inferredYear && !endSuggestion.inferredYear) {
            const reanchoredStarts = buildPointSuggestions(leftInput, {
              ...leftOptions,
              now: anchorDate(endSuggestion.year, 1, 1, timezone),
            });
            for (const reanchoredStart of reanchoredStarts) {
              if (addRangePair(reanchoredStart, endSuggestion, 14)) matchedSameMonth = true;
            }
          } else if (addRangePair(startSuggestion, endSuggestion, 14)) {
            matchedSameMonth = true;
          }
        }
        if (!matchedSameMonth && contextualEnds.length > 0) {
          const nextMonth = shiftDate(
            { year: startSuggestion.year, month: startSuggestion.month, day: 1 },
            { months: 1 },
          );
          const nextMonthEnds = buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(nextMonth.year, nextMonth.month, 1, timezone),
          });
          for (const endSuggestion of nextMonthEnds) {
            if (startSuggestion.inferredYear && !endSuggestion.inferredYear) {
              const reanchoredStarts = buildPointSuggestions(leftInput, {
                ...leftOptions,
                now: anchorDate(endSuggestion.year, 1, 1, timezone),
              });
              for (const reanchoredStart of reanchoredStarts) {
                addRangePair(reanchoredStart, endSuggestion, 10);
              }
            } else {
              addRangePair(startSuggestion, endSuggestion, 10);
            }
          }
        }
      }
    } else if (leftIsBareDay && !rightIsBareDay) {
      for (const endSuggestion of endSuggestions) {
        if (endSuggestion.inferredMonth) continue;
        const contextualStarts = buildPointSuggestions(leftInput, {
          ...leftOptions,
          now: anchorDate(endSuggestion.year, endSuggestion.month, 1, timezone),
        });
        for (const startSuggestion of contextualStarts) {
          addRangePair(startSuggestion, endSuggestion, 14);
        }
      }
    } else {
      for (const startSuggestion of startSuggestions) {
        for (const endSuggestion of endSuggestions) {
          if (isCalendarMonthDayWithoutYear(startSuggestion) && !endSuggestion.inferredYear) {
            const sameYearStarts = buildPointSuggestions(leftInput, {
              ...leftOptions,
              now: anchorDate(endSuggestion.year, 1, 1, timezone),
            });
            let matchedSharedYear = false;
            for (const reanchoredStart of sameYearStarts) {
              if (addRangePair(reanchoredStart, endSuggestion, 16)) matchedSharedYear = true;
            }
            if (!matchedSharedYear) {
              const priorYearStarts = buildPointSuggestions(leftInput, {
                ...leftOptions,
                now: anchorDate(endSuggestion.year - 1, 1, 1, timezone),
              });
              for (const reanchoredStart of priorYearStarts) {
                addRangePair(reanchoredStart, endSuggestion, 14);
              }
            }
            addRangePair(startSuggestion, endSuggestion, 10);
            continue;
          }

          if (!startSuggestion.inferredYear && isCalendarMonthDayWithoutYear(endSuggestion)) {
            const sameYearEnds = buildPointSuggestions(rightInput, {
              ...rightOptions,
              now: anchorDate(startSuggestion.year, 1, 1, timezone),
            });
            let matchedSharedYear = false;
            for (const reanchoredEnd of sameYearEnds) {
              if (addRangePair(startSuggestion, reanchoredEnd, 16)) matchedSharedYear = true;
            }
            if (!matchedSharedYear) {
              const nextYearEnds = buildPointSuggestions(rightInput, {
                ...rightOptions,
                now: anchorDate(startSuggestion.year + 1, 1, 1, timezone),
              });
              for (const reanchoredEnd of nextYearEnds) {
                addRangePair(startSuggestion, reanchoredEnd, 14);
              }
            }
            continue;
          }

          addRangePair(startSuggestion, endSuggestion, 10);
        }
      }

      if (ranges.length === 0) {
        for (const startSuggestion of startSuggestions) {
          if (!endSuggestions.some(isCalendarMonthDayWithoutYear)) continue;
          const rolledEnds = buildPointSuggestions(rightInput, {
            ...rightOptions,
            now: anchorDate(startSuggestion.year + 1, 1, 1, timezone),
          });
          for (const rolledEnd of rolledEnds) {
            addRangePair(startSuggestion, rolledEnd, 10);
          }
        }
      }
    }
  }

  ranges.sort(
    (a, b) =>
      b.score - a.score ||
      a.startValue.localeCompare(b.startValue) ||
      a.endValue.localeCompare(b.endValue) ||
      a.label.localeCompare(b.label),
  );
  return ranges.slice(0, maxOptions);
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
  const allowSeconds = Boolean(options.allowSeconds);
  const allowMilliseconds = Boolean(options.allowMilliseconds);

  try {
    if (mode === "date") {
      const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (!match) return "";
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      if (!isValidDate(year, month, day)) return "";
      const parts = {
        year,
        month,
        day,
        hour: 0,
        minute: 0,
        second: 0,
        millisecond: 0,
        timezone,
        mode,
      };
      if (options.labelFormatter) return options.labelFormatter(parts);
      return toDateLabel(year, month, day);
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const zonedParts = getZonedParts(date.getTime(), timezone);
    const ms = date.getUTCMilliseconds();
    const parts = {
      year: zonedParts.year,
      month: zonedParts.month,
      day: zonedParts.day,
      hour: zonedParts.hour,
      minute: zonedParts.minute,
      second: zonedParts.second,
      millisecond: ms,
      timezone,
      mode,
    };
    if (options.labelFormatter) return options.labelFormatter(parts);
    const dateStr = toDateLabel(zonedParts.year, zonedParts.month, zonedParts.day);
    const includeSeconds =
      (allowSeconds || allowMilliseconds) && (zonedParts.second !== 0 || ms !== 0);
    const includeMs = allowMilliseconds && ms !== 0;
    const timeStr = toTimeLabel(
      zonedParts.hour,
      zonedParts.minute,
      zonedParts.second,
      ms,
      includeSeconds,
      includeMs,
    );
    return `${dateStr} - ${timeStr} (${timezone})`;
  } catch (_error) {
    return "";
  }
}

/**
 * Validate date text independently from UI concerns.
 *
 * @param {string} input
 * @param {ValidateDateInputOptions} [options]
 * @returns {ValidateDateInputResult}
 */
export function validateDateInput(input, options = {}) {
  const normalizedInput = normalizeInput(input || "");
  const isEmpty = normalizedInput.length === 0;
  if (isEmpty) {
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
    resolveParserOptions({
      mode: options.mode,
      timeFavor: options.timeFavor,
      dayFavor: options.dayFavor,
      timezone: options.timezone,
      now: options.now,
      locale: options.locale,
      dateOrder: options.dateOrder,
      allowSeconds: options.allowSeconds,
      allowMilliseconds: options.allowMilliseconds,
      minValue: options.minValue,
      maxValue: options.maxValue,
      bounds: options.bounds,
      maxOptions: options.maxOptions,
      includeDefaultOption: false,
    }),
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
