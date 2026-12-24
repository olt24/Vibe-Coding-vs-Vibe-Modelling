# Design

## Context

See proposal.md. The "UI actions", "UI-only computations" and "Create pages" decisions of `PLAN.md` and Interpretations I-21, I-24 and I-25 apply and are not repeated.

Observed:

- `SimulationOverview.gui` is only a heading inside `NavContainer`; `MonitoringOverview` shows the page pattern: page parameters set in `init` with `set<Name>Internal`, list getters that return the same list instance while the content is unchanged, one call site per helper method in a `.gui` file.
- The generated `SimulationService.executeStartSimulation(...)` takes the scalar arguments of step 10 and returns a `StatusResult`; the backend creates a run only for parameters it accepts.
- A browser reads domain enums as ordinals when joined to text, and lists bound through a superclass arrive grouped by subtype: texts are mapped explicitly and lists are sorted by the page.
- Inputs available: `GemTextInput` (string `entry`, `inputType`, `labelText`, `validity`), `GemDropdownInput` (`Option` list), `GemCheckBoxInput` (`checked`), `GemTable`.
- The six slot keys exist as `SlotKey` only in the erased backend; `MachineOrder` shows how the frontend repeats an order and tests it against the backend's.

## Goals / Non-Goals

**Goals:**

- A form whose defaults, checks and messages are plain, JVM-tested Java.
- A run list that follows the data live and whose filter and sort are plain, JVM-tested Java.

**Non-Goals:**

- The run estimate (step 19), run details, stop and restart (step 12), export and import (step 13), comparison (step 14).

## Decisions

**Logic in `gui/logic`, JSweet-safe.** `SimulationForm` holds the presets, the six slot keys in line order (a test compares them with the backend's `SlotKey`), the defaults, the default name, the key text of a choice and the check. The check takes the field texts as entered and returns the list of messages (empty when the configuration is fine). It parses whole numbers by hand (no library parsing that differs in the browser), checks each range (percentages 0 to 100, counts and times from 0, seed 0 to 2^31 - 1 as `long`) and names the field in each message. `SimulationList` holds the status, mode and row texts, the filter and the sort (start time, status, name, both directions); the sort is stable and ties go to the larger identifier, which is the newest run. Names compare lower-cased.

**Form state is page parameters.** Text fields are bound to `String` page parameters, set in `init` to the defaults; dropdowns are bound to `String` parameters holding the option value; the verbose flag, the six slot choices and the mode are `boolean` parameters. A page cannot bind a field to a list element, so the six slot choices are six explicit checkboxes in line order, each with its own parameter. The mode is a checkbox "Full run"; while the run is full, the six choices are disabled.

**The default name follows the run count.** The name parameter holds the shown name and a flag records that the user edited it (key release). The page overrides the generated setter of the run list: while the name is not edited it is set to `Simulation (count + 1)`. After a successful start the flag is cleared so the name shows the next default.

**Starting.** The start handler checks first; messages go to a list shown as lines of text (an empty list shows nothing). Only a clean configuration calls `SimulationService.executeStartSimulation` with the percentages and seconds as entered, the seed as entered, `allMachines` and the keys joined in line order. A command that the backend answers with failure shows one message that the start was refused. Nothing but that command creates data.

**The list.** `GemTable` rows are produced by iterating a list getter that returns the same list instance while the filtered, sorted content is unchanged. Each cell reads the domain object (`simulationId`, state mapped to text, name, duration, `countMachines`, `totalConsumption`, `fullSimulation`), so the row follows the backend by itself. Filter, sort key and direction are `String` or `boolean` page parameters bound to dropdowns; the default is "All", "Start time", newest first. `startTime` has a fixed width with `yyyy-MM-ddTHH:mm:ss.SSS`, so text order is time order.

**Styles.** No style file was needed: the form and the list use the components' own look and their width parameters.

**As built (differences from the plan above):** the run list is `GemRow`s, not a `GemTable`, which fails to insert rows when its body changes live; the page is told of added runs through `notifySimulationAdded` and of changes that move a run through a `SimulationAllObserver` on each run (plain-Java sort and filter are not observed by the view); the default name follows the run count in `setSimulations` and `setSimulationsInternal`; the page test uses a recording command handler, because a command sent by the simulated client runs on the client manager (the real start is tested in step 10 and in the browser).

**Tests.** Plain JVM tests for `SimulationForm` (defaults, default name, the four refusals, bad numbers, key text and order, presets) and `SimulationList` (texts, every filter, all six sort orders, ties). A mock-setup test with `DtpsMockTestSetup` and a simulated GUI for `SimulationOverview` where the framework allows it (refusals create nothing; a valid start sends the command). A browser check of AC-5 and AC-6.

## Risks / Trade-offs

- [A list helper's reads of domain objects may not notify a redraw when a run changes status under a status sort] → the browser check follows a run from running to finished under each sort and filter; if a view stays stale, the status and sort inputs become parameters the helper receives.
- [The generated page leaves boolean and string parameters null] → all are set in `init`; helpers accept null.
- [One call site per helper method in a `.gui` file] → each helper is used once; lists for the table and the filter options have their own getters.
- [Parameter details of `GemCheckBoxInput` and `GemDropdownInput` are unverified] → read the component reference and the generated code first; a missing component or parameter is a task finding, recorded openly.
- [A mock GUI test may not run the command to the backend] → the command is tested in step 10; the page test checks that nothing is sent on refusal and that the right arguments are sent on a clean form.
