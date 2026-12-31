import assert from "node:assert/strict";
import test from "node:test";
import { h, render } from "preact";
import { useState } from "preact/hooks";
import PreactDatefield from "../dist/esm/PreactDatefield.js";
import { subscribeToVirtualKeyboard } from "../lib/hooks.js";
import { setupMiniDom } from "./helpers/miniDom.mjs";

async function mountField(props = {}, domOptions = {}) {
  const dom = setupMiniDom(domOptions);
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);
  const changes = [];

  function Wrapper() {
    const [val, setVal] = useState(props.initialValue ?? "");
    return h(PreactDatefield, {
      id: "df",
      timezone: "Asia/Dubai",
      dateOrder: "MDY",
      ...props,
      value: val,
      onChange: (next) => {
        changes.push(next);
        setVal(next);
      },
    });
  }

  render(h(Wrapper, null), container);
  await dom.flush();

  const getInput = () => container.querySelector("#df");
  const getListbox = () => dom.document.querySelector("#df-options-listbox");
  const getOptions = () =>
    (getListbox()?.querySelectorAll(".PreactDatefield-option") || []).map((el) => el.textContent);

  const typeText = async (text) => {
    const input = getInput();
    input.value = text;
    input.dispatchEvent(new dom.Event("input", { bubbles: true }));
    await dom.flush();
  };

  const pressKey = async (key, extra = {}) => {
    const input = getInput();
    const ev = new dom.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...extra });
    input.dispatchEvent(ev);
    await dom.flush();
    return ev;
  };

  const cleanup = async () => {
    render(null, container);
    await dom.flush();
    dom.teardown();
  };

  return { dom, container, changes, getInput, getListbox, getOptions, typeText, pressKey, cleanup };
}

test("UI: focus opens dropdown with top option auto-active, Tab moves focus freely, Enter selects explicitly", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const input = ctx.getInput();
    assert.equal(ctx.getListbox(), null);

    input.focus();
    await ctx.dom.flush();
    assert.ok(ctx.getListbox(), "dropdown opens on focus");
    assert.ok(
      ctx.getListbox().querySelector(".PreactDatefield-option--active"),
      "most relevant option is auto-active",
    );
    assert.equal(ctx.getListbox().querySelector(".PreactDatefield-optionTabHint"), null);

    // Tab never hijacks focus or auto-commits
    const tabEv = await ctx.pressKey("Tab");
    assert.equal(tabEv.defaultPrevented, false);
    assert.deepEqual(ctx.changes, []);

    // Enter explicitly commits the active option
    await ctx.pressKey("Enter");
    assert.equal(ctx.changes.length, 1);
  } finally {
    await ctx.cleanup();
  }
});

test("UI: typing and selecting via Enter commits ISO value once and closes dropdown", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();

    await ctx.typeText("Mar 6 2026");
    assert.ok(ctx.getOptions().some((t) => t.includes("Mar 6, 2026")));
    assert.ok(ctx.getListbox().querySelector(".PreactDatefield-option--active"));

    const enterEv = await ctx.pressKey("Enter");
    assert.equal(enterEv.defaultPrevented, true, "Enter prevented while dropdown is open");
    assert.deepEqual(ctx.changes, ["2026-03-06"]);
    assert.equal(input.value, "Mar 6, 2026");
    assert.equal(ctx.getListbox(), null, "dropdown closes on select");

    // Enter when dropdown is closed should NOT preventDefault (allows form submit)
    const closedEnter = await ctx.pressKey("Enter");
    assert.equal(closedEnter.defaultPrevented, false);

    // Blur right after Enter should NOT fire a duplicate onChange
    input.blur();
    await ctx.dom.flush();
    assert.deepEqual(ctx.changes, ["2026-03-06"]);
  } finally {
    await ctx.cleanup();
  }
});

