import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";
import { h, render } from "preact";
import { useState } from "preact/hooks";
import PreactDatefield from "../dist/esm/PreactDatefield.js";
import { getCalendarMonthGrid } from "../lib/calendarUtils.js";
import { setupMiniDom } from "./helpers/miniDom.mjs";

// Load internal PreactCalendar directly in memory (not publicly exported)
const calendarBuild = await esbuild.build({
  entryPoints: [fileURLToPath(new URL("../lib/PreactCalendar.jsx", import.meta.url))],
  bundle: true,
  write: false,
  format: "esm",
  jsx: "automatic",
  jsxFactory: "h",
  jsxFragment: "Fragment",
  plugins: [
    {
      name: "test-resolver",
      setup(build) {
        build.onResolve({ filter: /\.css$/ }, (args) => ({ path: args.path, namespace: "css" }));
        build.onLoad({ filter: /.*/, namespace: "css" }, () => ({ contents: "", loader: "js" }));
        build.onResolve({ filter: /^preact(\/.*)?$/ }, async (args) => ({
          path: await import.meta.resolve(args.path),
          external: true,
        }));
      },
    },
  ],
});
const { default: PreactCalendar } = await import(
  `data:text/javascript;base64,${Buffer.from(calendarBuild.outputFiles[0].text).toString("base64")}`
);

const FIXED_NOW = new Date("2026-03-24T12:00:00+04:00");

test("U3: getCalendarMonthGrid generates accurate UTC grids across week starts, leap years, and year boundaries", () => {
  // March 2026 starts on Sunday (2026-03-01) — U5 always renders 6 rows for height stability
  const marSun = getCalendarMonthGrid(2026, 3, 0);
  assert.equal(marSun.length, 6);
  assert.equal(marSun[0][0].iso, "2026-03-01");
  assert.equal(marSun[0][0].inMonth, true);
  assert.equal(marSun[4][2].iso, "2026-03-31");
  assert.equal(marSun[4][3].iso, "2026-04-01");
  assert.equal(marSun[4][3].inMonth, false);
  assert.equal(marSun[5][6].iso, "2026-04-11");

  // Feb 2026 starts on Sunday (28 days = 4 weeks) still pads to 6 rows (U5)
  const feb2026 = getCalendarMonthGrid(2026, 2, 0);
  assert.equal(feb2026.length, 6);
  assert.equal(feb2026[0][0].iso, "2026-02-01");
  assert.equal(feb2026[3][6].iso, "2026-02-28");
  assert.equal(feb2026[4][0].inMonth, false);

  // March 2026 starting on Monday puts Feb 23..28 before Mar 1
  const marMon = getCalendarMonthGrid(2026, 3, 1);
  assert.equal(marMon[0][0].iso, "2026-02-23");
  assert.equal(marMon[0][0].inMonth, false);
  assert.equal(marMon[0][6].iso, "2026-03-01");
  assert.equal(marMon[0][6].inMonth, true);

  // Leap year Feb 2024 vs non-leap Feb 2025
  const feb2024 = getCalendarMonthGrid(2024, 2, 0).flat().filter((c) => c.inMonth);
  const feb2025 = getCalendarMonthGrid(2025, 2, 0).flat().filter((c) => c.inMonth);
  assert.equal(feb2024.length, 29);
  assert.equal(feb2024[28].iso, "2024-02-29");
  assert.equal(feb2025.length, 28);

  // January 2026 starts on Thursday -> leading cells belong to December 2025
  const jan2026 = getCalendarMonthGrid(2026, 1, 0);
  assert.equal(jan2026[0][0].iso, "2025-12-28");
  assert.equal(jan2026[0][0].inMonth, false);
  assert.equal(jan2026[0][4].iso, "2026-01-01");
});

