import assert from "node:assert/strict";
import test from "node:test";
import {
  buildDateRangeSuggestions,
  buildDateSuggestions,
  getDateGhostCompletion,
  isoToDisplayLabel,
  validateDateInput,
} from "../lib/dateParser.js";

const NOW = new Date("2026-03-24T12:00:00+04:00");
const BASE = {
  timezone: "Asia/Dubai",
  now: NOW,
  dateOrder: "MDY",
  locale: "en-US",
};

function labels(input, options = {}) {
  return buildDateSuggestions(input, { ...BASE, ...options }).map((x) => x.label);
}

function first(input, options = {}) {
  return buildDateSuggestions(input, { ...BASE, ...options })[0] || null;
}

function firstRange(input, options = {}) {
  return buildDateRangeSuggestions(input, { ...BASE, ...options })[0] || null;
}

test("Case 1: month + day (date mode)", () => {
  assert.deepEqual(labels("Mar 6", { mode: "date" }), ["Mar 6, 2026", "Mar 6, 2027"]);
  assert.deepEqual(labels("May 6", { mode: "date" }), ["May 6, 2026"]);
});

test("Case 1: month + day (datetime favor start)", () => {
  const out = first("Mar 6", { mode: "datetime", timeFavor: "start" });
  assert.ok(out);
  assert.equal(out.label, "Mar 6, 2026 - start of day (Asia/Dubai)");
  assert.equal(out.value, "2026-03-05T20:00:00.000Z");
  assert.equal(out.inferredBoundary, "startOfDay");
});

test("Case 1: month + day (datetime favor end)", () => {
  const out = first("Mar 6", { mode: "datetime", timeFavor: "end" });
  assert.ok(out);
  assert.equal(out.label, "Mar 6, 2026 - end of day (Asia/Dubai)");
  assert.equal(out.value, "2026-03-06T19:59:59.999Z");
  assert.equal(out.inferredBoundary, "endOfDay");
});

test("Case 1.1: any order and partial month token", () => {
  assert.equal(first("6 mar", { mode: "date" })?.label, "Mar 6, 2026");
  assert.equal(first("mar 6", { mode: "date" })?.label, "Mar 6, 2026");

  const out = labels("6 ma", { mode: "date" });
  assert.deepEqual(out, ["Mar 6, 2026", "May 6, 2026", "Mar 6, 2027"]);
});

test("Case 1.1: ambiguous partial month tokens ma / ju", () => {
  assert.deepEqual(labels("ma 6", { mode: "date" }), ["Mar 6, 2026", "May 6, 2026", "Mar 6, 2027"]);
  assert.deepEqual(labels("ju 6", { mode: "date" }), ["Jun 6, 2026", "Jul 6, 2026"]);
});

test("Case 2: time-only 6 pm in datetime mode", () => {
  assert.deepEqual(labels("6 pm", { mode: "datetime" }), ["Mar 24, 2026 - 6:00 PM (Asia/Dubai)"]);
});

test("Case 2: 6:00 returns both AM and PM", () => {
  assert.deepEqual(labels("6:00", { mode: "datetime" }), [
    "Mar 24, 2026 - 6:00 AM (Asia/Dubai)",
    "Mar 24, 2026 - 6:00 PM (Asia/Dubai)",
  ]);
});

test("Case 2: supported forms 6p / 6pm / 18:00", () => {
  assert.equal(first("6p", { mode: "datetime" })?.label, "Mar 24, 2026 - 6:00 PM (Asia/Dubai)");
  assert.equal(first("6pm", { mode: "datetime" })?.label, "Mar 24, 2026 - 6:00 PM (Asia/Dubai)");
  assert.equal(first("18:00", { mode: "datetime" })?.label, "Mar 24, 2026 - 6:00 PM (Asia/Dubai)");
});

test("day-of-week parsing prefers past dates by default", () => {
  assert.deepEqual(labels("tuesday", { mode: "date" }).slice(0, 3), [
    "Past Tuesday, Mar 17, 2026",
    "Today Tuesday, Mar 24, 2026",
    "Upcoming Tuesday, Mar 31, 2026",
  ]);
  assert.deepEqual(labels("monday", { mode: "date" }).slice(0, 2), [
    "Past Monday, Mar 23, 2026",
    "Upcoming Monday, Mar 30, 2026",
  ]);
  assert.deepEqual(labels("sun", { mode: "date" }).slice(0, 2), [
    "Past Sunday, Mar 22, 2026",
    "Upcoming Sunday, Mar 29, 2026",
  ]);
  assert.deepEqual(labels("sunday", { mode: "date" }).slice(0, 2), [
    "Past Sunday, Mar 22, 2026",
    "Upcoming Sunday, Mar 29, 2026",
  ]);
  assert.equal(
    first("sun", { mode: "date", dayFavor: "future" })?.label,
    "Upcoming Sunday, Mar 29, 2026",
  );
  assert.equal(
    first("sun 6pm", { mode: "datetime" })?.label,
    "Past Sunday, Mar 22, 2026 - 6:00 PM (Asia/Dubai)",
  );
});

test("relative keywords and explicit weekday directions are supported", () => {
  assert.equal(first("today", { mode: "date" })?.label, "Mar 24, 2026");
  assert.equal(first("today 6pm", { mode: "datetime" })?.label, "Mar 24, 2026 - 6:00 PM (Asia/Dubai)");
  assert.equal(first("tomorrow", { mode: "date" })?.value, "2026-03-25");
  assert.equal(first("tom", { mode: "date" })?.value, "2026-03-25");
  assert.equal(first("tmrw", { mode: "date" })?.value, "2026-03-25");
  assert.equal(
    first("tomorrow 5pm", { mode: "datetime" })?.label,
    "Mar 25, 2026 - 5:00 PM (Asia/Dubai)",
  );
  assert.equal(first("yesterday", { mode: "date" })?.value, "2026-03-23");
  assert.equal(first("yest", { mode: "date" })?.value, "2026-03-23");
  assert.equal(
    first("yesterday 5pm", { mode: "datetime" })?.label,
    "Mar 23, 2026 - 5:00 PM (Asia/Dubai)",
  );
  assert.equal(first("day after tomorrow", { mode: "date" })?.value, "2026-03-26");
  assert.equal(first("day before yesterday", { mode: "date" })?.value, "2026-03-22");
  assert.equal(first("30 days ago", { mode: "date" })?.label, "Feb 22, 2026");
  assert.equal(first("30d ago", { mode: "date" })?.label, "Feb 22, 2026");
  assert.equal(first("2 years ago", { mode: "date" })?.label, "Mar 24, 2024");
  assert.equal(first("2yr ago", { mode: "date" })?.label, "Mar 24, 2024");
  assert.equal(first("last monday", { mode: "date" })?.label, "Past Monday, Mar 23, 2026");
  assert.equal(first("past monday", { mode: "date" })?.label, "Past Monday, Mar 23, 2026");
  assert.equal(first("next monday", { mode: "date" })?.label, "Upcoming Monday, Mar 30, 2026");
  assert.equal(first("coming monday", { mode: "date" })?.label, "Upcoming Monday, Mar 30, 2026");
});

test("range parser stays range-only when no range intent is present", () => {
  assert.deepEqual(buildDateRangeSuggestions("Mar 6", { ...BASE, mode: "date" }), []);
  assert.deepEqual(buildDateRangeSuggestions("today", { ...BASE, mode: "date" }), []);
});

test("range parser supports explicit separators and weekday-relative segments", () => {
  assert.deepEqual(firstRange("Mar 6 to Mar 8", { mode: "date" }), {
    ...firstRange("Mar 6 to Mar 8", { mode: "date" }),
    label: "Mar 6 – 8, 2026",
    startLabel: "Mar 6, 2026",
    endLabel: "Mar 8, 2026",
    startValue: "2026-03-06",
    endValue: "2026-03-08",
    timezone: "Asia/Dubai",
    mode: "date",
  });
  assert.equal(firstRange("Mar 6 until Mar 8", { mode: "date" })?.endValue, "2026-03-08");
  assert.equal(firstRange("Mar 6 upto Mar 8", { mode: "date" })?.endValue, "2026-03-08");
  assert.equal(firstRange("Mar 6 up to Mar 8", { mode: "date" })?.endValue, "2026-03-08");
  assert.equal(firstRange("Mar 6 - Mar 8", { mode: "date" })?.endValue, "2026-03-08");
  assert.equal(firstRange("yesterday to tomorrow", { mode: "date" })?.startValue, "2026-03-23");
  assert.equal(firstRange("yesterday to tomorrow", { mode: "date" })?.endValue, "2026-03-25");
  assert.deepEqual(firstRange("last monday to next tuesday", { mode: "date" }), {
    ...firstRange("last monday to next tuesday", { mode: "date" }),
    label: "Past Monday, Mar 23, 2026 to Upcoming Tuesday, Mar 31, 2026",
    startLabel: "Past Monday, Mar 23, 2026",
    endLabel: "Upcoming Tuesday, Mar 31, 2026",
    startValue: "2026-03-23",
    endValue: "2026-03-31",
    timezone: "Asia/Dubai",
    mode: "date",
  });
});