test("UI: inline ghost completion accepts via ArrowRight without hijacking Tab", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();

    await ctx.typeText("tom");
    const ghostTail = ctx.container.querySelector(".PreactDatefield-ghostTail");
    assert.equal(ghostTail?.textContent, "orrow");

    const rightEv = await ctx.pressKey("ArrowRight");
    assert.equal(rightEv.defaultPrevented, true);
    assert.equal(input.value, "tomorrow");
    assert.equal(ctx.container.querySelector(".PreactDatefield-ghostTail"), null);

    // Tab never hijacks focus even when ghost text is visible
    await ctx.typeText("febr");
    assert.equal(ctx.container.querySelector(".PreactDatefield-ghostTail")?.textContent, "uary");
    const tabEv = await ctx.pressKey("Tab");
    assert.equal(tabEv.defaultPrevented, false);
    assert.equal(input.value, "febr");
  } finally {
    await ctx.cleanup();
  }
});

test("UI: chevron toggles dropdown and Escape reopens on further typing", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const chevronBtn = ctx.container.querySelector(".PreactDatefield-chevronButton");
    assert.ok(chevronBtn);

    chevronBtn.dispatchEvent(new ctx.dom.MouseEvent("click", { bubbles: true }));
    await ctx.dom.flush();
    assert.ok(ctx.getListbox(), "chevron click opens dropdown");
    assert.ok(
      ctx.container.querySelector(".PreactDatefield-chevron--open"),
      "chevron rotates when open",
    );

    chevronBtn.dispatchEvent(new ctx.dom.MouseEvent("click", { bubbles: true }));
    await ctx.dom.flush();
    assert.equal(ctx.getListbox(), null, "second chevron click closes dropdown");

    // Reopen, Escape, then type — dropdown should reopen immediately
    chevronBtn.dispatchEvent(new ctx.dom.MouseEvent("click", { bubbles: true }));
    await ctx.dom.flush();
    await ctx.pressKey("Escape");
    assert.equal(ctx.getListbox(), null);

    await ctx.typeText("Mar 6 2026");
    assert.ok(ctx.getListbox(), "typing after Escape reopens dropdown");
  } finally {
    await ctx.cleanup();
  }
});

test("UI: invalid input shows specific dropdown messages and reverts on blur; clear resets revert history", async () => {
  const ctx = await mountField({
    mode: "date",
    initialValue: "2026-03-06",
    minValue: "2026-03-01",
    showClearButton: true,
  });
  try {
    const input = ctx.getInput();
    assert.equal(input.value, "Mar 6, 2026");

    input.focus();
    await ctx.dom.flush();

    // Invalid calendar date message
    await ctx.typeText("Feb 30");
    assert.deepEqual(ctx.getOptions(), ["Invalid calendar date"]);

    // Out of bounds message includes the bound (U4)
    await ctx.typeText("Feb 10 2026");
    assert.deepEqual(ctx.getOptions(), ["Must be on or after Mar 1, 2026"]);

    // Blur reverts to previous valid value
    input.blur();
    await ctx.dom.flush();
    assert.equal(input.value, "Mar 6, 2026");
    assert.deepEqual(ctx.changes, []);

    // Clear button clears value AND resets previous valid value
    const clearBtn = ctx.container.querySelector(".PreactDatefield-clearButton");
    assert.ok(clearBtn);
    clearBtn.dispatchEvent(new ctx.dom.MouseEvent("click", { bubbles: true }));
    await ctx.dom.flush();
    assert.deepEqual(ctx.changes, [""]);
    assert.equal(input.value, "");

    // Subsequent invalid blur should clear to "" instead of resurrecting Mar 6
    input.focus();
    await ctx.dom.flush();
    await ctx.typeText("Feb 30");
    input.blur();
    await ctx.dom.flush();
    assert.equal(input.value, "");
  } finally {
    await ctx.cleanup();
  }
});

test("UI: DST spring-forward gap shows daylight saving message in datetime mode", async () => {
  const ctx = await mountField({ mode: "datetime", timezone: "America/New_York" });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();
    await ctx.typeText("Mar 8 2026 2:30am");
    assert.deepEqual(ctx.getOptions(), [
      "Invalid time (skipped for daylight saving in America/New_York)",
    ]);
  } finally {
    await ctx.cleanup();
  }
});