test("U3: PreactCalendar roving-tabindex ARIA keyboard navigation and selection", async () => {
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);
  const changes = [];
  let closedCount = 0;

  try {
    render(
      h(PreactCalendar, {
        id: "cal",
        mode: "date",
        value: "2026-03-15",
        timezone: "Asia/Dubai",
        locale: "en-US",
        firstDayOfWeek: 0,
        now: FIXED_NOW,
        autoFocus: true,
        onChange: (v) => changes.push(v),
        onClose: () => {
          closedCount += 1;
        },
      }),
      container,
    );
    await dom.flush();

    const getDayBtn = (iso) => container.querySelector(`button[data-date="${iso}"]`);
    const mar15 = getDayBtn("2026-03-15");
    assert.ok(mar15);
    assert.equal(mar15.getAttribute("aria-pressed"), null, "A7: day button omits aria-pressed");
    assert.equal(
      mar15.parentElement.getAttribute("aria-selected"),
      "true",
      "A7: selected <td> carries aria-selected='true'",
    );
    assert.equal(mar15.tabIndex, 0);
    assert.equal(getDayBtn("2026-03-16").tabIndex, -1);
    assert.equal(dom.document.activeElement, mar15, "autoFocus focuses active day cell");

    const pressGridKey = async (key, extra = {}) => {
      const target = dom.document.activeElement || container.querySelector('[role="grid"]');
      const ev = new dom.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...extra });
      target.dispatchEvent(ev);
      await dom.flush();
      return ev;
    };

    // ArrowRight -> Mar 16
    await pressGridKey("ArrowRight");
    assert.equal(getDayBtn("2026-03-16").tabIndex, 0);
    assert.equal(dom.document.activeElement, getDayBtn("2026-03-16"));

    // ArrowDown -> Mar 23
    await pressGridKey("ArrowDown");
    assert.equal(getDayBtn("2026-03-23").tabIndex, 0);

    // Home -> Sunday Mar 22; End -> Saturday Mar 28
    await pressGridKey("Home");
    assert.equal(getDayBtn("2026-03-22").tabIndex, 0);
    await pressGridKey("End");
    assert.equal(getDayBtn("2026-03-28").tabIndex, 0);

    // PageDown -> Apr 28, 2026
    await pressGridKey("PageDown");
    assert.equal(getDayBtn("2026-04-28")?.tabIndex, 0);

    // Shift+PageUp -> Apr 28, 2025
    await pressGridKey("PageUp", { shiftKey: true });
    assert.equal(getDayBtn("2025-04-28")?.tabIndex, 0);

    // Click Apr 28, 2025
    getDayBtn("2025-04-28").dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.deepEqual(changes, ["2025-04-28"]);
    assert.equal(closedCount, 1);

    // Escape calls onClose
    await pressGridKey("Escape");
    assert.equal(closedCount, 2);

    // A2: Tab wraps cleanly between first and last focusable elements inside PreactCalendar
    const prevBtn = container.querySelector('button[aria-label="Previous month"]');
    const todayBtn = container.querySelector(".PreactCalendar-footerButton");
    assert.ok(prevBtn && todayBtn);
    prevBtn.focus();
    const shiftTab = new dom.KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    prevBtn.dispatchEvent(shiftTab);
    assert.equal(shiftTab.defaultPrevented, true);
    assert.equal(dom.document.activeElement, todayBtn, "Shift+Tab from first wraps to last");

    const fwdTab = new dom.KeyboardEvent("keydown", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });
    todayBtn.dispatchEvent(fwdTab);
    assert.equal(fwdTab.defaultPrevented, true);
    assert.equal(dom.document.activeElement, prevBtn, "Tab from last wraps to first");
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }
});

