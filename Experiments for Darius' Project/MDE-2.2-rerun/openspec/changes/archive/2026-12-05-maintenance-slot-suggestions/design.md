# Design

## Context

`ScheduleEditor` copies a schedule into its own fields; `saveSchedule` already takes a "time was picked" flag, which the editor holds as `timeWasPicked`, so far never set. No chart is used in the application yet.

## Goals / Non-Goals

**Goals:**
- The rules of the SRS as plain Java, exact in ties on the JVM and in the browser.

**Non-Goals:**
- Storing the window, suggestions for the date, the monthly timeline (time planning).

## Decisions

**Exact comparison.** With L minutes outside the window, L × p is a whole number for every minute, so a slot is rated by the integer sum of L × p. Ties, the 10-point gap and the rounding half up are decided on integers; summing fractions could break ties between mirrored slots by rounding errors.

**Logic** in `gui.logic.SlotAdvisor` (profile, slots, best and alternative, texts) and `gui.logic.SlotChart` (chart data); private helpers in the component class break the generated TypeScript.

**View.** `SlotSuggestions(duration, durationUnit, picked)` inside `ScheduleEditor` holds the window as its own state, so it is not stored and starts at its default with each editor. It shows a `GemLineChart` with 96 points, one every 15 minutes, as two series: the profile and the peak window (100 inside, 0 outside). Picking reports the start time; the editor sets its start time and the flag.

**Charts.** The line chart's types need their serialisers registered in `app.component.ts`, as the template did. The chart keeps its own proportions; a fixed height around it pushed its legend over the text below, and its black legend text is restyled.

## Risks / Trade-offs

- First chart in the application: bundle size and drawing are only shown by build and browser.
- The chart samples every 15 minutes, so a window edge between samples is drawn up to 15 minutes coarse; suggestions use every minute.
