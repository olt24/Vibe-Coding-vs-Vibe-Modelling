## Context

`SimulationService` and the run domain model exist (`simulation-runs`). `gui.simulation.SimulationOverview` shows only its heading. Frontend logic is JSweet-safe Java in `gui/logic`; SimulatedGUI tests instantiate the generated page classes on the JVM.

MontiGem facts found in the generated code:
- A page or component with a list parameter is told when objects are added and re-evaluates what reads the list.
- A view method re-evaluates when a domain object that it receives as a parameter, or walks over in a loop of the component class, changes. Plain helper classes register nothing.
- `GemTableRow` removes its own host element, so a table body built with `@iterate` fails as soon as rows are added or reordered (seen in the browser).
- All checkboxes without an `id` share one, so that a click on a caption toggles the first of them (seen in the browser).

## Goals / Non-Goals

**Goals:** the form, its checks, the start call, the live list with filter and sort.

**Non-Goals:** run details, stop and restart (step 12), export and import (step 13), run estimate (SIM-2, step 19), any backend or model change.

## Decisions

### A page for the list, a component for the form
`SimulationOverview(List<Simulation> simulations, ...)` owns filter and sort state and the table. `gui.simulation.NewRunForm(List<Simulation> simulations, ...)` owns the form values and the message. The page does not pass it the list, so the component loads it itself and has it when its `init` ends. Both hand-written classes only connect the view to plain helpers.

### Form values are text
Number fields bind `String` page variables so that an empty or non-numeric entry can be reported. `gui.logic.RunForm` holds the values, returns the first problem as a message, and converts valid values to the arguments of `StartSimulation`. Number checks parse digit by digit and compare against the range, without `Integer.parseInt`, so JVM and browser behave alike. The checks repeat the backend's `RunRequest` on purpose: the plan puts form checks in the UI, and the backend stays the guard for other callers.

### Order of checks
Name, then the range of every other field, then the error chance above 100 %, no workpiece, and no machine. Only the first problem is shown.

### The list is built from rows
A header row and one `GemRow` per run, aligned by a CSS grid, instead of `GemTable`.

### Inputs
Speed, package order, filter, sort key and direction are `GemDropdownInput`s with fixed options, so only preset speeds can be chosen. Mode is two `GemRadioInput`s, the six slot keys and verbose are `GemCheckBoxInput`s, each with its own `id`. The slot keys are constants in `gui.logic`; a test compares them with the backend's `SlotType`.

### Default name
`NewRunForm.init()` runs after the list has been loaded and sets "Simulation n". After a start it proposes the number after the one of the run just started, without waiting for the new run to arrive.

### Keeping filter and sort current
The method of the page that supplies the rows takes the list, filter, key and direction and walks over the runs, passing each to a component method. This registers every run, so a change of status re-evaluates the rows. Ordering and filtering themselves are in `gui.logic.RunList`. Because SimulatedGUI tests cannot show whether the browser view re-evaluates, this is checked in the running application.

### Sorting
Default start time descending. Names compare without regard to case. Ties, also for equal start times, are newest first: later start time, then larger identifier.

## Risks / Trade-offs

- [The browser view does not re-sort on a status change] → checked in the running application.
- [Private static methods of a component class get extra arguments at their call sites but not in their declaration, which only the Angular build reports] → helpers in component classes are instance methods.
- [The form accepts any workpiece count, as Table 3.3 sets no maximum; the engine builds each slot's batch in memory, after the run object exists] → not changed here; a limit is a product decision.
- [Every second each running run changes its duration, which re-evaluates the rows] → rows keep object identity, so Angular reuses them; acceptable for the expected number of runs.
- [A run created in another browser tab does not change an already proposed name] → the name is a proposal that the user can edit.