test("U3: PreactCalendar enforces minValue/maxValue bounds and disables Today when out of bounds", async () => {
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);
  const changes = [];

  try {
    render(
      h(PreactCalendar, {
        id: "cal-bounds",
        mode: "date",
        value: "2026-03-10",
        minValue: "2026-03-05",
        maxValue: "2026-03-20",
        timezone: "Asia/Dubai",
        locale: "en-US",
        now: FIXED_NOW, // Mar 24 -> outside maxValue!
        onChange: (v) => changes.push(v),
      }),
      container,
    );
    await dom.flush();

    const mar4 = container.querySelector('button[data-date="2026-03-04"]');
    const mar5 = container.querySelector('button[data-date="2026-03-05"]');
    const mar21 = container.querySelector('button[data-date="2026-03-21"]');
    assert.equal(mar4.getAttribute("aria-disabled"), "true");
    assert.equal(mar4.disabled, false, "A3: uses aria-disabled so roving focus keeps working");
    assert.equal(mar5.getAttribute("aria-disabled"), null);
    assert.equal(mar21.getAttribute("aria-disabled"), "true");

    mar4.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.deepEqual(changes, [], "disabled date cannot be selected");

    mar5.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.deepEqual(changes, ["2026-03-05"]);

    // A3: keyboard arrowing across disabled days keeps focusable roving tabindex intact
    mar5.focus();
    mar5.dispatchEvent(
      new dom.KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }),
    );
    await dom.flush();
    assert.equal(dom.document.activeElement, mar4);
    assert.equal(mar4.tabIndex, 0);

    const todayBtn = container.querySelector(".PreactCalendar-footerButton");
    assert.equal(todayBtn.disabled, true, "Today button disabled when outside bounds");

    // U4: prev/next buttons and out-of-range month options are disabled at min/max boundaries
    const prevBtn = container.querySelector('button[aria-label="Previous month"]');
    const nextBtn = container.querySelector('button[aria-label="Next month"]');
    assert.equal(prevBtn.disabled, true, "U4: Previous month disabled at minValue month");
    assert.equal(nextBtn.disabled, true, "U4: Next month disabled at maxValue month");

    const monthOptions = container.querySelector('select[aria-label="Month"]').querySelectorAll("option");
    assert.equal(monthOptions[1].disabled, true, "U4: Feb disabled when minValue is in Mar");
    assert.equal(monthOptions[2].disabled, false, "U4: Mar enabled");
    assert.equal(monthOptions[3].disabled, true, "U4: Apr disabled when maxValue is in Mar");
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }
});

test("U4: PreactCalendar clamps month when changing year across bounds and reports bound in time error", async () => {
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);

  try {
    function Wrapper() {
      const [val, setVal] = useState("2027-01-15T10:00:00.000Z");
      return h(PreactCalendar, {
        id: "cal-u4",
        mode: "datetime",
        value: val,
        minValue: "2026-05-10T10:00:00.000Z",
        maxValue: "2027-06-20T15:00:00.000Z",
        timezone: "UTC",
        locale: "en-US",
        now: FIXED_NOW,
        onChange: setVal,
      });
    }

    render(h(Wrapper, null), container);
    await dom.flush();

    // Currently viewing Jan 2027; prev and next are both enabled
    assert.equal(container.querySelector('button[aria-label="Previous month"]').disabled, false);
    assert.equal(container.querySelector('button[aria-label="Next month"]').disabled, false);

    // Changing Year to 2026 clamps Jan -> May 2026 (minDate's month) and disables Previous month
    const yearSelect = container.querySelector('select[aria-label="Year"]');
    yearSelect.value = "2026";
    yearSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();

    assert.equal(container.querySelector('select[aria-label="Month"]').value, "5");
    assert.equal(container.querySelector('button[aria-label="Previous month"]').disabled, true);

    // Picking a time before minValue on May 10 reports the exact min bound
    const may10 = container.querySelector('button[data-date="2026-05-10"]');
    may10.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    const hourSelect = container.querySelector('select[aria-label="Hour"]');
    hourSelect.value = "8";
    hourSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();

    const alert = container.querySelector('[role="alert"]');
    assert.equal(alert?.textContent, "Must be on or after May 10, 2026, 10:00 AM");
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }
});

