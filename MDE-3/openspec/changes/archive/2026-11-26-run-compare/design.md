# Design

## Context

`RunList` (step 17) already solves the loading problem: it reads all run IDs without loading runs, sorts them, loads a window with one batch call and orders the runs by ID. `RunCompare` needs the same with a window of three and a different layout. The generated page parameter `List<SimulationRun> shownRuns` would load every run, so the HWC class overrides its init hook as `RunList` does.

## Decisions

1. **Page shape.** `page RunCompare(SimulationService simulationService, List<SimulationRun> shownRuns)` inside `@NavContainer`; the HWC `RunCompare extends RunCompareTOP` overrides `initShownRuns()` to load the newest three runs. Same pattern as `RunList`, no model change.
2. **Layout.** A `GemRow` (`compareRow`) with `@iterate` over the loaded runs; each run is a `GemColumn` (`runColumn`) with one `GemText` per figure. Each text carries its label ("Started: 2026-11-26 10:00:00"), so the columns need no separate header column and stay readable when a column is missing.
3. **Loading code is copied, not shared.** `fetchAllRunIds()` and `loadBatch()` are `@Replace` methods that work around the generated wire-format bug (a batch of several IDs arrives as one comma-joined entry) and the transpiler loading every GemList element. They stay instance methods of the page, like in `RunList`: moving `@Replace` code into another class is not needed for this step and would risk the working list page. The duplicate is accepted and named in the code comment.
4. **Plain helper `RunCompareRules`.** Static, JSweet-safe: `differencePercent(expected, generated)` (a number, NaN-free: returns 0 for expected 0, which the text helper never uses), `differenceText(expected, generated)` ("-42.7 %", "12.5 %", "0.0 %", "n/a"), `windowSize()` = 3, `newestIds(ids)` (sort descending, first 3, reusing `RunWindow`), and the text lines of one column. The minus sign is an ASCII hyphen. Rounding is half up on the magnitude; the sign is added afterwards, so -42.666 gives "-42.7 %" and a tiny negative value that rounds to 0.0 prints "0.0 %" without a sign.
5. **Packages per hour** is `getRealThroughput()` (interpretation 7), shown with one decimal; total energy with one decimal and "Wh".
6. **Entry points.** "Compare runs" button in `RunList.gui` that navigates in its click handler (`GemButton` ignores `routerLink`), and a `GemNavItem` "Compare" in `NavContainer.gui`.
7. **PER-5 evidence.** A SimulatedGUI test seeds 20,000 runs through the generated builders in the backend context, opens the page and times `init()`; it also asserts that runs outside the newest three are not loaded in the client.

## Risks

- The 20,000-run test seeds through builders; seeding time is not timed (as in `RunListLoadTest`).
- A run created while the page is open is not shown until the page is opened again (same as the run list).