test("range parser propagates date for same-day and overnight datetime ranges", () => {
  const mar6 = firstRange("Mar 6 9am to 5pm", { mode: "datetime" });
  assert.equal(mar6?.startValue, "2026-03-06T05:00:00.000Z");
  assert.equal(mar6?.endValue, "2026-03-06T13:00:00.000Z");

  const apr6 = firstRange("Apr 6 9am to 5pm", { mode: "datetime" });
  assert.equal(apr6?.startValue, "2026-04-06T05:00:00.000Z");
  assert.equal(apr6?.endValue, "2026-04-06T13:00:00.000Z");

  const tomorrow = firstRange("tomorrow 9am to 5pm", { mode: "datetime" });
  assert.equal(tomorrow?.startValue, "2026-03-25T05:00:00.000Z");
  assert.equal(tomorrow?.endValue, "2026-03-25T13:00:00.000Z");

  const rightDate = firstRange("9am to 5pm Mar 6", { mode: "datetime" });
  assert.equal(rightDate?.startValue, "2026-03-06T05:00:00.000Z");
  assert.equal(rightDate?.endValue, "2026-03-06T13:00:00.000Z");

  const overnight = firstRange("Mar 6 10pm to 2am", { mode: "datetime" });
  assert.equal(overnight?.startValue, "2026-03-06T18:00:00.000Z");
  assert.equal(overnight?.endValue, "2026-03-06T22:00:00.000Z");

  const overnightBare = firstRange("10pm to 2am", { mode: "datetime" });
  assert.equal(overnightBare?.startValue, "2026-03-24T18:00:00.000Z");
  assert.equal(overnightBare?.endValue, "2026-03-24T22:00:00.000Z");
});

test("range parser handles shared-month, shared-year, and cross-year ranges", () => {
  const junRange = firstRange("Jun 6 to 8", { mode: "date" });
  assert.equal(junRange?.startValue, "2026-06-06");
  assert.equal(junRange?.endValue, "2026-06-08");

  const janRange = firstRange("Jan 6 to 8", { mode: "date" });
  assert.equal(janRange?.startValue, "2026-01-06");
  assert.equal(janRange?.endValue, "2026-01-08");

  const dayFirstMonth = firstRange("6 to 8 Jun", { mode: "date" });
  assert.equal(dayFirstMonth?.startValue, "2026-06-06");
  assert.equal(dayFirstMonth?.endValue, "2026-06-08");

  const sharedMonthAndYearRight = firstRange("Jul 1 to 15 2027", { mode: "date" });
  assert.equal(sharedMonthAndYearRight?.startValue, "2027-07-01");
  assert.equal(sharedMonthAndYearRight?.endValue, "2027-07-15");

  const sharedMonthAndYearLeft = firstRange("Jul 1 2027 to 15", { mode: "date" });
  assert.equal(sharedMonthAndYearLeft?.startValue, "2027-07-01");
  assert.equal(sharedMonthAndYearLeft?.endValue, "2027-07-15");

  const sharedYearRight = firstRange("Mar 6 to Mar 8 2027", { mode: "date" });
  assert.equal(sharedYearRight?.startValue, "2027-03-06");
  assert.equal(sharedYearRight?.endValue, "2027-03-08");

  const sharedYearLeft = firstRange("Jul 1 2027 to Jul 15", { mode: "date" });
  assert.equal(sharedYearLeft?.startValue, "2027-07-01");
  assert.equal(sharedYearLeft?.endValue, "2027-07-15");

  const crossYear = firstRange("Dec 25 to Jan 5", { mode: "date" });
  assert.equal(crossYear?.startValue, "2026-12-25");
  assert.equal(crossYear?.endValue, "2027-01-05");

  const crossYearWithEndYear = firstRange("Dec 25 to Jan 5 2027", { mode: "date" });
  assert.equal(crossYearWithEndYear?.startValue, "2026-12-25");
  assert.equal(crossYearWithEndYear?.endValue, "2027-01-05");

  const crossYearWithStartYear = firstRange("Dec 25 2026 to Jan 5", { mode: "date" });
  assert.equal(crossYearWithStartYear?.startValue, "2026-12-25");
  assert.equal(crossYearWithStartYear?.endValue, "2027-01-05");

  const crossMonthBareDay = firstRange("Jun 28 to 3", { mode: "date" });
  assert.equal(crossMonthBareDay?.startValue, "2026-06-28");
  assert.equal(crossMonthBareDay?.endValue, "2026-07-03");

  const leapYearShared = firstRange("Feb 28 2024 to Feb 29", { mode: "date" });
  assert.equal(leapYearShared?.startValue, "2024-02-28");
  assert.equal(leapYearShared?.endValue, "2024-02-29");

  assert.deepEqual(buildDateRangeSuggestions("Feb 28 2025 to 29", { ...BASE, mode: "date" }), []);
  // M2: reversed explicit range now offers a swapped suggestion instead of empty
  const reversedExplicit = firstRange("Mar 8 2026 to Mar 6 2026", { mode: "date" });
  assert.equal(reversedExplicit?.startValue, "2026-03-06");
  assert.equal(reversedExplicit?.endValue, "2026-03-08");
  assert.equal(reversedExplicit?.hint, "3 days (swapped)");
});