test("UI: labelFormatter applies to dropdown options and hidden input syncs with formSubmitCompatible", async () => {
  const ctx = await mountField({
    mode: "date",
    name: "event-date",
    formSubmitCompatible: true,
    labelFormatter: (p) => `${p.day}/${p.month}/${p.year}`,
  });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();

    await ctx.typeText("Mar 6 2026");
    assert.ok(ctx.getOptions().some((t) => t.includes("6/3/2026")));

    await ctx.pressKey("Enter");
    assert.equal(input.value, "6/3/2026");
    const hidden = ctx.container.querySelector('input[type="hidden"]');
    assert.equal(hidden?.getAttribute("name"), "event-date");
    assert.equal(hidden?.value, "2026-03-06");
  } finally {
    await ctx.cleanup();
  }
});

test("UI: tray='auto' respects custom trayBreakpoint and prefills existing display label", async () => {
  const ctx = await mountField(
    {
      mode: "date",
      initialValue: "2026-03-06",
      tray: "auto",
      trayBreakpoint: "600px",
      trayLabel: "Pick a date",
    },
    { matchMedia: (query) => query === "(max-width: 600px)" },
  );
  try {
    const input = ctx.getInput();
    // M2: main input acts as dialog trigger in tray mode (no soft keyboard flash)
    assert.equal(input.readOnly, true, "M2: tray trigger input is readOnly");
    assert.equal(input.getAttribute("inputmode"), "none", "M2: tray trigger sets inputMode='none'");
    assert.equal(input.getAttribute("aria-haspopup"), "dialog", "M2: tray trigger aria-haspopup='dialog'");
    assert.equal(input.getAttribute("aria-expanded"), "false", "M2: aria-expanded='false' before open");
    assert.equal(input.getAttribute("aria-controls"), "df-tray-modal");

    input.focus();
    await ctx.dom.flush();

    assert.equal(input.getAttribute("aria-expanded"), "true", "M2: aria-expanded='true' while tray open");
    const trayInput = ctx.dom.document.querySelector("#df-tray-input");
    assert.ok(trayInput, "mobile tray opens when custom trayBreakpoint matches");
    assert.equal(ctx.dom.document.activeElement, trayInput, "M4: tray input focused immediately");
    assert.equal(trayInput.getAttribute("aria-autocomplete"), "list", "A6: tray aria-autocomplete");
    assert.equal(trayInput.value, "Mar 6, 2026", "tray input prefilled with existing display label");
    const trayListbox = ctx.dom.document.querySelector("#df-options-listbox");
    assert.equal(
      trayListbox?.getAttribute("aria-labelledby"),
      "df-tray-label",
      "A6: tray listbox labelled by tray label",
    );
    // M3: tray search input includes a clear X button that clears text and keeps focus on search input
    const trayClearBtn = ctx.dom.document.querySelector(".PreactDatefield-trayClearButton");
    assert.ok(trayClearBtn, "M3: tray clear button rendered when search text is non-empty");
    assert.equal(trayClearBtn.getAttribute("aria-label"), "Clear search");
    trayClearBtn.dispatchEvent(new ctx.dom.MouseEvent("click", { bubbles: true }));
    await ctx.dom.flush();
    assert.equal(trayInput.value, "", "M3: tray clear empties search input");
    assert.equal(ctx.dom.document.activeElement, trayInput, "M3: focus stays on tray search input");
    assert.equal(
      ctx.dom.document.querySelector(".PreactDatefield-trayClearButton"),
      null,
      "M3: tray clear hides once input is empty",
    );
  } finally {
    await ctx.cleanup();
  }
});

test("UI: A3 renders relative distance hints in dropdown without polluting selected input label", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();

    await ctx.typeText("tomorrow");
    const hintEl = ctx.getListbox().querySelector(".PreactDatefield-optionHint");
    assert.equal(hintEl?.textContent, "tomorrow");

    await ctx.pressKey("Enter");
    assert.ok(!input.value.includes("tomorrow"), "hint is not appended into input display label");
  } finally {
    await ctx.cleanup();
  }
});

