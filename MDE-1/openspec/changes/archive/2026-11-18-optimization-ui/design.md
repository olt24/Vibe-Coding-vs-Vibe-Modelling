# Design

## Context

Step 21 provides the commands `RequestSuggestions` and `DiscardRequest` and the persistent `OptimizationRequest` with three `Suggestion` objects. The run view (steps 18, 19) takes the run as its page parameter; the Simulation page and the reusable `SimulationParameterForm` exist (step 14). Lessons that apply: helper results are read into local variables, the browser holds a copy of every list parameter (created and deleted objects need the notification overrides), `GemButton.routerLink` does not navigate (`Router.navigate` does), `.gui` list items are separated by commas, a `GemDialog` needs a settable variable, GUI files are backed up during dev-server work. See proposal.md.

## Decisions

**D1: State.** `RunView` gets two-way state variables for the seven checkboxes (`keepG`, `keepMSortingLine01`, … in process order, default false) and for the selected goal (a string). `GemCheckBoxInput(checked = …)` with an instance name per checkbox, because each is bound to its own variable.

**D2: The request.** The button handler sends `RequestSuggestions` through `CommandManager.executeCommand`; the command classes are transpiled and their `doAction` is backend only. The page has a list parameter `List<OptimizationRequest> optimizationRequests` (all requests; there are only a few) and shows the request with the run's id and the highest id; a new request first sends `DiscardRequest` for the shown one. `notifyOptimizationRequestAdded/Deleted` replace the held list with fresh lists, like the other pages.

**D3: Goals and table.** Three buttons select the goal (`MAX_PACKAGES_PER_HOUR`, `MIN_ENERGY_PER_HOUR`, `MIN_ENERGY_PER_PACKAGE`); the selected one is marked. The table lists the parameters that are not fixed in the request (`fixG`, `fixM…` flags): helper `suggestionParameters(request)` gives their names (`g`, `m SortingLine01`, …) and `currentValue(name, run)` and `suggestedValue(name, request, goal)` the texts. The suggestion of the goal is found among the three of the request by its goal; switching reads a different suggestion and changes nothing else.

**D4: Leaving the page.** `RunView.destroy()` sends `DiscardRequest` for its request. A request that was handed over to the Simulation page is kept: the button sets a flag first, and the request is deleted by the next start-up (step 21) or by a later request; an open suggestion page needs its `Suggestion` while the run view is already gone.

**D5: The hand-over.** "Use these values" navigates with `Router.navigate("gui", "SimulationFromSuggestion", suggestionId)`. The page `SimulationFromSuggestion(Suggestion suggestion)` is the Simulation page with its form values set from the suggestion in `init()` after the generated initialisation, see D7 (T as days, hours, minutes; s; g; six m with one decimal as text); the handlers are those of `Simulation` (start, stop, restore defaults), so Start works as usual. The small logic that turns a suggestion into the eleven strings is a plain static helper `SuggestionLogic` with tests.

**D6: Tests.** `SuggestionLogic` tests; SimulatedGUI tests with one stored run: a request with g fixed shows three suggestions and a table without the g row, switching goals changes the values without a new request, a second request replaces the first, `destroy()` leaves no request, the prefilled page has the suggested values; a browser check with a real run.

**D7: Order of the generated initialisation.** The page `SimulationFromSuggestion` gets its `Suggestion` by the id of the route inside the generated `init()`, so the form values are set after `super.init()`; setting them before gave the defaults in the browser.

**D8: A crash leaves a run active.** The browser check found that after the backend had been killed during a run, the stored singleton still said `runActive` and the run still `running`, so Stop did nothing and Start stayed disabled. Start-up now resets `runActive` and `activeRunId` of the singleton and marks runs left `running` as not running (`SingletonRunStatusSink.resetRunState`, `RunStore.endInterruptedRuns`), with a restart test. With few stored runs all candidates predict the same (all runs are the nearest), so the three goals can show equal suggestions; that follows from OPT-3.

## Risks / Trade-offs

- [The handed-over request lives until the next start-up] -> acceptable and documented; requests are small.
- [Duplicated handlers in the two Simulation pages] -> small, and both are covered by tests.
