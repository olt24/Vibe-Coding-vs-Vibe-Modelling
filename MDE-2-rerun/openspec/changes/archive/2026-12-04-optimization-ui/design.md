# Design

## Context

`OptimizationService.requestSuggestions` returns the ID of a request with three suggestions; `discardRequest` removes it. `gui.RunView` loads its run itself, also again when the address changes; `gui.Simulation` holds the entries of the form as its own variables.

## Goals / Non-Goals

**Goals:** OPT-1, OPT-2, OPT-4 and OPT-5 in the application.

**Non-Goals:** showing predicted figures; keeping suggestions.

## Decisions

**D1 – The section lives in `RunView`**, as PLAN says, which also discards the request in `destroy()`.

**D2 – The table follows the request**, whose flags say what was fixed, not the checkboxes of the moment. Its rows are g and the six multipliers; T and s are copies of the run's and are not suggested.

**D3 – Three buttons choose the goal**; the heading of the table names it.

**D4 – The values are handed over, not the object.** PLAN named a page `gui.SimulationFromSuggestion(Suggestion s)`. Such a page loads the suggestion by ID after the run view was left, which is when the view discards its request, so the suggestion may be gone; and it would be a second copy of the simulation page. Instead "Use these values" copies the parameters into `gui.SuggestionPrefill` and opens the simulation page, which takes them over once. After a reload the page shows its defaults, as with typed entries.

**D5 – A request is discarded** on `destroy()`, before another is made and when the page loads another run; one that arrives after the view was left is discarded on arrival. A closed browser leaves it to the clean-up at the start of the backend.

**D6 – The page keeps the chain of default values.** The generated method that loads the run also starts giving the page variables their values; the replacement now goes on with it, and the lists of the page accept a missing run, as they are read once even while hidden. Found by the tests of this change: without it the checkboxes had no value.

## Risks / Trade-offs

- [Checkboxes and tables behave differently in the browser than in JVM tests] → the whole flow is checked in a real browser, including that requests disappear.

## Open Questions

None.