test("UI: rapid input replacement followed immediately by Enter commits the new match", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();

    await ctx.typeText("tomorrow");
    // Replace input and immediately press Enter without an extra async tick
    input.value = "6-Mar-2026";
    input.dispatchEvent(new ctx.dom.Event("input", { bubbles: true }));
    await ctx.dom.flush();
    await ctx.pressKey("Enter");

    assert.deepEqual(ctx.changes, ["2026-03-06"]);
    assert.equal(input.value, "Mar 6, 2026");
  } finally {
    await ctx.cleanup();
  }
});

test("UI: A5 keeps live announcements across blur/revert and manages aria-invalid + U1 clears custom validity on programmatic value", async () => {
  let setExternalValue;
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);

  function Wrapper() {
    const [val, setVal] = useState("2026-03-06");
    setExternalValue = setVal;
    return h(PreactDatefield, {
      id: "a5",
      mode: "date",
      timezone: "Asia/Dubai",
      dateOrder: "MDY",
      required: true,
      showClearButton: true,
      value: val,
      onChange: setVal,
    });
  }

  try {
    render(h(Wrapper, null), container);
    await dom.flush();

    const input = container.querySelector("#a5");
    const live = container.querySelector('[aria-live="polite"]');
    assert.ok(input && live);

    // Invalid blur reverts to previous valid date and announces it even after blur
    input.focus();
    await dom.flush();
    input.value = "Feb 30";
    input.dispatchEvent(new dom.Event("input", { bubbles: true }));
    await dom.flush();
    assert.equal(input.getAttribute("aria-invalid"), "true", "explicit parse error marks aria-invalid");

    input.blur();
    await dom.flush();
    assert.equal(input.value, "Mar 6, 2026");
    assert.equal(input.getAttribute("aria-invalid"), null, "reverted valid value clears aria-invalid");
    assert.equal(
      live.textContent,
      "Invalid date, reverted to Mar 6, 2026",
      "A5: revert announcement persists after blur",
    );

    // Clear on required field sets custom validity + aria-invalid; A9 returns focus to input without opening dropdown
    const clearBtn = container.querySelector(".PreactDatefield-clearButton");
    clearBtn.focus();
    clearBtn.dispatchEvent(new dom.MouseEvent("click", { bubbles: true }));
    await dom.flush();
    assert.equal(dom.document.activeElement, input, "A9: keyboard clear returns focus to input");
    assert.equal(
      dom.document.querySelector("#a5-options-listbox"),
      null,
      "A9: focus return after clear does not unexpectedly pop dropdown",
    );
    assert.equal(input.validationMessage, "Please select a date");
    assert.equal(input.getAttribute("aria-invalid"), "true");
    assert.equal(live.textContent, "Date cleared");

    // U1: programmatic parent value update clears customValidity and aria-invalid
    setExternalValue("2026-03-25");
    await dom.flush();
    assert.equal(input.validationMessage, "", "U1: programmatic value clears required customValidity");
    assert.equal(input.getAttribute("aria-invalid"), null, "U1: programmatic value clears aria-invalid");
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }
});