test("A3/B2: PreactCalendar clamps initial focus into minValue and clears hidden :59 seconds except at 11:59 PM (end)", async () => {
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);
  const changes = [];

  try {
    // 1. A3: empty value with future minValue opens on minValue's month with minValue focused
    render(
      h(PreactCalendar, {
        id: "cal-clamp",
        mode: "date",
        value: "",
        minValue: "2026-05-10",
        timezone: "UTC",
        locale: "en-US",
        now: FIXED_NOW, // Mar 24 < May 10
        autoFocus: true,
        onChange: (v) => changes.push(v),
      }),
      container,
    );
    await dom.flush();
    const may10 = container.querySelector('button[data-date="2026-05-10"]');
    assert.ok(may10, "calendar opens on minValue month");
    assert.equal(may10.tabIndex, 0);
    assert.equal(dom.document.activeElement, may10);

    render(null, container);
    await dom.flush();

    // 2. B2: timeFavor="end" + allowSeconds=false clears hidden :59 on non-11:59 PM edits,
    //    but keeps 23:59:59.999 when selecting 11:59 PM
    render(
      h(PreactCalendar, {
        id: "cal-b2",
        mode: "datetime",
        timeFavor: "end",
        allowSeconds: false,
        value: "",
        timezone: "UTC",
        locale: "en-US",
        now: FIXED_NOW,
        onChange: (v) => changes.push(v),
      }),
      container,
    );
    await dom.flush();

    const hourSelect = container.querySelector('select[aria-label="Hour"]');
    const minuteSelect = container.querySelector('select[aria-label="Minute"]');
    // Change from initial 11:59 PM (23:59:59) -> 5:00 PM
    hourSelect.value = "5";
    hourSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();
    minuteSelect.value = "0";
    minuteSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();
    assert.equal(changes.at(-1), "2026-03-24T17:00:00.000Z", "no hidden :59 seconds at 5:00 PM");

    // Change back to 11:59 PM -> restores 23:59:59.999 end-of-day
    hourSelect.value = "11";
    hourSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();
    minuteSelect.value = "59";
    minuteSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();
    assert.equal(
      changes.at(-1),
      "2026-03-24T23:59:59.999Z",
      "11:59 PM with timeFavor=end snaps to 23:59:59.999",
    );
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }
});

test("U3: PreactCalendar datetime mode updates time controls and rejects DST spring-forward gaps", async () => {
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);
  const changes = [];

  try {
    function Wrapper() {
      const [val, setVal] = useState("2026-03-08T06:00:00.000Z"); // 1:00 AM EST
      return h(PreactCalendar, {
        id: "cal-dt",
        mode: "datetime",
        value: val,
        timezone: "America/New_York",
        locale: "en-US",
        now: FIXED_NOW,
        onChange: (next) => {
          changes.push(next);
          setVal(next);
        },
        onClose: () => {},
      });
    }

    render(h(Wrapper, null), container);
    await dom.flush();

    const hourSelect = container.querySelector('select[aria-label="Hour"]');
    const minuteSelect = container.querySelector('select[aria-label="Minute"]');
    assert.ok(hourSelect && minuteSelect);

    // A7 + U5: Time label includes short timezone (EST) and is linked via role="group", footer uses "Close"
    const timeLabel = container.querySelector("#cal-dt-calendar-time-label");
    const timeGroup = container.querySelector('[role="group"]');
    assert.ok(timeLabel?.textContent.startsWith("Time"));
    assert.ok(timeLabel?.textContent.includes("EST"), "U5: shows short timezone EST");
    assert.equal(timeGroup?.getAttribute("aria-labelledby"), "cal-dt-calendar-time-label");
    const closeBtn = container.querySelector(".PreactCalendar-footerButton--primary");
    assert.equal(closeBtn?.textContent, "Close", "U5: datetime footer button renamed to Close");

    // Change to 2:30 AM on 2026-03-08 in America/New_York (spring-forward gap!)
    minuteSelect.value = "30";
    minuteSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();
    assert.equal(changes.at(-1), "2026-03-08T06:30:00.000Z");

    hourSelect.value = "2";
    hourSelect.dispatchEvent(new dom.Event("change", { bubbles: true }));
    await dom.flush();
    const alert = container.querySelector('[role="alert"]');
    assert.ok(alert?.textContent.includes("daylight saving"), "DST gap error shown");
    assert.equal(changes.at(-1), "2026-03-08T06:30:00.000Z", "DST gap did not emit invalid ISO");

    // Switch to PM -> 2:30 PM EDT is valid (18:30Z) and short timezone updates to EDT
    const meridiemBtn = container.querySelector(".PreactCalendar-meridiemButton");
    meridiemBtn.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.equal(container.querySelector('[role="alert"]'), null);
    assert.equal(changes.at(-1), "2026-03-08T18:30:00.000Z");
    assert.ok(timeLabel?.textContent.includes("EDT"), "U5: short timezone updates across DST");
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }
});

