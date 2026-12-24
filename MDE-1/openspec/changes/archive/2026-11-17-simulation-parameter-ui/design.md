# Design

## Context

Step 13 provides the singleton `SimulationService` (run state, status message) with the commands `startRun` and `stopRun`, and validates every parameter itself. The frontend has the `Monitoring` page, `LineSchematic` and `NavContainer`. Lessons from steps 07 and 08 apply: helper methods called from a `.gui` file are instance methods (static ones break the Angular build), enum values need `name()`, a `.gui` file cannot call one helper several times with different literals, co-located `.scss` files only take effect through the junction `frontend/build/hwc`, and the 7.9 framework does not define the theme custom properties. See proposal.md for the motivation.

## Goals / Non-Goals

**Goals:**
- A page with a form that shows ranges, durations and defaults, and starts and stops runs.
- A form component another page can prefill.

**Non-Goals:**
- Run lists, run views and comparison (steps 15 and later), package tracking, handling of runs left running by a crash.

## Decisions

**D1: State lives in the page; the form is a view.** A component cannot expose its own state to its parent, and the Start button of the page needs the values, so the page holds the 11 input values as strings (two-way bound parameters with the defaults) and passes them to `SimulationParameterForm`, which only displays and edits them. Another page prefills the form by passing other values. The strings are not stored anywhere.

**D2: Inputs.** `GemTextInput(inputType = "number")` with a two-way entry and a validity (error text) from a helper. Values are strings, because the inputs deliver strings and invalid text must be possible to show.

**D3: Restore defaults.** The button sits in the form and raises an event; the handler of the page sets all 11 strings back to the defaults in one action (a form cannot write to its parent's variables from code, so the page does it).

**D4: `SimulationFormLogic` (plain Java).** Parsing without exceptions (explicit character check: optional minus, digits, at most one dot), per-field range messages naming the field and the range (mirroring `RunLimits`; the backend still validates and has the final word), total minutes T, real seconds T × 60 ÷ s rounded to whole seconds, formatting of durations without locale or regex, and an overall validity check. Static methods are fine here because only Java code calls them; the `.gui` files call instance helpers of the HWC classes, which delegate to it.

**D5: The service in the page.** The generated singleton is bound as a page parameter if the generator accepts it (so that the run state and the status message are reactive); the design records what the generator did. Otherwise helper methods read the singleton, which is less reactive.

**D6: Start and Stop.** The Start handler parses the 11 strings, checks validity again and calls `startRun(...)` of the singleton; the Stop handler calls `stopRun()`. Handlers are `Consumer<Void>` factories with unique names, like `openDetails` in `Monitoring`. A rejected start is shown through the status message, because the command itself still succeeds (step 13).

**D7: Styling.** Co-located `Simulation.scss` and `SimulationParameterForm.scss`, instance names only, `:host ::ng-deep`, colours from theme custom properties with `light-dark()` fallbacks as in `LineSchematic.scss`, widths set as component parameters where an inline width would win.

**D8: Tests.** `SimulationFormLogicTest` (parsing and every range boundary, messages, durations, formatting) and SimulatedGUI tests of the page and the form (defaults, updating durations, restore, start and stop through the client context into a stored run via a `RunController`, rejection message, disabled buttons, invalid values never reach the backend, prefilled form). A real-browser check with puppeteer follows: defaults, durations, validity messages, restore, start with a short run, the disabled Start button, the rejection message, stop; this is the first real run of the runner thread on the real database, so the backend log is watched for errors.

## Risks / Trade-offs

- [Binding the singleton in a `.gui` is new here] -> the generator tells; fall back to helpers (D5) and record it.
- [Number inputs deliver strings, locale and decimal separators vary] -> strict parsing in `SimulationFormLogic`; a decimal comma is invalid and says so.
- [The runner thread on the real database is untested] -> the browser check watches the backend log.
- [Duplicated ranges in the frontend and the backend] -> the frontend only guides; the backend validates and the page shows its message.
