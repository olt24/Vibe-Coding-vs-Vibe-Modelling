# Design

## Context

Runs are stored by `RunStore`; nothing reads them yet. The generated list of all runs loads every run with its series, which a view must not do with 20,000 runs. `RunBanner` already holds the hidden "Open results" button.

## Goals / Non-Goals

**Goals:** ANA-1, ANA-3, SIM-10 and PER-5 for these two views.

**Non-Goals:** charts and the machine table (19), comparison (20), suggestions.

## Decisions

**D1 – The backend names the window.** A new method `List<Long> newestRunIds(int count)` of `SimulationService` returns the newest IDs. It reads IDs only, through the generated DAO, and sorts them; the mock persistence of tests has no DAO, so `FtdtMock` supplies the IDs itself through a small interface. A synchronised attribute holding a list was rejected: each user pages on their own.

**D2 – The list loads what it shows.** `RunList` asks for one ID more than it shows, to know whether older runs exist, and loads the shown ones by ID, one by one. PLAN's batch loading with `loadAllSimulationRunWithIDs` was tried and rejected: from a browser the backend receives only the first ID of the batch (the list showed one run), and runs loaded that way do not report changes. Runs already loaded are not requested again. It asks for the IDs again when the active or last ended run of the service changes.

**D3 – The view takes the run ID from the address** and loads that run itself if the generated page cannot show a missing one (`gui/RunView/<id>` either way). "Run not found" is shown once loading has finished without a run.

**D4 – The offer is remembered by the application.** A static memory holds the ID of the run the application saw active until the user answers. A run is offered when that run is no longer active; so nothing is offered for runs that ended before. The dialog is a panel of the banner laid over the page: a `GemDialog` created already open did not show in the browser.

**D5 – Texts are made in one helper** (`gui.RunTexts`): times in local time as on the monitoring page, durations, numbers with fixed decimals, the parameter summary.

**D6 – Results of a running run are not shown**; they do not exist yet. An interrupted run shows its empty results.

**D7 – Kept objects for what is deleted later.** With 20,000 runs in the database the backend lets idle objects go from its memory, and the generated delete then fails with a `NullPointerException`: live and simulated activity samples stopped being dropped. Whoever deletes samples or packages later now holds the objects, not only their IDs. Found in the browser check of this change and reproduced in a test.

## Risks / Trade-offs

- [Fifty requests for a page of the list] → measured in the browser with 20,000 runs.
- [Sorting 20,000 IDs on every request] → milliseconds; measured by the PER-5 test.
- [Asynchronous loading in the browser differs from the JVM tests] → both pages are checked in a real browser, also with many runs.
- [A reload forgets which run was watched] → no offer then; the banner button remains.

## Open Questions

None.