test("UI: A6/A7 combobox, listbox labeling, status row, Tab kbd aria-hidden, and root ARIA cleanup", async () => {
  const dom = setupMiniDom();
  const container = dom.document.createElement("div");
  dom.document.body.appendChild(container);

  try {
    function Wrapper() {
      const [val, setVal] = useState("");
      return h("div", null, [
        h("label", { id: "evt-lbl", for: "a6" }, "Event Date"),
        h(PreactDatefield, {
          id: "a6",
          mode: "date",
          timezone: "Asia/Dubai",
          dateOrder: "MDY",
          value: val,
          onChange: setVal,
        }),
      ]);
    }

    render(h(Wrapper, null), container);
    await dom.flush();

    const root = container.querySelector("#a6-root");
    const input = container.querySelector("#a6");
    const calBtn = container.querySelector(".PreactDatefield-calendarButton");
    assert.equal(root.getAttribute("aria-disabled"), null, "A7: no invalid aria-disabled on root div");
    assert.equal(input.getAttribute("aria-autocomplete"), "list", "A6: combobox aria-autocomplete");
    assert.equal(calBtn.getAttribute("aria-controls"), "a6-calendar", "A7: calendar aria-controls");

    input.focus();
    await dom.flush();
    input.value = "Mar 6 2026";
    input.dispatchEvent(new dom.Event("input", { bubbles: true }));
    await dom.flush();

    const listbox = dom.document.querySelector("#a6-options-listbox");
    assert.equal(listbox.getAttribute("role"), "listbox");
    assert.equal(listbox.getAttribute("aria-labelledby"), "evt-lbl", "A6: listbox labelled by field label");
    assert.equal(listbox.querySelector(".PreactDatefield-optionTabHint"), null);

    // Empty/error state switches off role="listbox" and renders a non-option role="status" row
    input.value = "6pm";
    input.dispatchEvent(new dom.Event("input", { bubbles: true }));
    await dom.flush();
    assert.equal(listbox.getAttribute("role"), null, "A6: empty container omits role='listbox'");
    const statusRow = listbox.querySelector('[role="status"]');
    assert.ok(statusRow, "A6: empty/error message uses role='status'");
    assert.equal(statusRow.getAttribute("aria-disabled"), null);
    assert.ok(
      statusRow.className.includes("PreactDatefield-option--error"),
      "A8: explicit parse error renders with distinct error class",
    );
    assert.equal(statusRow.textContent, "Enter a date (this field is date-only)");

    // Generic unrecognized input renders non-error empty status class
    input.value = "banana";
    input.dispatchEvent(new dom.Event("input", { bubbles: true }));
    await dom.flush();
    const emptyRow = listbox.querySelector('[role="status"]');
    assert.ok(emptyRow?.className.includes("PreactDatefield-option--disabled"));
    assert.equal(emptyRow?.textContent, "No dates found");
  } finally {
    render(null, container);
    await dom.flush();
    dom.teardown();
  }
});

test("UI: Enter commits auto-active or arrowed option while blur only commits unambiguous dates; U3 stops Escape when open", async () => {
  const ctx = await mountField({ mode: "date", dateOrder: "MDY" });
  try {
    const input = ctx.getInput();
    let parentEscapes = 0;
    ctx.container.addEventListener("keydown", (e) => {
      if (e.key === "Escape") parentEscapes += 1;
    });

    input.focus();
    await ctx.dom.flush();

    // U3: Escape while dropdown is open prevents default and stops propagation to parent modal
    const openEsc = await ctx.pressKey("Escape");
    assert.equal(openEsc.defaultPrevented, true);
    assert.equal(parentEscapes, 0, "U3: Escape does not bubble out of open dropdown");

    // U3: Second Escape when dropdown is closed DOES bubble to parent modal
    const closedEsc = await ctx.pressKey("Escape");
    assert.equal(closedEsc.defaultPrevented, false);
    assert.equal(parentEscapes, 1, "U3: Escape bubbles once dropdown is closed");

    // Unambiguous full date commits cleanly on blur (e.g. tabbing out)
    await ctx.typeText("2026-12-12");
    input.blur();
    await ctx.dom.flush();
    assert.equal(ctx.changes.at(-1), "2026-12-12");
    assert.equal(input.value, "Dec 12, 2026");

    // Partial ("12") and yearless ("May 6") auto-highlight row 1 for immediate Enter,
    // but tabbing/blurring away without Enter reverts instead of auto-selecting
    input.focus();
    await ctx.dom.flush();
    await ctx.typeText("12");
    assert.ok(ctx.getListbox().querySelector(".PreactDatefield-option--active"));
    input.blur();
    await ctx.dom.flush();
    assert.equal(input.value, "Dec 12, 2026", "blur reverts partial '12'");

    input.focus();
    await ctx.dom.flush();
    await ctx.typeText("May 6");
    input.blur();
    await ctx.dom.flush();
    assert.equal(input.value, "Dec 12, 2026", "blur reverts inferred-year 'May 6'");

    // Ambiguous "3/6": row 1 (Mar 6) is auto-active, ArrowDown moves to row 2 (Jun 3), Enter commits
    input.focus();
    await ctx.dom.flush();
    await ctx.typeText("3/6");
    await ctx.pressKey("ArrowDown");
    await ctx.pressKey("Enter");
    assert.equal(ctx.changes.at(-1), "2026-06-03");
    assert.equal(input.value, "Jun 3, 2026");
  } finally {
    await ctx.cleanup();
  }
});