test("short year ordering and 1900s/2000s pivot", () => {
  assert.equal(first("mar 6 26", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("mar 06 26", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("6 mar 26", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("3/28/88", { mode: "date" })?.value, "1988-03-28");
  assert.equal(first("mar 28 88", { mode: "date" })?.value, "1988-03-28");
  assert.equal(first("12/31/99", { mode: "date" })?.value, "1999-12-31");
  assert.equal(first("3/6/35", { mode: "date" })?.value, "2035-03-06");
});

test("round-trip parsing of ISO timestamps and emitted display labels", () => {
  const isoDatetime = first("2026-03-25T14:30:00.000Z", { mode: "datetime" });
  assert.equal(isoDatetime?.value, "2026-03-25T14:30:00.000Z");
  assert.equal(isoDatetime?.label, "Mar 25, 2026 - 6:30 PM (Asia/Dubai)");

  const isoWithOffset = first("2026-03-25T10:00:00+04:00", { mode: "datetime" });
  assert.equal(isoWithOffset?.value, "2026-03-25T06:00:00.000Z");
  assert.equal(isoWithOffset?.label, "Mar 25, 2026 - 10:00 AM (Asia/Dubai)");

  const isoDateMode = first("2026-03-25T14:30:00.000Z", { mode: "date" });
  assert.equal(isoDateMode?.value, "2026-03-25");

  const endOfDayLabel = first("Mar 6, 2026 - end of day (Asia/Dubai)", {
    mode: "datetime",
    timeFavor: "start",
  });
  assert.equal(endOfDayLabel?.value, "2026-03-06T19:59:59.999Z");
  assert.equal(endOfDayLabel?.label, "Mar 6, 2026 - end of day (Asia/Dubai)");
  assert.equal(endOfDayLabel?.inferredBoundary, "endOfDay");

  const startOfDayLabel = first("Mar 6, 2026 - start of day (Asia/Dubai)", {
    mode: "datetime",
    timeFavor: "end",
  });
  assert.equal(startOfDayLabel?.value, "2026-03-05T20:00:00.000Z");
  assert.equal(startOfDayLabel?.label, "Mar 6, 2026 - start of day (Asia/Dubai)");
  assert.equal(startOfDayLabel?.inferredBoundary, "startOfDay");

  const explicitTimeLabel = first("Mar 25, 2026 - 10:00 AM (Asia/Dubai)", { mode: "datetime" });
  assert.equal(explicitTimeLabel?.value, "2026-03-25T06:00:00.000Z");
  assert.equal(explicitTimeLabel?.label, "Mar 25, 2026 - 10:00 AM (Asia/Dubai)");

  const crossTzLabel = first("Mar 25, 2026 - 10:00 AM (America/New_York)", { mode: "datetime" });
  assert.equal(crossTzLabel?.value, "2026-03-25T14:00:00.000Z");
  assert.equal(crossTzLabel?.label, "Mar 25, 2026 - 6:00 PM (Asia/Dubai)");

  const rangeRoundTrip = firstRange(
    "Mar 6, 2026 - start of day (Asia/Dubai) to Mar 8, 2026 - end of day (Asia/Dubai)",
    { mode: "datetime" },
  );
  assert.equal(rangeRoundTrip?.startValue, "2026-03-05T20:00:00.000Z");
  assert.equal(rangeRoundTrip?.endValue, "2026-03-08T19:59:59.999Z");
});

test("range parser supports rolling relative presets", () => {
  assert.deepEqual(firstRange("last 30 days", { mode: "date" }), {
    ...firstRange("last 30 days", { mode: "date" }),
    label: "Feb 23 – Mar 24, 2026",
    startLabel: "Feb 23, 2026",
    endLabel: "Mar 24, 2026",
    startValue: "2026-02-23",
    endValue: "2026-03-24",
    timezone: "Asia/Dubai",
    mode: "date",
  });
  assert.equal(firstRange("past 30 days", { mode: "date" })?.startValue, "2026-02-23");
  assert.equal(firstRange("last 3 months", { mode: "date" })?.startValue, "2025-12-25");
  assert.equal(firstRange("last 2 years", { mode: "date" })?.startValue, "2024-03-25");
});

test("range parser uses start/end day boundaries for datetime ranges", () => {
  const out = firstRange("Mar 6 to Mar 8", { mode: "datetime" });
  assert.deepEqual(out, {
    ...out,
    label: "Mar 6, 2026 - start of day to Mar 8, 2026 - end of day (Asia/Dubai)",
    startLabel: "Mar 6, 2026 - start of day (Asia/Dubai)",
    endLabel: "Mar 8, 2026 - end of day (Asia/Dubai)",
    startValue: "2026-03-05T20:00:00.000Z",
    endValue: "2026-03-08T19:59:59.999Z",
    timezone: "Asia/Dubai",
    mode: "datetime",
  });
});

test("empty input shows default option unless disabled", () => {
  assert.deepEqual(labels("", { mode: "date" }), ["Mar 24, 2026"]);
  assert.deepEqual(labels("", { mode: "datetime", timeFavor: "start" }), [
    "Mar 24, 2026 - start of day (Asia/Dubai)",
  ]);
  assert.deepEqual(labels("", { mode: "datetime", timeFavor: "end" }), [
    "Mar 24, 2026 - end of day (Asia/Dubai)",
  ]);
  assert.deepEqual(labels("", { mode: "date", includeDefaultOption: false }), []);
});

test("seconds/milliseconds are disabled by default", () => {
  assert.deepEqual(labels("6:00:30", { mode: "datetime" }), []);
  assert.deepEqual(labels("6:00:30.250", { mode: "datetime" }), []);
});

test("seconds and milliseconds can be enabled", () => {
  assert.deepEqual(labels("6:00:30", { mode: "datetime", allowSeconds: true }), [
    "Mar 24, 2026 - 6:00:30 AM (Asia/Dubai)",
    "Mar 24, 2026 - 6:00:30 PM (Asia/Dubai)",
  ]);
  assert.deepEqual(
    labels("6:00:30.25", { mode: "datetime", allowSeconds: true, allowMilliseconds: true }),
    [
      "Mar 24, 2026 - 6:00:30.250 AM (Asia/Dubai)",
      "Mar 24, 2026 - 6:00:30.250 PM (Asia/Dubai)",
    ],
  );
});

test("numeric date ambiguity is controlled by dateOrder and locale", () => {
  const mdy = labels("3/6", { mode: "date", dateOrder: "MDY" });
  assert.deepEqual(mdy, ["Mar 6, 2026", "Jun 3, 2026", "Mar 6, 2027"]);

  const dmy = labels("3/6", { mode: "date", dateOrder: "DMY" });
  assert.deepEqual(dmy, ["Jun 3, 2026", "Mar 6, 2026", "Mar 6, 2027"]);

  const autoUS = labels("3/6", { mode: "date", dateOrder: "auto", locale: "en-US" });
  assert.deepEqual(autoUS, ["Mar 6, 2026", "Jun 3, 2026", "Mar 6, 2027"]);

  const autoGB = labels("3/6", { mode: "date", dateOrder: "auto", locale: "en-GB" });
  assert.deepEqual(autoGB, ["Jun 3, 2026", "Mar 6, 2026", "Mar 6, 2027"]);
});

test("DMY default and short year parsing", () => {
  const out = buildDateSuggestions("03/06/26", {
    timezone: "Asia/Dubai",
    now: NOW,
    mode: "date",
    locale: "en-US",
  });
  assert.equal(out[0]?.label, "Jun 3, 2026");
  assert.equal(out[0]?.value, "2026-06-03");

  const outCurrentYear = buildDateSuggestions("03/06", {
    timezone: "Asia/Dubai",
    now: NOW,
    mode: "date",
    locale: "en-US",
  });
  assert.equal(outCurrentYear[0]?.label, "Jun 3, 2026");
});

test("year handling defaults and year-only behavior", () => {
  assert.equal(first("March 6", { mode: "date" })?.label, "Mar 6, 2026");

  const start = first("2026", { mode: "datetime", timeFavor: "start" });
  assert.ok(start);
  assert.equal(start.label, "Jan 1, 2026 - start of year (Asia/Dubai)");
  assert.equal(start.value, "2025-12-31T20:00:00.000Z");
  assert.equal(start.inferredBoundary, "startOfYear");

  const end = first("2026", { mode: "datetime", timeFavor: "end" });
  assert.ok(end);
  assert.equal(end.label, "Dec 31, 2026 - end of year (Asia/Dubai)");
  assert.equal(end.value, "2026-12-31T19:59:59.999Z");
  assert.equal(end.inferredBoundary, "endOfYear");
});

test("YYYY-MM infers month boundary in datetime mode", () => {
  const start = first("2026-03", { mode: "datetime", timeFavor: "start" });
  assert.ok(start);
  assert.equal(start.label, "Mar 1, 2026 - start of month (Asia/Dubai)");
  assert.equal(start.value, "2026-02-28T20:00:00.000Z");
  assert.equal(start.inferredBoundary, "startOfMonth");

  const end = first("2026-03", { mode: "datetime", timeFavor: "end" });
  assert.ok(end);
  assert.equal(end.label, "Mar 31, 2026 - end of month (Asia/Dubai)");
  assert.equal(end.value, "2026-03-31T19:59:59.999Z");
  assert.equal(end.inferredBoundary, "endOfMonth");
});

test("invalid dates return no options", () => {
  assert.deepEqual(labels("Feb 30", { mode: "date" }), []);
  assert.deepEqual(labels("Apr 31", { mode: "date" }), []);
  assert.deepEqual(labels("Feb 29 2025", { mode: "date" }), []);
  assert.deepEqual(labels("Feb 29 2024", { mode: "date" }), ["Feb 29, 2024"]);
});

test("disambiguation: bare 18 is day-of-month and extra tokens are ignored", () => {
  assert.equal(first("18", { mode: "datetime" })?.label, "Mar 18, 2026 - start of day (Asia/Dubai)");
  assert.equal(first("18 18", { mode: "datetime" })?.label, "Mar 18, 2026 - start of day (Asia/Dubai)");
});

test("ordinal day suffixes are ignored", () => {
  assert.equal(first("3rd march", { mode: "date" })?.label, "Mar 3, 2026");
  assert.equal(first("4th may", { mode: "date" })?.label, "May 4, 2026");
  assert.equal(first("1st jan 26", { mode: "date" })?.label, "Jan 1, 2026");
});

test("english typo correction for month and weekday words", () => {
  assert.equal(first("firday", { mode: "date" })?.label, "Past Friday, Mar 20, 2026");
  assert.equal(first("febuary 29 2024", { mode: "date" })?.label, "Feb 29, 2024");
});

test("ranking: explicit time should not produce inferred start/end-of-day options", () => {
  const out = labels("Mar 6 6pm", { mode: "datetime" });
  assert.equal(out[0], "Mar 6, 2026 - 6:00 PM (Asia/Dubai)");
  assert.ok(!out.some((label) => label.includes("start of day") || label.includes("end of day")));
});

test("min/max bounds filter suggestions for date mode", () => {
  assert.equal(first("Mar 6 2026", { mode: "date", minValue: "2026-03-06" })?.value, "2026-03-06");
  assert.equal(first("Mar 6 2026", { mode: "date", minValue: "2026-03-07" }), null);
  // Yearless passed date rolls cleanly to upcoming year when minValue excludes current year (A2)
  assert.equal(first("Mar 6", { mode: "date", minValue: "2026-03-07" })?.value, "2027-03-06");
  assert.equal(first("Mar 7", { mode: "date", maxValue: "2026-03-07" })?.value, "2026-03-07");
  assert.equal(first("Mar 7", { mode: "date", maxValue: "2026-03-06" }), null);
  assert.deepEqual(
    labels("Mar 6", { mode: "date", minValue: "2026-03-10", maxValue: "2026-03-01" }),
    [],
  );
});

test("min/max bounds filter suggestions for datetime mode", () => {
  const boundary = "2026-03-05T20:00:00.000Z";
  assert.equal(
    first("Mar 6 2026", { mode: "datetime", timeFavor: "start", minValue: boundary })?.value,
    boundary,
  );
  assert.equal(
    first("Mar 6 2026", {
      mode: "datetime",
      timeFavor: "start",
      minValue: "2026-03-05T20:00:00.001Z",
    }),
    null,
  );
});

test("default option respects min/max bounds", () => {
  assert.deepEqual(labels("", { mode: "date", minValue: "2026-03-24" }), ["Mar 24, 2026"]);
  assert.deepEqual(labels("", { mode: "date", minValue: "2026-03-25" }), []);
});

test("validateDateInput is independent and UI-agnostic", () => {
  const valid = validateDateInput("Mar 6", { ...BASE, mode: "date", required: true });
  assert.equal(valid.isValid, true);
  assert.equal(valid.reason, null);
  assert.equal(valid.suggestions[0]?.label, "Mar 6, 2026");

  const invalid = validateDateInput("Feb 30", { ...BASE, mode: "date", required: true });
  assert.equal(invalid.isValid, false);
  assert.equal(invalid.reason, "invalid");

  const emptyRequired = validateDateInput("", { ...BASE, mode: "date", required: true });
  assert.equal(emptyRequired.isValid, false);
  assert.equal(emptyRequired.reason, "empty");

  const emptyOptional = validateDateInput("", { ...BASE, mode: "date", required: false });
  assert.equal(emptyOptional.isValid, true);
  assert.equal(emptyOptional.reason, null);
});

test("isoToDisplayLabel: date mode", () => {
  assert.equal(isoToDisplayLabel("2026-03-25", { mode: "date" }), "Mar 25, 2026");
  assert.equal(isoToDisplayLabel("2024-02-29", { mode: "date" }), "Feb 29, 2024");
  assert.equal(isoToDisplayLabel("", { mode: "date" }), "");
  assert.equal(isoToDisplayLabel("invalid", { mode: "date" }), "");
});

test("isoToDisplayLabel: datetime mode", () => {
  const label = isoToDisplayLabel("2026-03-25T06:00:00.000Z", {
    mode: "datetime",
    timezone: "Asia/Dubai",
  });
  assert.equal(label, "Mar 25, 2026 - 10:00 AM (Asia/Dubai)");
});

test("isoToDisplayLabel: custom labelFormatter", () => {
  const label = isoToDisplayLabel("2026-03-25", {
    mode: "date",
    labelFormatter: (parts) => `${parts.day}/${parts.month}/${parts.year}`,
  });
  assert.equal(label, "25/3/2026");
});

test("B1: relative dates and defaults respect explicit options.timezone across day boundary", () => {
  // 2026-03-24T22:00:00Z is Mar 25 in Asia/Dubai (+04:00) and Mar 24 in America/New_York (-04:00)
  const lateUTC = new Date("2026-03-24T22:00:00.000Z");
  assert.equal(
    buildDateSuggestions("today", { timezone: "Asia/Dubai", now: lateUTC, mode: "date" })[0]?.value,
    "2026-03-25",
  );
  assert.equal(
    buildDateSuggestions("tomorrow", { timezone: "Asia/Dubai", now: lateUTC, mode: "date" })[0]
      ?.value,
    "2026-03-26",
  );
  assert.equal(
    buildDateSuggestions("today", { timezone: "America/New_York", now: lateUTC, mode: "date" })[0]
      ?.value,
    "2026-03-24",
  );
  assert.equal(
    buildDateSuggestions("", { timezone: "Asia/Dubai", now: lateUTC, mode: "date" })[0]?.value,
    "2026-03-25",
  );
  assert.equal(
    buildDateRangeSuggestions("last 7 days", { timezone: "Asia/Dubai", now: lateUTC, mode: "date" })[0]
      ?.endValue,
    "2026-03-25",
  );
});

test("B2: dotted meridiem formats (a.m. / p.m.) are parsed as times", () => {
  assert.equal(first("6 p.m.", { mode: "datetime" })?.label, "Mar 24, 2026 - 6:00 PM (Asia/Dubai)");
  assert.equal(
    first("6:30 a.m.", { mode: "datetime" })?.label,
    "Mar 24, 2026 - 6:30 AM (Asia/Dubai)",
  );
  assert.equal(first("6p.m.", { mode: "datetime" })?.label, "Mar 24, 2026 - 6:00 PM (Asia/Dubai)");
  assert.equal(
    first("Mar 6 6:30p.m.", { mode: "datetime" })?.label,
    "Mar 6, 2026 - 6:30 PM (Asia/Dubai)",
  );
});

test("B4: single-letter weekday prefixes work and single-digit minutes are ignored", () => {
  assert.equal(first("f", { mode: "date" })?.label, "Past Friday, Mar 20, 2026");
  assert.equal(first("m", { mode: "date" })?.label, "Past Monday, Mar 23, 2026");
  assert.ok(labels("s", { mode: "date" }).some((l) => l.includes("Sunday")));
  assert.ok(labels("s", { mode: "date" }).some((l) => l.includes("Saturday")));
  // Month + day still works normally when a day number is present
  assert.equal(first("f 6", { mode: "date" })?.label, "Feb 6, 2026");
  // Single-digit minute mid-typing (6:5) is not treated as 6:05
  assert.deepEqual(labels("6:5", { mode: "datetime" }), []);
  assert.deepEqual(labels("6:5pm", { mode: "datetime" }), []);
  assert.equal(first("6:05pm", { mode: "datetime" })?.label, "Mar 24, 2026 - 6:05 PM (Asia/Dubai)");
});

test("B12: pre-1970 milliseconds format cleanly and allowMilliseconds implies seconds", () => {
  const pre1970 = isoToDisplayLabel("1969-12-31T23:59:59.250Z", {
    mode: "datetime",
    timezone: "UTC",
    allowSeconds: true,
    allowMilliseconds: true,
  });
  assert.equal(pre1970, "Dec 31, 1969 - 11:59:59.250 PM (UTC)");

  assert.deepEqual(labels("6:00:30.25", { mode: "datetime", allowMilliseconds: true }), [
    "Mar 24, 2026 - 6:00:30.250 AM (Asia/Dubai)",
    "Mar 24, 2026 - 6:00:30.250 PM (Asia/Dubai)",
  ]);
});

test("B3: DST spring-forward rejects explicit gap times with detail and shifts midnight start-of-day", () => {
  // 2026-03-08 02:00 -> 03:00 in America/New_York
  assert.deepEqual(
    buildDateSuggestions("Mar 8 2026 2:30am", {
      mode: "datetime",
      timezone: "America/New_York",
      now: NOW,
    }),
    [],
  );
  const gapValidation = validateDateInput("Mar 8 2026 2:30am", {
    mode: "datetime",
    timezone: "America/New_York",
    now: NOW,
  });
  assert.equal(gapValidation.isValid, false);
  assert.equal(gapValidation.reason, "invalid");
  assert.equal(gapValidation.invalidDetail, "dst_gap");
  assert.equal(
    gapValidation.message,
    "Invalid time (skipped for daylight saving in America/New_York)",
  );

  // Local ISO without offset also rejects DST gap
  const isoGap = validateDateInput("2026-03-08T02:30:00", {
    mode: "datetime",
    timezone: "America/New_York",
    now: NOW,
  });
  assert.equal(isoGap.isValid, false);
  assert.equal(isoGap.invalidDetail, "dst_gap");

  // Ambiguous 2:30 keeps the valid PM suggestion and drops only the invalid AM gap
  const ambiguousGap = buildDateSuggestions("Mar 8 2026 2:30", {
    mode: "datetime",
    timezone: "America/New_York",
    now: NOW,
  });
  assert.deepEqual(
    ambiguousGap.map((s) => s.label),
    ["Mar 8, 2026 - 2:30 PM (America/New_York)"],
  );

  // Midnight-DST timezone (America/Havana springs 00:00 -> 01:00 on 2026-03-08) still supports start-of-day
  const havanaStart = buildDateSuggestions("Mar 8 2026", {
    mode: "datetime",
    timeFavor: "start",
    timezone: "America/Havana",
    now: NOW,
  })[0];
  assert.ok(havanaStart);
  assert.equal(havanaStart.value, "2026-03-08T05:00:00.000Z");
  assert.equal(havanaStart.hour, 1);
  assert.equal(havanaStart.label, "Mar 8, 2026 - start of day (America/Havana)");
});

test("validateDateInput reports specific invalidDetail/message for invalid calendar dates and out-of-bounds", () => {
  for (const input of [
    "Feb 30",
    "Apr 31",
    "Feb 29 2025",
    "2026-02-30",
    "13/13/2026",
    "Feb 0",
    "Feb 32 2026",
    "2026-02-30T10:00:00Z",
  ]) {
    const res = validateDateInput(input, { ...BASE, mode: "date" });
    assert.equal(res.isValid, false, input);
    assert.equal(res.reason, "invalid", input);
    assert.equal(res.invalidDetail, "invalid_date", input);
    assert.equal(res.message, "Invalid calendar date", input);
  }

  const outOfBounds = validateDateInput("Mar 6 2026", {
    ...BASE,
    mode: "date",
    minValue: "2026-03-10",
  });
  assert.equal(outOfBounds.isValid, false);
  assert.equal(outOfBounds.invalidDetail, "out_of_bounds");
  assert.equal(outOfBounds.message, "Outside allowed date range");

  const isoOutOfBounds = validateDateInput("2026-03-06T12:00:00.000Z", {
    ...BASE,
    mode: "datetime",
    minValue: "2026-03-10T00:00:00.000Z",
  });
  assert.equal(isoOutOfBounds.isValid, false);
  assert.equal(isoOutOfBounds.invalidDetail, "out_of_bounds");
  assert.equal(isoOutOfBounds.message, "Outside allowed date range");

  const invertedBounds = validateDateInput("Mar 6", {
    ...BASE,
    mode: "date",
    minValue: "2026-03-10",
    maxValue: "2026-03-01",
  });
  assert.equal(invertedBounds.isValid, false);
  assert.equal(invertedBounds.invalidDetail, "out_of_bounds");

  // Unrecognized or partial inputs stay generic (no false invalid_date)
  for (const input of ["banana", "202"]) {
    const res = validateDateInput(input, { ...BASE, mode: "date" });
    assert.equal(res.isValid, false, input);
    assert.equal(res.invalidDetail, null, input);
    assert.equal(res.message, null, input);
  }
});

test("U2: getDateGhostCompletion suggests inline word tails without disrupting complete input", () => {
  assert.equal(getDateGhostCompletion("tom"), "orrow");
  assert.equal(getDateGhostCompletion("TOM"), "ORROW");
  assert.equal(getDateGhostCompletion("Tom"), "orrow");
  assert.equal(getDateGhostCompletion("next fr"), "iday");
  assert.equal(getDateGhostCompletion("30 d"), "ays");
  assert.equal(getDateGhostCompletion("1 w"), "eek");
  assert.equal(getDateGhostCompletion("30 days a"), "go");
  assert.equal(getDateGhostCompletion("febr"), "uary");
  assert.equal(getDateGhostCompletion("tomorrow"), "");
  assert.equal(getDateGhostCompletion("tom "), "");
  assert.equal(getDateGhostCompletion(""), "");
  assert.equal(getDateGhostCompletion("2026"), "");
});

test("U4: QWERTY typo tolerance, shorthands, eod/sod, and range connectors", () => {
  // QWERTY-weighted typos on weekdays, months, relative words, and modifiers
  assert.equal(first("fridsy", { mode: "date" })?.label, "Past Friday, Mar 20, 2026");
  assert.equal(first("thirsday", { mode: "date" })?.label, "Past Thursday, Mar 19, 2026");
  assert.equal(first("tomorrpw", { mode: "date" })?.value, "2026-03-25");
  assert.equal(first("tdoay", { mode: "date" })?.value, "2026-03-24");
  assert.equal(first("yestreday", { mode: "date" })?.value, "2026-03-23");
  assert.equal(first("nxet friday", { mode: "date" })?.label, "Upcoming Friday, Mar 27, 2026");
  assert.equal(first("lsat monday", { mode: "date" })?.label, "Past Monday, Mar 23, 2026");

  // Relative day shorthands
  assert.equal(first("tdy", { mode: "date" })?.value, "2026-03-24");
  assert.equal(first("2day", { mode: "date" })?.value, "2026-03-24");
  assert.equal(first("tmr", { mode: "date" })?.value, "2026-03-25");
  assert.equal(first("tmrrw", { mode: "date" })?.value, "2026-03-25");
  assert.equal(first("2mrw", { mode: "date" })?.value, "2026-03-25");
  assert.equal(first("ydy", { mode: "date" })?.value, "2026-03-23");
  assert.equal(first("ystrdy", { mode: "date" })?.value, "2026-03-23");

  // eod / sod boundary shorthands (both paired with a date and standalone)
  const mar6Eod = first("Mar 6 eod", { mode: "datetime", timeFavor: "start" });
  assert.equal(mar6Eod?.value, "2026-03-06T19:59:59.999Z");
  assert.equal(mar6Eod?.inferredBoundary, "endOfDay");

  const todaySod = first("today sod", { mode: "datetime", timeFavor: "end" });
  assert.equal(todaySod?.value, "2026-03-23T20:00:00.000Z");
  assert.equal(todaySod?.inferredBoundary, "startOfDay");

  const bareEod = first("eod", { mode: "datetime", timeFavor: "start" });
  assert.equal(bareEod?.value, "2026-03-24T19:59:59.999Z");
  assert.equal(bareEod?.inferredBoundary, "endOfDay");

  const rangeToEod = firstRange("Mar 6 9am to eod", { mode: "datetime" });
  assert.equal(rangeToEod?.startValue, "2026-03-06T05:00:00.000Z");
  assert.equal(rangeToEod?.endValue, "2026-03-06T19:59:59.999Z");

  // Range connectors & typo tolerance
  for (const input of [
    "Mar 6 -> Mar 8",
    "Mar 6 til Mar 8",
    "Mar 6 till Mar 8",
    "Mar 6 thru Mar 8",
    "Mar 6 through Mar 8",
    "Mar 6 – Mar 8",
    "Mar 6 — Mar 8",
    "Mar 6 untul Mar 8",
    "Mar 6 thorugh Mar 8",
    "Mar 6 throught Mar 8",
  ]) {
    const out = firstRange(input, { mode: "date" });
    assert.equal(out?.startValue, "2026-03-06", input);
    assert.equal(out?.endValue, "2026-03-08", input);
  }
});

test("U5: concise range labels format cleanly and round-trip accurately", () => {
  const sameMonth = firstRange("Mar 6 to Mar 8", { mode: "date" });
  assert.equal(sameMonth?.label, "Mar 6 – 8, 2026");

  const sameMonthOtherYear = firstRange("Jul 6 2027 to Jul 8 2027", { mode: "date" });
  assert.equal(sameMonthOtherYear?.label, "Jul 6 – 8, 2027");

  const sameYear = firstRange("Feb 23 to Mar 24", { mode: "date" });
  assert.equal(sameYear?.label, "Feb 23 – Mar 24, 2026");

  const crossYear = firstRange("Dec 25 to Jan 5", { mode: "date" });
  assert.equal(crossYear?.label, "Dec 25, 2026 – Jan 5, 2027");

  const sameDay = firstRange("Mar 6 to Mar 6", { mode: "date" });
  assert.equal(sameDay?.label, "Mar 6, 2026");

  const sameDayDatetime = firstRange("Mar 6 9am to 5pm", { mode: "datetime" });
  assert.equal(sameDayDatetime?.label, "Mar 6, 2026 - 9:00 AM – 5:00 PM (Asia/Dubai)");

  const sameDayBoundary = firstRange("Mar 6 to Mar 6", { mode: "datetime" });
  assert.equal(sameDayBoundary?.label, "Mar 6, 2026 - start of day – end of day (Asia/Dubai)");

  const multiDayDatetime = firstRange("Mar 6 to Mar 8", { mode: "datetime" });
  assert.equal(
    multiDayDatetime?.label,
    "Mar 6, 2026 - start of day to Mar 8, 2026 - end of day (Asia/Dubai)",
  );

  // Round-trip every emitted range label back through buildDateRangeSuggestions
  for (const sample of [sameMonth, sameMonthOtherYear, sameYear, crossYear]) {
    assert.ok(sample);
    const reparsed = firstRange(sample.label, { mode: "date" });
    assert.equal(reparsed?.startValue, sample.startValue, sample.label);
    assert.equal(reparsed?.endValue, sample.endValue, sample.label);
  }
  for (const sample of [sameDayDatetime, sameDayBoundary, multiDayDatetime]) {
    assert.ok(sample);
    const reparsed = firstRange(sample.label, { mode: "datetime" });
    assert.equal(reparsed?.startValue, sample.startValue, sample.label);
    assert.equal(reparsed?.endValue, sample.endValue, sample.label);
  }

  // Cross-timezone compact datetime range round-trips accurately
  const crossTzSameDay = firstRange("Mar 6, 2026 - 9:00 PM – 11:00 PM (America/New_York)", {
    mode: "datetime",
  });
  assert.equal(crossTzSameDay?.startValue, "2026-03-07T02:00:00.000Z");
  assert.equal(crossTzSameDay?.endValue, "2026-03-07T04:00:00.000Z");

  const crossTzMultiDay = firstRange(
    "Mar 6, 2026 - start of day to Mar 8, 2026 - end of day (America/New_York)",
    { mode: "datetime" },
  );
  assert.equal(crossTzMultiDay?.startValue, "2026-03-06T05:00:00.000Z");
  assert.equal(crossTzMultiDay?.endValue, "2026-03-09T03:59:59.999Z");
});

test("A1: weekday modifiers (previous/prev/this/upcoming/following) and ambiguous multi-options", () => {
  // NOW is Tue Mar 24, 2026
  // "next friday" offers both this coming Friday (Mar 27) and next week's Friday (Apr 3)
  assert.deepEqual(
    buildDateSuggestions("next friday", { ...BASE, mode: "date" }).map((s) => [s.value, s.hint]),
    [
      ["2026-03-27", "in 3 days"],
      ["2026-04-03", "in 10 days"],
    ],
  );
  assert.equal(first("upcoming friday", { mode: "date" })?.value, "2026-03-27");
  assert.equal(first("following friday", { mode: "date" })?.value, "2026-03-27");
  assert.equal(first("upcming friday", { mode: "date" })?.value, "2026-03-27");

  // "last monday" / "previous monday" / "prev monday" offer both most recent (Mar 23) and last week's (Mar 16)
  assert.deepEqual(
    buildDateSuggestions("last monday", { ...BASE, mode: "date" }).map((s) => [s.value, s.hint]),
    [
      ["2026-03-23", "yesterday"],
      ["2026-03-16", "8 days ago"],
    ],
  );
  assert.deepEqual(
    buildDateSuggestions("previous monday", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-03-23", "2026-03-16"],
  );
  assert.equal(first("prev monday", { mode: "date" })?.value, "2026-03-23");
  assert.equal(first("previus monday", { mode: "date" })?.value, "2026-03-23");

  // "this <weekday>"
  assert.deepEqual(
    buildDateSuggestions("this tuesday", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-03-24"],
  );
  assert.deepEqual(
    buildDateSuggestions("this friday", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-03-27"],
  );
  assert.deepEqual(
    buildDateSuggestions("this monday", { ...BASE, mode: "date", dayFavor: "past" }).map(
      (s) => s.value,
    ),
    ["2026-03-23", "2026-03-30"],
  );
  assert.deepEqual(
    buildDateSuggestions("this monday", { ...BASE, mode: "date", dayFavor: "future" }).map(
      (s) => s.value,
    ),
    ["2026-03-30", "2026-03-23"],
  );

  // "next week" / "last week" in single-date mode offer both +/-7 days and Monday start of that week
  assert.deepEqual(
    buildDateSuggestions("next week", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-03-31", "2026-03-30"],
  );
  assert.deepEqual(
    buildDateSuggestions("last week", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-03-17", "2026-03-16"],
  );
});

test("A2: yearless month+day that has passed offers both current and upcoming year ranked by dayFavor", () => {
  // NOW is Mar 24, 2026 -> "Jan 5" has passed
  assert.deepEqual(
    buildDateSuggestions("Jan 5", { ...BASE, mode: "date", dayFavor: "past" }).map((s) => [
      s.value,
      s.hint,
    ]),
    [
      ["2026-01-05", "3 months ago"],
      ["2027-01-05", "in 9 months"],
    ],
  );
  assert.deepEqual(
    buildDateSuggestions("Jan 5", { ...BASE, mode: "date", dayFavor: "future" }).map((s) => s.value),
    ["2027-01-05", "2026-01-05"],
  );
  // Filtered cleanly by minValue (future-only booking fields)
  assert.deepEqual(
    buildDateSuggestions("Jan 5", { ...BASE, mode: "date", minValue: "2026-03-24" }).map(
      (s) => s.value,
    ),
    ["2027-01-05"],
  );
  // Future month+day in current year only emits current year
  assert.deepEqual(
    buildDateSuggestions("Nov 15", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-11-15"],
  );
});

test("A3: relative distance and range duration hints", () => {
  assert.equal(first("today", { mode: "date" })?.hint, "today");
  assert.equal(first("tomorrow", { mode: "date" })?.hint, "tomorrow");
  assert.equal(first("yesterday", { mode: "date" })?.hint, "yesterday");
  assert.equal(first("Mar 6", { mode: "date" })?.hint, "18 days ago");
  assert.equal(first("6pm", { mode: "datetime" })?.hint, "in 6 hours");
  assert.equal(first("6am", { mode: "datetime" })?.hint, "6 hours ago");
  assert.equal(firstRange("Mar 6 to Mar 8", { mode: "date" })?.hint, "3 days");
  assert.equal(firstRange("last 30 days", { mode: "date" })?.hint, "30 days");
  assert.equal(firstRange("Mar 6 9am to 5pm", { mode: "datetime" })?.hint, "8 hours");
  assert.equal(firstRange("Mar 6 9am to 10:30am", { mode: "datetime" })?.hint, "1h 30m");
});

test("M1: future offsets and hyphenated named dates", () => {
  // Future offsets
  assert.equal(first("in 3 days", { mode: "date" })?.value, "2026-03-27");
  assert.equal(first("in 3d", { mode: "date" })?.value, "2026-03-27");
  assert.equal(first("2 weeks from today", { mode: "date" })?.value, "2026-04-07");
  assert.equal(first("2wk from now", { mode: "date" })?.value, "2026-04-07");
  assert.equal(first("3 months from now", { mode: "date" })?.value, "2026-06-24");
  assert.equal(first("1 year from now", { mode: "date" })?.value, "2027-03-24");
  assert.equal(first("5 days later", { mode: "date" })?.value, "2026-03-29");
  assert.equal(
    first("in 3 days 5pm", { mode: "datetime" })?.label,
    "Mar 27, 2026 - 5:00 PM (Asia/Dubai)",
  );

  // Hyphenated / slashed / dotted named dates
  assert.equal(first("6-Mar-2026", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("06-Mar-26", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("2026-Mar-06", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("Mar-6-2026", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("6/Mar/2026", { mode: "date" })?.value, "2026-03-06");
  assert.equal(first("6-Mar-2026 5pm", { mode: "datetime" })?.value, "2026-03-06T13:00:00.000Z");
  assert.deepEqual(
    buildDateSuggestions("6-Mar", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-03-06", "2027-03-06"],
  );
  assert.equal(validateDateInput("30-Feb-2026", { ...BASE, mode: "date" }).invalidDetail, "invalid_date");
});

test("M2: date-range presets, more separators, and reversed ranges", () => {
  // NOW is Tue Mar 24, 2026 (ISO week: Mon Mar 23 – Sun Mar 29)
  // Forward rolling presets
  const next7 = firstRange("next 7 days", { mode: "date" });
  assert.equal(next7?.startValue, "2026-03-24");
  assert.equal(next7?.endValue, "2026-03-30");
  assert.equal(next7?.hint, "7 days");

  const next2w = firstRange("next 2 weeks", { mode: "date" });
  assert.equal(next2w?.startValue, "2026-03-24");
  assert.equal(next2w?.endValue, "2026-04-06");
  assert.equal(next2w?.hint, "14 days");

  // Calendar period presets
  const thisWeek = firstRange("this week", { mode: "date" });
  assert.equal(thisWeek?.startValue, "2026-03-23");
  assert.equal(thisWeek?.endValue, "2026-03-29");

  const lastWeek = firstRange("last week", { mode: "date" });
  assert.equal(lastWeek?.startValue, "2026-03-16");
  assert.equal(lastWeek?.endValue, "2026-03-22");

  const nextWeek = firstRange("next week", { mode: "date" });
  assert.equal(nextWeek?.startValue, "2026-03-30");
  assert.equal(nextWeek?.endValue, "2026-04-05");

  const thisWeekend = firstRange("this weekend", { mode: "date" });
  assert.equal(thisWeekend?.startValue, "2026-03-28");
  assert.equal(thisWeekend?.endValue, "2026-03-29");
  assert.equal(thisWeekend?.hint, "2 days");

  const thisMonth = firstRange("this month", { mode: "date" });
  assert.equal(thisMonth?.startValue, "2026-03-01");
  assert.equal(thisMonth?.endValue, "2026-03-31");

  const lastMonth = firstRange("last month", { mode: "date" });
  assert.equal(lastMonth?.startValue, "2026-02-01");
  assert.equal(lastMonth?.endValue, "2026-02-28");

  const nextYear = firstRange("next year", { mode: "date" });
  assert.equal(nextYear?.startValue, "2027-01-01");
  assert.equal(nextYear?.endValue, "2027-12-31");

  // Quarters & to-date presets
  const q1 = firstRange("Q1", { mode: "date" });
  assert.equal(q1?.startValue, "2026-01-01");
  assert.equal(q1?.endValue, "2026-03-31");

  const q3_2025 = firstRange("Q3 2025", { mode: "date" });
  assert.equal(q3_2025?.startValue, "2025-07-01");
  assert.equal(q3_2025?.endValue, "2025-09-30");

  const ytd = firstRange("YTD", { mode: "date" });
  assert.equal(ytd?.startValue, "2026-01-01");
  assert.equal(ytd?.endValue, "2026-03-24");

  const mtd = firstRange("MTD", { mode: "date" });
  assert.equal(mtd?.startValue, "2026-03-01");
  assert.equal(mtd?.endValue, "2026-03-24");

  const wtd = firstRange("WTD", { mode: "date" });
  assert.equal(wtd?.startValue, "2026-03-23");
  assert.equal(wtd?.endValue, "2026-03-24");

  // Additional separators
  for (const input of [
    "from Mar 6 to Mar 8",
    "between Mar 6 and Mar 8",
    "Mar 6..Mar 8",
    "Mar 6 .. Mar 8",
    "Mar 6-8",
    "6-8 Mar",
  ]) {
    const out = firstRange(input, { mode: "date" });
    assert.equal(out?.startValue, "2026-03-06", input);
    assert.equal(out?.endValue, "2026-03-08", input);
  }

  const compactWithYear = firstRange("Mar 6-8 2027", { mode: "date" });
  assert.equal(compactWithYear?.startValue, "2027-03-06");
  assert.equal(compactWithYear?.endValue, "2027-03-08");

  const yearSpan = firstRange("2020-2022", { mode: "date" });
  assert.equal(yearSpan?.startValue, "2020-01-01");
  assert.equal(yearSpan?.endValue, "2022-12-31");

  // Reversed same-month range offers swapped suggestion first
  const reversedSameMonth = firstRange("Mar 8 to Mar 6", { mode: "date" });
  assert.equal(reversedSameMonth?.startValue, "2026-03-06");
  assert.equal(reversedSameMonth?.endValue, "2026-03-08");
  assert.equal(reversedSameMonth?.hint, "3 days (swapped)");
});

test("M1: month-only inputs suggest start/end of month in point mode and full month in range mode", () => {
  // Single-date mode with explicit year
  const mar2027Start = buildDateSuggestions("March 2027", { ...BASE, mode: "date", timeFavor: "start" });
  assert.deepEqual(
    mar2027Start.map((s) => [s.value, s.inferredBoundary]),
    [
      ["2027-03-01", "startOfMonth"],
      ["2027-03-31", "endOfMonth"],
    ],
  );
  assert.ok(mar2027Start[0]?.hint.startsWith("start of month"));
  assert.ok(mar2027Start[1]?.hint.startsWith("end of month"));

  // timeFavor="end" puts end of month first
  const mar2027End = buildDateSuggestions("Mar 2027", { ...BASE, mode: "date", timeFavor: "end" });
  assert.deepEqual(
    mar2027End.map((s) => s.value),
    ["2027-03-31", "2027-03-01"],
  );

  // Datetime mode uses startOfMonth / endOfMonth boundaries
  const dtMar2027 = buildDateSuggestions("March 2027", { ...BASE, mode: "datetime" });
  assert.equal(dtMar2027[0]?.label, "Mar 1, 2027 - start of month (Asia/Dubai)");
  assert.equal(dtMar2027[1]?.label, "Mar 31, 2027 - end of month (Asia/Dubai)");

  // Yearless current/future month
  assert.deepEqual(
    buildDateSuggestions("March", { ...BASE, mode: "date" }).map((s) => s.value),
    ["2026-03-01", "2026-03-31"],
  );

  // Yearless passed month offers both current and next year ranked by dayFavor
  assert.deepEqual(
    buildDateSuggestions("January", { ...BASE, mode: "date", dayFavor: "future" }).map((s) => s.value),
    ["2027-01-01", "2027-01-31", "2026-01-01", "2026-01-31"],
  );

  // Partial mid-word prefix ("febr") does not trigger month-only (preserves ghost-text Tab completion)
  assert.deepEqual(labels("febr", { mode: "date" }), []);

  // Range mode resolves month-only directly to the full month span
  const mar2027Range = firstRange("March 2027", { mode: "date" });
  assert.equal(mar2027Range?.startValue, "2027-03-01");
  assert.equal(mar2027Range?.endValue, "2027-03-31");
  assert.equal(mar2027Range?.label, "Mar 1 – 31, 2027");
  assert.equal(mar2027Range?.hint, "31 days");

  const feb2024Range = firstRange("2024 Feb", { mode: "date" });
  assert.equal(feb2024Range?.startValue, "2024-02-01");
  assert.equal(feb2024Range?.endValue, "2024-02-29");
  assert.equal(feb2024Range?.hint, "29 days");

  const janFutureRange = firstRange("January", { mode: "date", dayFavor: "future" });
  assert.equal(janFutureRange?.startValue, "2027-01-01");
  assert.equal(janFutureRange?.endValue, "2027-01-31");
});

test("M1: period boundaries (start/end of week/month/year, modifiers, shorthands, and ranges)", () => {
  // NOW is Tue Mar 24, 2026 -> ISO week is Mon Mar 23 .. Sun Mar 29
  assert.equal(first("start of week", { mode: "date" })?.value, "2026-03-23");
  assert.equal(first("beginning of the week", { mode: "date" })?.value, "2026-03-23");
  assert.equal(first("end of week", { mode: "date" })?.value, "2026-03-29");
  assert.equal(first("start of month", { mode: "date" })?.value, "2026-03-01");
  assert.equal(first("end of month", { mode: "date" })?.value, "2026-03-31");
  assert.equal(first("end of the month", { mode: "date" })?.value, "2026-03-31");
  assert.equal(first("start of year", { mode: "date" })?.value, "2026-01-01");
  assert.equal(first("end of year", { mode: "date" })?.value, "2026-12-31");

  // Shorthands
  assert.equal(first("sow", { mode: "date" })?.value, "2026-03-23");
  assert.equal(first("eow", { mode: "date" })?.value, "2026-03-29");
  assert.equal(first("som", { mode: "date" })?.value, "2026-03-01");
  assert.equal(first("eom", { mode: "date" })?.value, "2026-03-31");
  assert.equal(first("soy", { mode: "date" })?.value, "2026-01-01");
  assert.equal(first("eoy", { mode: "date" })?.value, "2026-12-31");

  // Relative period modifiers & named periods
  assert.equal(first("start of next month", { mode: "date" })?.value, "2026-04-01");
  assert.equal(first("end of next month", { mode: "date" })?.value, "2026-04-30");
  assert.equal(first("end of last month", { mode: "date" })?.value, "2026-02-28");
  assert.equal(first("start of last week", { mode: "date" })?.value, "2026-03-16");
  assert.equal(first("end of next week", { mode: "date" })?.value, "2026-04-05");
  assert.equal(first("start of next year", { mode: "date" })?.value, "2027-01-01");
  assert.equal(first("end of last year", { mode: "date" })?.value, "2025-12-31");
  assert.equal(first("end of feb 2028", { mode: "date" })?.value, "2028-02-29");
  assert.equal(first("start of 2027", { mode: "date" })?.value, "2027-01-01");
  assert.equal(first("end of q1", { mode: "date" })?.value, "2026-03-31");
  assert.equal(first("start of q3 2027", { mode: "date" })?.value, "2027-07-01");

  // Datetime mode applies start/end boundary times & round-trips emitted labels cleanly
  const eomDt = first("end of month", { mode: "datetime", timeFavor: "start" });
  assert.equal(eomDt?.label, "Mar 31, 2026 - end of month (Asia/Dubai)");
  assert.equal(eomDt?.hour, 23);
  assert.equal(eomDt?.minute, 59);
  assert.equal(first(eomDt?.label || "", { mode: "datetime" })?.value, eomDt?.value);

  const eowDt = first("end of week", { mode: "datetime", timeFavor: "start" });
  assert.equal(eowDt?.label, "Mar 29, 2026 - end of week (Asia/Dubai)");
  assert.equal(eowDt?.hour, 23);
  assert.equal(first(eowDt?.label || "", { mode: "datetime" })?.value, eowDt?.value);

  // Explicit time overrides boundary time on period boundaries
  const eom5pm = first("end of month 5pm", { mode: "datetime" });
  assert.equal(eom5pm?.label, "Mar 31, 2026 - 5:00 PM (Asia/Dubai)");

  // Composes naturally inside ranges
  const weekRange = firstRange("start of week to end of week", { mode: "date" });
  assert.equal(weekRange?.startValue, "2026-03-23");
  assert.equal(weekRange?.endValue, "2026-03-29");

  const toEoy = firstRange("today to end of year", { mode: "date" });
  assert.equal(toEoy?.startValue, "2026-03-24");
  assert.equal(toEoy?.endValue, "2026-12-31");

  // Ghost completion after "of"
  assert.equal(getDateGhostCompletion("end of m"), "onth");
  assert.equal(getDateGhostCompletion("start of w"), "eek");
});

test("M1: word numbers in single-date offsets and rolling range presets", () => {
  // Past offsets
  assert.equal(first("two weeks ago", { mode: "date" })?.value, "2026-03-10");
  assert.equal(first("a month ago", { mode: "date" })?.value, "2026-02-24");
  assert.equal(first("one year ago", { mode: "date" })?.value, "2025-03-24");
  assert.equal(first("twenty-one days ago", { mode: "date" })?.value, "2026-03-03");
  assert.equal(first("twenty one days ago", { mode: "date" })?.value, "2026-03-03");
  assert.equal(first("a couple of weeks ago", { mode: "date" })?.value, "2026-03-10");

  // Future offsets
  assert.equal(first("five days from now", { mode: "date" })?.value, "2026-03-29");
  assert.equal(first("two weeks from today", { mode: "date" })?.value, "2026-04-07");
  assert.equal(first("in a week", { mode: "date" })?.value, "2026-03-31");
  assert.equal(first("in three months", { mode: "date" })?.value, "2026-06-24");
  assert.equal(first("ten days later", { mode: "date" })?.value, "2026-04-03");

  // With time in datetime mode
  assert.equal(
    first("two weeks ago 5pm", { mode: "datetime" })?.label,
    "Mar 10, 2026 - 5:00 PM (Asia/Dubai)",
  );

  // Rolling range presets with word numbers
  const lastTwoWeeks = firstRange("last two weeks", { mode: "date" });
  assert.equal(lastTwoWeeks?.startValue, "2026-03-11");
  assert.equal(lastTwoWeeks?.endValue, "2026-03-24");

  const nextFiveDays = firstRange("next five days", { mode: "date" });
  assert.equal(nextFiveDays?.startValue, "2026-03-24");
  assert.equal(nextFiveDays?.endValue, "2026-03-28");

  const aMonthAgoRange = firstRange("a month ago to today", { mode: "date" });
  assert.equal(aMonthAgoRange?.startValue, "2026-02-24");
  assert.equal(aMonthAgoRange?.endValue, "2026-03-24");

  // Ghost completion after word numbers
  assert.equal(getDateGhostCompletion("two w"), "eeks");
  assert.equal(getDateGhostCompletion("a m"), "onth");
  assert.equal(getDateGhostCompletion("five d"), "ays");
});

test("M1/M3: noon, midday, and midnight time keywords (standalone, paired with dates, and in ranges)", () => {
  // Standalone in datetime mode
  assert.equal(first("noon", { mode: "datetime" })?.label, "Mar 24, 2026 - 12:00 PM (Asia/Dubai)");
  assert.equal(first("midday", { mode: "datetime" })?.label, "Mar 24, 2026 - 12:00 PM (Asia/Dubai)");
  assert.equal(
    first("midnight", { mode: "datetime" })?.label,
    "Mar 24, 2026 - 12:00 AM (Asia/Dubai)",
  );

  // Paired with dates and optional "at" connector
  assert.equal(
    first("tomorrow noon", { mode: "datetime" })?.label,
    "Mar 25, 2026 - 12:00 PM (Asia/Dubai)",
  );
  assert.equal(
    first("tomorrow at noon", { mode: "datetime" })?.label,
    "Mar 25, 2026 - 12:00 PM (Asia/Dubai)",
  );
  assert.equal(
    first("Mar 6 midnight", { mode: "datetime" })?.label,
    "Mar 6, 2026 - 12:00 AM (Asia/Dubai)",
  );
  assert.equal(
    first("next friday at midnight", { mode: "datetime" })?.label,
    "Upcoming Friday, Mar 27, 2026 - 12:00 AM (Asia/Dubai)",
  );

  // Ranges (same-day and overnight rollover to next-day midnight)
  const noonTo5 = firstRange("noon to 5pm", { mode: "datetime" });
  assert.equal(noonTo5?.label, "Mar 24, 2026 - 12:00 PM – 5:00 PM (Asia/Dubai)");
  assert.equal(noonTo5?.hint, "5 hours");

  const overnightToMidnight = firstRange("Mar 6 9pm to midnight", { mode: "datetime" });
  assert.equal(
    overnightToMidnight?.label,
    "Mar 6, 2026 - 9:00 PM to Mar 7, 2026 - 12:00 AM (Asia/Dubai)",
  );
  assert.equal(overnightToMidnight?.hint, "3 hours");

  // Ghost completion: "mid" -> "night", while "no" still completes "november"
  assert.equal(getDateGhostCompletion("mid"), "night");
  assert.equal(getDateGhostCompletion("no"), "vember");
});
