# Design

## Context

Runs are stored by `RunStore` as `SimulationRun` objects with a composition `params` (`SimulationParameters`) and `results` (`MachineResult`); the run also carries `vectorG` and the six `vectorM…` attributes. The generated manager has `getSimulationRunList()` (a list of IDs, objects loaded on access) and `loadAllSimulationRunWithIDs(ids)` for batch loading. A page with a domain parameter gets the route `/gui/<Page>/:<param>Id`. Lessons that apply: helpers called from a `.gui` are instance methods with wrapper return types, the browser holds a copy of every list parameter, the mock transport cannot load a singleton, and the GUI files must be backed up while dev servers run. See proposal.md.

## Goals / Non-Goals

**Goals:**
- A list that never loads all runs, a view of one run, the banner button and the dialog.

**Non-Goals:**
- Charts of a run (step 19), comparison, deletion of runs.

## Decisions

**D1: Window by a filter of the manager.** The run list asks the manager for the filtered run list `newest:<N>` (`getFilteredSimulationRunList`). The backend implements it in `FtdtManagerImpl` (the TOP extension point of the generated manager, helper `RunWindow`): it returns the N runs with the highest IDs, so the browser loads exactly those runs. The page asks for `count + 1` runs, which tells whether older runs exist, and cuts the window itself (another manager, such as the test mock, may return more). Page Java code cannot read the ID list of the manager: the transpiler turns every list into an array, which would load all runs. "Show more" asks for `count + 50`. The page sets its run list before the generated initialisation so that this does not load all runs.

**D2: Rows.** Each row shows name, start time (`yyyy-MM-dd HH:mm:ss` from the parts of the timestamp, in the time zone of the browser), the real duration (`duration` in ms as `h min s`), and the summary; a button "Open" selects the run and navigates with `Router.navigate("gui", "RunView", id)` (the `routerLink` parameter of `GemButton` does not navigate, and a card has no click event).

**D3: Summary.** `s` comes from the stored parameters, `g` from `vectorG`, and n from the six `vectorM…` attributes that differ from 1.0 (compared with a tolerance of 1e-9).

**D4: Run view.** Parameters and results are lists of text rows built by helpers (`.gui` iterates over them in their own columns); the machine rows use the stored `MachineResult` objects in process order; energy per package is total ÷ generated, 0 for none. "Run not found" is shown by a `@guard` on a helper that tests the loaded run for null; whether the generated loader gives null for an unknown ID is verified in the browser and the helper is adapted.

**D5: Banner.** The button is always shown and navigates with `Router.navigate`. The offer is a fixed-position card in `RunBanner` (a `GemDialog` needs a settable variable for `isOpen`, not a computed value) shown by a guard on a helper that is true when the run ended after it was seen active in this browser session (an instance field records "seen active") and the ended run was not dismissed (a state variable `dismissedRunId` set by the buttons "Open results" and "Close"); a page opened after the end shows no dialog.

**D6: Lists in the browser.** `RunList` replaces its held list with fresh lists when runs are added (the run just started) as in step 16.

**D7: Tests.** Frontend helper tests (window, summary, duration, start time) and SimulatedGUI tests with three stored runs (order, summary "1 machines with m ≠ 1.0", row opens the run, `RunView` rows, 0 packages, running note, not found, banner button and dialog logic). Backend: a slow-tagged test seeds 20,000 runs and loads the first window in under 3 s. Browser check: real runs, the list, the view, "Run not found", the dialog at the end of a run.

## Risks / Trade-offs

- [The generated loader for an unknown ID is untested] -> checked in the browser (D4).
- [Asynchronous manager methods cannot be used for the ID list from page Java code] -> the filter of D1.
- [A restart leaves stored objects unloaded, which the generated delete does not accept] -> the start-up clean-up loads them first (found in the browser check, tested by a restart test).
- [20,000 seeded runs in a test are slow] -> tagged `slow`, run with `-PincludeSlow=true`.