test("UI: U6 hides ghost text when input overflows horizontally", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();

    // Simulate horizontal overflow (scrollWidth > clientWidth)
    input.clientWidth = 100;
    input.scrollWidth = 180;
    await ctx.typeText("tom");
    assert.equal(
      ctx.container.querySelector(".PreactDatefield-ghostTail"),
      null,
      "U6: ghost overlay hidden on horizontal overflow",
    );
    const rightEv = await ctx.pressKey("ArrowRight");
    assert.equal(rightEv.defaultPrevented, false, "U6: hidden ghost tail is not accepted");

    // Once text fits again, ghost tail renders normally
    input.scrollWidth = 90;
    await ctx.typeText("tomo");
    assert.equal(ctx.container.querySelector(".PreactDatefield-ghostTail")?.textContent, "rrow");
  } finally {
    await ctx.cleanup();
  }
});

test("M7: subscribeToVirtualKeyboard measures baseline on subscribe and resets across orientation changes", () => {
  const dom = setupMiniDom({ matchMedia: (q) => q === "(pointer: coarse)" });
  try {
    const listeners = new Set();
    const vv = {
      width: 390,
      height: 844,
      addEventListener: (_type, fn) => listeners.add(fn),
      removeEventListener: (_type, fn) => listeners.delete(fn),
    };
    dom.window.visualViewport = vv;
    const events = [];
    const unsub = subscribeToVirtualKeyboard({
      heightCallback: (h, visible) => events.push({ h, visible }),
    });
    assert.equal(typeof unsub, "function");

    // Portrait keyboard opens (844 -> 520 => 324px)
    vv.height = 520;
    for (const fn of listeners) fn();
    assert.deepEqual(events.at(-1), { h: 324, visible: true });

    // Rotate to landscape (width 844, height 390) -> resets baseline instead of reporting fake 454px keyboard
    vv.width = 844;
    vv.height = 390;
    for (const fn of listeners) fn();
    assert.deepEqual(events.at(-1), { h: 0, visible: false });

    // Landscape keyboard opens (390 -> 200 => 190px)
    vv.height = 200;
    for (const fn of listeners) fn();
    assert.deepEqual(events.at(-1), { h: 190, visible: true });

    unsub();
    assert.equal(listeners.size, 0);
  } finally {
    dom.teardown();
  }
});

test("UI: V1 defaults to theme='inherit' (no forced color-scheme class) while supporting explicit themes", async () => {
  const ctx = await mountField({ mode: "date" });
  try {
    const root = ctx.container.querySelector("#df-root");
    assert.ok(!root.className.includes("PreactDatefield--system"));
    assert.ok(!root.className.includes("PreactDatefield--inherit"));

    ctx.getInput().focus();
    await ctx.dom.flush();
    assert.ok(!ctx.getListbox().className.includes("PreactDatefield--"));

    ctx.container
      .querySelector(".PreactDatefield-calendarButton")
      .dispatchEvent(new ctx.dom.MouseEvent("click", { bubbles: true }));
    await ctx.dom.flush();
    const cal = ctx.dom.document.querySelector("#df-calendar");
    assert.ok(cal && !cal.className.includes("PreactDatefield--"));
  } finally {
    await ctx.cleanup();
  }

  const darkCtx = await mountField({ mode: "date", theme: "dark" });
  try {
    assert.ok(darkCtx.container.querySelector("#df-root").className.includes("PreactDatefield--dark"));
    darkCtx.getInput().focus();
    await darkCtx.dom.flush();
    assert.ok(darkCtx.getListbox().className.includes("PreactDatefield--dark"));
  } finally {
    await darkCtx.cleanup();
  }
});

