# Design

## Context

Step 21 provides the commands `OptimizationService.executeRequestSuggestions` and `executeDiscardRequest` and the objects `OptimizationRequest` (with its `suggestions`) and `Suggestion`. `RunView` (steps 18, 19) already loads children asynchronously into fields and builds plain data once.

## Decisions

1. **State in the page.** `RunView` gets seven `?boolean` page parameters for the checkboxes (`keepG`, `keepSortingLine01`, ...; `GemCheckBoxInput(checked = ...)`). The request is made by an `@Async` method: it discards the page's earlier request, remembers the flags, calls `executeRequestSuggestions`, then waits until `OptimizationService.lastRequestId` differs from its value before the command (polling every 250 ms, at most 5 s), loads that request with the optional accessor and loads its three suggestions into a field in goal order. Chart-like rule of the project: the loaded objects are read into plain fields once; getters only read fields.
2. **Rows from a plain helper.** `SuggestionRules` (static, JSweet-safe) builds the rows (name, current, suggested) from the flags at request time and the values; the page returns them through `getSuggestionParameters()` and `getSuggestionCell(name, column)` as in the machine table. Flags used for the table are the ones at request time, not the live checkboxes, so ticking a box afterwards does not change the shown table.
3. **Goal selector.** Three `GemButton`s switch an index field; nothing else happens. The selected goal is named in a text line.
4. **Hand-over.** "Use these values" navigates to `/gui/SimulationFromSuggestion/<suggestion id>` in the click handler (`GemButton` ignores `routerLink`) and marks the request as handed over so that `destroy()` does not delete it.
5. **Why the singleton and `Suggestion.requestId`.** First tried: look the new request up in `FtdtManager.getOptimizationRequestList()` or its ID list. The client caches that list for the whole browser session and never adds later requests to it, so only the first request of a session was found (seen in the browser and in the mock). A suggestion has no navigation to its request either. Therefore the model got `OptimizationService.lastRequestId` (a singleton is synchronised live) and `Suggestion.requestId`, both set by `OptimizationStore.request`. Two users requesting at the same moment could read each other's ID; the page checks the run ID of the request it found and otherwise reports that the suggestions could not be created.
5a. **Refresh.** The page shows plain fields that are loaded asynchronously, which the generated page does not observe. A page parameter `suggestionState` is read by every dynamic getter and set to a new value after each change of the suggestion state, so the page asks the getters again.
5b. **Init chain.** The generated `init…` methods of the page parameters call each other; an override of `initRun` or `initSuggestion` has to call the next one (`initKeepG`, `initDaysEntry`) in every path, otherwise the defaults of the following parameters are never set.
5c. **`SimulationFromSuggestion`.** `page SimulationFromSuggestion(SimulationService simulationService, Suggestion suggestion, ?String daysEntry ..., ...)` has the layout of the Simulation page. Its HWC class overrides the generated initialisation of the suggestion (lookup with the optional accessor so an unknown ID is not an error), sets the eleven entries from the suggestion and then deletes the request the suggestion belongs to: the suggestion carries the ID of its request. The Start/Stop logic of `Simulation.java` is copied (about 60 lines); sharing it is not possible because both are page classes. The owner is deleted with `executeDiscardRequest(suggestion.getRequestId())`.
6. **Deleting on leaving.** `RunView.destroy()` (generated, empty) is overridden: if a request exists and was not handed over, `executeDiscardRequest` is called. The start-up clean-up of step 21 covers a closed browser tab.
7. **Pure helpers for entries.** `SuggestionRules.wholeEntry` and `decimalEntry` formats the numbers with `SimulationFormRules.oneDecimal`, so the prefilled form passes its own validation.

## Risks

- The singleton value reaches the client a moment after the command answers; the polling covers it (seen: at most one or two rounds).
- Two users requesting for the same run at the same time may see each other's newest request; accepted.
