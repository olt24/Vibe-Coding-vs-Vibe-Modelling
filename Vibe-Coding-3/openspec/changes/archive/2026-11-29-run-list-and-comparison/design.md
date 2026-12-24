# Design

## Context

`RunStore` writes `simulation_run` (identity ID, start, end, duration, the parameter vector in `DECIMAL` columns, stored results including `real_throughput`) and `simulation_parameters` (one row per run); nothing reads them back for the API. A run without `time_ended` is either the active one or one that a crash interrupted. `RunService` stores a run's start before it flags it as running, and keeps it flagged until its end is committed. `SpaWebConfig` already returns the application page for `/runs/...`; unknown UI routes show the monitoring view. PLAN.md Decisions "Request API", "Run list size" and "UI routes" and Interpretations I-13, I-16 and I-22 are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A page costs the same few queries however many runs are stored.
- A run is never shown as interrupted while it is active.

**Non-Goals:**
- Results of a single run, charts (step 16); meeting PER-5 with 20,000 runs is measured in step 21.

## Decisions

### Reading
A new package `analysis` holds `RunReader` (JDBC, bound parameters) and `RunsController` for `/api/runs`. A list page is one query that joins each run with its parameters, `ORDER BY id DESC` with `LIMIT` and `OFFSET`, plus one `COUNT(*)`; recent runs are one query with `LIMIT 3`. `changedMachines` is counted from the six vector columns of that row. The stored `real_throughput` is I-16's packages per hour. A single run's parameters come from `simulation_parameters`, so they are exactly those sent.
Alternative: adding the reads to `RunStore` — rejected: it is the writer of runs, with its own transaction and durability rules, and PLAN.md's layout names `analysis`.

### Which unended run is active
`RunService` keeps the IDs of the runs this backend has started. `RunStore.insertStarted` reports the new ID inside its transaction, before the commit, so no reader can see a run's row before its ID is known; if the start fails, the ID is removed. A run without an end is `RUNNING` if this backend started it and `INTERRUPTED` otherwise. The set is read after the rows.
Alternative: comparing with the active run of `RunService.status()` — rejected: a start is committed before it is flagged, and a run can start or end between reading the status and the rows, so an active run could show as interrupted. A backend that gives up storing a run does so only while shutting down.

### API errors
Paging parameters are read as strings and checked, and IDs are parsed by hand, so every bad value gets the API's `{"message": ...}` rather than the framework's. The ID path accepts any text.

### Views
Three standalone components, lazily loaded, in `frontend/src/app/runs/`, with a service for the three requests. Routes `runs`, `runs/compare` and `runs/:id`, in that order. A shared stream gives each view a reason to load: at first, when the active run's ID or running flag changes, when a run ends, and when the connection opens again; `switchMap` drops answers that a newer load overtook. While a reload is under way the previous data stays. The list keeps its page in the query parameter `page`, so going back returns to it. The navigation gets "Runs", marked for all three views; the list links to the comparison and both link back. Times use the browser's local time; real durations use the existing h:mm:ss.

### Tests
JUnit against the API with runs written through `RunStore` into an in-memory database: order and paging over 120 runs, changed machines, the difference, active and interrupted runs, 404 and 400, and a count of the statements a page prepares. Karma for each view, the loading stream and the navigation. A `testApp` test makes four runs through the API and follows "Done when".

## Risks / Trade-offs

- [`OFFSET` gets slower on very late pages] → 20,000 rows by primary key are small for H2; step 21 measures every view.
- [The set of started IDs grows with each run] → one number per run started since the backend started.
