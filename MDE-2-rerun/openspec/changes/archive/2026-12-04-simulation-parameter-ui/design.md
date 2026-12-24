## Context

`SimulationService.executeStartRun/executeStopRun` and the synchronised service attributes exist (step 13). `RunController` checks the ranges again and sets `statusMessage`. The GUI so far has the page `Monitoring`, `NavContainer`, and no inputs. PLAN fixes the names `gui.Simulation` and `gui.SimulationParameterForm`, a form that takes its initial values as parameters, and page-local state.

## Goals / Non-Goals

**Goals:** the whole of SIM-1 to SIM-4 usable in the browser; a form step 22 can prefill.

**Non-Goals:** progress display (15), any model or backend change.

## Decisions

**D1 – The page holds the values, the form edits them.** `Simulation` has eleven `String` state parameters initialised with the defaults and passes them to `SimulationParameterForm` as two-way (`?`) parameters. A page that wants other initial values (step 22) passes its own. Keeping the values inside the form was rejected: the page needs them to start a run.

**D2 – Entries are text.** Inputs are `GemTextInput` bound to the strings, with a validity message when out of range. Typed number inputs were rejected: while a user types "1." the browser reports an empty value and the binding would wipe the input.

**D3 – One hand-written parser.** A plain frontend class `gui.RunInput` turns entries into whole numbers or tenths by looking at their characters, and knows ranges, T, the real duration and the defaults. JSweet maps Java's number parsing to JavaScript's, which returns "not a number" instead of failing, so library parsing would behave differently in tests and browser. A comma is accepted as decimal separator.

**D4 – The form shows T and the real duration** (T × 60 ÷ s seconds, one decimal only if needed); a dash while a needed entry is invalid. The "Restore defaults" button sits in the form and raises an event (`restore`) with which the page sets its eleven values. Setting them inside the form was tried first: the browser then showed the defaults while the page, and so the next run, kept the old values, because a value set in code inside a child does not travel back through a two-way binding.

**D5 – The page reads the service through methods that take it as a parameter**, as `Monitoring` does for twins, so that it observes the object it shows.

**D6 – Buttons.** "Start run" is disabled while a run is active or an entry is invalid, "Stop run" while none is active. The backend remains the authority: a rejected request shows its `statusMessage`.

**D7 – Navigation** gains the item "Simulation" below "Monitoring".

**D8 – One shared load of the service.** Components get `SimulationService` through `gui.SimulationServiceAccess`. In the browser, calls of the generated `getSimulationService()` that overlap the first load each load a copy of their own, and only the last copy hears of changes; the buttons of this page stayed as they were. The access class lets all callers share the first load (`@jsweet.lang.Replace`).

## Risks / Trade-offs

- [Two-way binding through a hand-made component, and observing the singleton, are not proven in this project] → both are checked in a real browser, not only in GUI tests.
- [Test setups do not create child components] → GUI tests follow the page's bindings into the form, as the schematic tests do.
- [The junction hazard when GUI files change] → every Gradle run goes through the protective script.

## Open Questions

None.