test("U3: PreactDatefield enables calendar by default (lazy-mounted), allows showCalendar=false, and supports mobile tray switch", async () => {
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);
  const changes = [];

  try {
    // 1. With showCalendar={false}, no calendar button exists
    render(
      h(PreactDatefield, {
        id: "no-cal",
        mode: "date",
        showCalendar: false,
        value: "",
        onChange: () => {},
      }),
      container,
    );
    await dom.flush();
    assert.equal(container.querySelector(".PreactDatefield-calendarButton"), null);
    render(null, container);
    await dom.flush();

    // 2. By default (showCalendar=true), calendar button renders and calendar mounts lazily on click
    function Wrapper() {
      const [val, setVal] = useState("2026-03-10");
      return h(PreactDatefield, {
        id: "with-cal",
        mode: "date",
        timezone: "Asia/Dubai",
        locale: "en-US",
        value: val,
        onChange: (next) => {
          changes.push(next);
          setVal(next);
        },
      });
    }

    render(h(Wrapper, null), container);
    await dom.flush();

    const calBtn = container.querySelector(".PreactDatefield-calendarButton");
    assert.ok(calBtn, "calendar toggle button rendered by default");
    assert.equal(dom.document.querySelector("#with-cal-calendar"), null, "calendar not mounted yet");

    // Open calendar
    calBtn.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    const calEl = dom.document.querySelector("#with-cal-calendar");
    assert.ok(calEl, "calendar mounted when opened");
    assert.equal(dom.document.querySelector("#with-cal-options-listbox"), null);

    // Click Mar 18, 2026 -> commits, closes calendar, does NOT reopen autocomplete listbox
    const mar18 = calEl.querySelector('button[data-date="2026-03-18"]');
    mar18.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();

    assert.deepEqual(changes, ["2026-03-18"]);
    assert.equal(container.querySelector("#with-cal").value, "Mar 18, 2026");
    assert.equal(dom.document.querySelector("#with-cal-calendar"), null, "calendar closed on pick");
    assert.equal(
      dom.document.querySelector("#with-cal-options-listbox"),
      null,
      "autocomplete listbox stays closed after picking from calendar",
    );

    // Reopen calendar, then click outside on document.body -> dismisses calendar
    calBtn.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.ok(dom.document.querySelector("#with-cal-calendar"));

    dom.document.body.dispatchEvent(new dom.MouseEvent("mousedown", { bubbles: true }));
    await dom.flush();
    assert.equal(
      dom.document.querySelector("#with-cal-calendar"),
      null,
      "outside click closes calendar",
    );

    // Reopen calendar, then focus another element outside -> dismisses calendar
    calBtn.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.ok(dom.document.querySelector("#with-cal-calendar"));

    const otherInput = dom.document.createElement("input");
    dom.document.body.appendChild(otherInput);
    otherInput.focus();
    await dom.flush();
    assert.equal(
      dom.document.querySelector("#with-cal-calendar"),
      null,
      "focusing another element outside closes calendar",
    );

    // B3: typing invalid text, opening calendar, then clicking outside finalizes & reverts input
    const input = container.querySelector("#with-cal");
    input.focus();
    await dom.flush();
    input.value = "foo";
    input.dispatchEvent(new dom.Event("input", { bubbles: true }));
    await dom.flush();
    assert.equal(input.value, "foo");

    calBtn.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.ok(dom.document.querySelector("#with-cal-calendar"));

    dom.document.body.dispatchEvent(new dom.MouseEvent("mousedown", { bubbles: true }));
    await dom.flush();
    assert.equal(dom.document.querySelector("#with-cal-calendar"), null);
    assert.equal(input.value, "Mar 18, 2026", "B3: outside click reverts invalid typed text");
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }

  // 3. Mobile tray mode: switch from tray search to centered calendar modal
  const mobileDom = setupMiniDom({ matchMedia: (q) => q === "(max-width: 768px)" });
  const mobileContainer = mobileDom.document.createElement("div");
  mobileDom.document.body.appendChild(mobileContainer);
  const mobileChanges = [];
  try {
    function MobileWrapper() {
      const [val, setVal] = useState("2026-03-10");
      return h(PreactDatefield, {
        id: "mob-cal",
        mode: "date",
        tray: "auto",
        timezone: "Asia/Dubai",
        locale: "en-US",
        value: val,
        onChange: (next) => {
          mobileChanges.push(next);
          setVal(next);
        },
      });
    }

    render(h(MobileWrapper, null), mobileContainer);
    await mobileDom.flush();

    // Open mobile tray via input focus -> M5 locks page scroll
    const mobInput = mobileContainer.querySelector("#mob-cal");
    mobInput.focus();
    await mobileDom.flush();
    assert.ok(mobileDom.document.querySelector("#mob-cal-tray-input"), "mobile tray opens");
    assert.equal(mobileDom.document.documentElement.style.overflow, "hidden", "M5: tray locks page scroll");

    // A4: tray has accessible X close button that closes, restores scroll, and returns focus to the field
    const trayCloseBtn = mobileDom.document.querySelector(".PreactDatefield-trayCloseButton");
    assert.ok(trayCloseBtn, "A4: tray X close button rendered");
    assert.equal(trayCloseBtn.getAttribute("aria-label"), "Close");
    trayCloseBtn.dispatchEvent(new mobileDom.MouseEvent("click", { bubbles: true }));
    await mobileDom.flush();
    assert.equal(mobileDom.document.querySelector("#mob-cal-tray-input"), null, "tray closed via X");
    assert.equal(mobileDom.document.activeElement, mobInput, "focus returned to field");
    assert.equal(mobileDom.document.documentElement.style.overflow, undefined, "scroll lock released on close");

    // M2: pressing Enter on focused tray trigger reopens tray
    mobInput.dispatchEvent(
      new mobileDom.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }),
    );
    await mobileDom.flush();
    const trayCalBtn = mobileDom.document.querySelector(".PreactDatefield-trayCalendarButton");
    assert.ok(trayCalBtn, "calendar button present inside mobile tray");
    trayCalBtn.dispatchEvent(new mobileDom.MouseEvent("click", { bubbles: true }));
    await mobileDom.flush();

    assert.equal(mobileDom.document.querySelector("#mob-cal-tray-input"), null, "tray closed");
    const modal = mobileDom.document.querySelector(".PreactDatefield-calendarModal");
    assert.ok(modal, "mobile calendar modal opened");
    assert.equal(modal.tagName, "DIALOG", "A4: mobile calendar uses native <dialog>");
    assert.equal(
      mobileDom.document.documentElement.style.overflow,
      "hidden",
      "M5: mobile calendar modal keeps page scroll locked",
    );

    // A4 + M5: calendar modal X close button returns focus and releases scroll lock
    const calCloseBtn = modal.querySelector(".PreactCalendar-closeButton");
    assert.ok(calCloseBtn, "A4: calendar modal X close button rendered");
    calCloseBtn.dispatchEvent(new mobileDom.MouseEvent("click", { bubbles: true }));
    await mobileDom.flush();
    assert.equal(mobileDom.document.querySelector(".PreactDatefield-calendarModal"), null);
    assert.equal(mobileDom.document.activeElement, mobInput, "focus returned to field on close");
    assert.equal(
      mobileDom.document.documentElement.style.overflow,
      undefined,
      "M5: scroll lock released after mobile calendar modal closes",
    );

    // Reopen calendar modal and pick a day
    mobInput.blur();
    mobInput.focus();
    await mobileDom.flush();
    mobileDom.document
      .querySelector(".PreactDatefield-trayCalendarButton")
      .dispatchEvent(new mobileDom.MouseEvent("click", { bubbles: true }));
    await mobileDom.flush();

    mobileDom.document
      .querySelector(".PreactDatefield-calendarModal")
      .querySelector('button[data-date="2026-03-21"]')
      .dispatchEvent(new mobileDom.MouseEvent("click", { bubbles: true }));
    await mobileDom.flush();
    assert.deepEqual(mobileChanges, ["2026-03-21"]);
    assert.equal(mobileDom.document.querySelector(".PreactDatefield-calendarModal"), null);
    assert.equal(mobileDom.document.activeElement, mobInput, "focus returned to field on day pick");
  } finally {
    render(null, mobileContainer);
    await mobileDom.flush();
    mobileDom.teardown();
  }
});