test("UI: O1 quickPicks are opt-in, resolve phrases/objects/ISOs, filter by min/max, and fall back when all filtered", async () => {
  // 1. Phrase + labeled object + ISO + duplicate deduplication + minValue filtering
  const ctx = await mountField({
    mode: "date",
    minValue: "2026-03-01",
    quickPicks: [
      "2026-02-15", // filtered out by minValue
      { label: "Launch Day", value: "2026-03-10" },
      "2026-03-10", // duplicate ISO -> deduplicated
      "2026-03-20",
      { label: "Quarter End", value: "2026-03-31", hint: "Q1 close" },
    ],
  });
  try {
    const input = ctx.getInput();
    input.focus();
    await ctx.dom.flush();

    const rows = ctx.getListbox().querySelectorAll(".PreactDatefield-option");
    assert.equal(rows.length, 3, "O1: filters out-of-bounds and deduplicates quickPicks");
    assert.equal(rows[0].querySelector(".PreactDatefield-optionLabel")?.textContent, "Launch Day");
    assert.equal(rows[0].querySelector(".PreactDatefield-optionHint")?.textContent, "Mar 10, 2026");
    assert.equal(rows[1].querySelector(".PreactDatefield-optionLabel")?.textContent, "Mar 20, 2026");
    assert.equal(rows[2].querySelector(".PreactDatefield-optionLabel")?.textContent, "Quarter End");
    assert.equal(rows[2].querySelector(".PreactDatefield-optionHint")?.textContent, "Q1 close");

    // Selecting a labeled quickPick commits the ISO and formats the canonical label in the input
    await ctx.pressKey("Enter");
    assert.deepEqual(ctx.changes, ["2026-03-10"]);
    assert.equal(input.value, "Mar 10, 2026");

    // Typing replaces quickPicks with normal parsed suggestions
    input.focus();
    await ctx.dom.flush();
    await ctx.typeText("2026-03-15");
    assert.equal(ctx.getListbox().querySelectorAll(".PreactDatefield-option").length, 1);
    assert.ok(ctx.getOptions()[0].includes("Mar 15, 2026"));
  } finally {
    await ctx.cleanup();
  }

  // 2. When every quickPick is filtered out by minValue, falls back cleanly to clamped bound default
  const fallbackCtx = await mountField({
    mode: "date",
    minValue: "2027-06-01",
    quickPicks: ["2026-03-10", "2026-04-01"],
  });
  try {
    fallbackCtx.getInput().focus();
    await fallbackCtx.dom.flush();
    assert.equal(
      fallbackCtx.getListbox().querySelector(".PreactDatefield-optionLabel")?.textContent,
      "Jun 1, 2027",
      "O1: falls back to clamped minValue when all quickPicks are out of bounds",
    );
  } finally {
    await fallbackCtx.cleanup();
  }
});

test("UI: O2 defaults to tray='auto' on narrow screens and lets tray={false} opt out", async () => {
  // Without passing tray prop, narrow viewport automatically uses mobile tray
  const autoCtx = await mountField(
    { mode: "date" },
    { matchMedia: (q) => q === "(max-width: 768px)" },
  );
  try {
    const input = autoCtx.getInput();
    assert.equal(input.readOnly, true, "O2: defaults to tray='auto' on <= 768px");
    input.focus();
    await autoCtx.dom.flush();
    assert.ok(autoCtx.dom.document.querySelector("#df-tray-input"));
  } finally {
    await autoCtx.cleanup();
  }

  // Explicit tray={false} opts out even on narrow screens
  const optOutCtx = await mountField(
    { mode: "date", tray: false },
    { matchMedia: (q) => q === "(max-width: 768px)" },
  );
  try {
    const input = optOutCtx.getInput();
    assert.equal(input.readOnly, false, "O2: tray={false} disables mobile tray");
    input.focus();
    await optOutCtx.dom.flush();
    assert.equal(optOutCtx.dom.document.querySelector("#df-tray-input"), null);
    assert.ok(optOutCtx.getListbox());
  } finally {
    await optOutCtx.cleanup();
  }
});
