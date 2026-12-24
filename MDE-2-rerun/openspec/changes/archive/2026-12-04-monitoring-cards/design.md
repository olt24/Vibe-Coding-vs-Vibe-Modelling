# Design

## Context

`gui/Start` lists the twins from five typed twin lists. In the installed component library (7.9.0) neither `GemCard` nor `GemRow`/`GemColumn` emits a click; `GemButton` does and accepts arbitrary content. `GemTimeSeriesChart` binds its data on every change-detection cycle. `ActivitySample` objects are added and deleted every second, 60 per machine. JSweet transpiles `LocalDateTime` getters to UTC getters, so formatted times need a replaced method (see the project context). GUI tests run the Java of the page, not the browser.

## Goals / Non-Goals

**Goals:** the monitoring page with cards, activity charts and details, updating live, verified in a real browser.

**Non-Goals:** schematic (step 08), simulation data and the data source switch, styling beyond a readable layout.

## Decisions

1. **Page parameters:** the five typed twin lists (as before, never `List<MachineData>`, which includes all snapshots), `List<ActivitySample>`, and the dialog state `?boolean detailsOpen` and `String selectedMachine`.

2. **Clickable card:** each card is a `GemCard` inside a `GemButton`. A hand-written TypeScript click handler was rejected as more to maintain.

3. **Text from helpers:** summary and detail lines are built in `gui.Monitoring`. Attribute names are those of Table 3.1; units are added where the table gives them. `rotation` is shown with one decimal, built from integer arithmetic so that Java and the browser agree.

4. **Chart data:** one point per sample, value 1 or 0, the 60 newest per machine ordered by ID, `viewPort` "60p". The installed chart (7.9.0) has no `chartType` parameter and always draws an area with a minimum height of 350 px, so the stylesheet hides the area fill (leaving the line) and overrides the height. The chart also leaves its time axis in UTC, so the time axis and the tooltip, which add nothing to a one-minute activity strip, are hidden; shifting the data by the UTC offset was rejected as falsifying values. A transition therefore appears as a one-second slope; adding corner points for sharp steps was rejected because it would push samples out of the 60-point window.

5. **Chart updates:** the helper keeps the data object per machine and builds a new one only when the machine's samples changed, so unchanged charts are not redrawn. Lists are never changed in place. The built-in pause button is hidden because the chart sits inside a button.

6. **Dialog:** one `GemDialog` for the selected machine. Its content lies outside the page element, so it is bound only through helpers and styled through the overlay container if needed.

7. **Layout:** cards in a wrapping `GemRow` with a fixed card button width; the heading texts are sized to their content; the remaining styling is in `Monitoring.scss` through instance names.

8. **Routing:** `gui/Monitoring` is the redirect target and the navigation entry; `Start` and its test are removed.

9. **PER-2 evidence:** instead of judging by eye, a script opens five tabs in a headless browser, publishes single messages through the broker and measures when each tab shows the new value.

## Risks / Trade-offs

- [A button containing a card and a chart is unusual HTML] → browsers render it; verified in a real browser.
- [All 360 samples are examined on every change-detection cycle] → plain loops over a small list; measured by the latency check.
- [Behaviour that exists only in the browser, such as list additions and chart drawing, is invisible to JVM tests] → end-to-end checks in a real browser.
