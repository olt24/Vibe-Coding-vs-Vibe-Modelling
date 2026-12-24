# Design

## Context

The application is complete. Two slow tests measure parts of PER-4 and PER-5. A run with the defaults of Table 3.2 lasts 150 min of simulated time at speed 2, that is 75 min.

## Goals / Non-Goals

**Goals:** evidence for PER-4, PER-5, USE-1, SEC-2, SEC-3, REL-1 and AC-1 to AC-9 on the complete system; fixes where a check fails.

**Non-Goals:** optimising what meets its limit; changing the defaults of the SRS.

## Decisions

**D1 – One scale test.** `ftdt.ScaleTest` seeds once and measures everything, each time after emptying what the backend holds in memory; `RunListLoadTest` and `OptimizationLoadTest` go. It stands for what the views load; the views themselves are timed in a browser on a database of the same size.

**D2 – The stop button names what stopping gives.** USE-1 allows 5 minutes, a default run takes 75. The way to results in time is to stop the run, which stores its results (SIM-4, SIM-9); "Stop run and keep results" says so. A shorter default is excluded by Table 3.2, a second start button would not shorten a run with default parameters.

**D3 – First use is walked through by a script** that clicks only elements by their labels and counts the clicks. That is no test with a person who has never seen the application.

**D4 – Acceptance criteria.** AC-1 on the composed system; AC-2 to AC-9 by the tests that exist; AC-5, AC-7 and AC-8 additionally through the user interface.

## Risks / Trade-offs

- [Timing through the interface depends on the machine] → the limits of AC-5 are on counts and energy, which do not depend on speed.

## Open Questions

None.

## Results

Measured on 2026-12-04 on one Windows machine.

- **PER-4, PER-5** with 20,000 stored runs, one of a simulated year. `ScaleTest`: optimization request 190 ms, run list 46 ms, comparison 1 ms, view of a run 1 ms, view of the year 9 ms; start of the backend 4.1 s. In a browser on a local database: run list 1.5 s, view of a run 0.4 s, suggestions 0.3 s, comparison 0.1 s, view of the year 0.9 s, full reload on the list 2.4 s. No view needed a fix.
- **SEC-2, SEC-3:** the search for `jdbc|prepareStatement|createStatement` in the backend sources finds nothing; configuration comes from environment variables and `database.properties`.
- **USE-1:** on the composed system four clicks (Simulation, Start run, Stop run and keep results, Open results), 25 s.
- **REL-1:** seven malformed messages (broken JSON, wrong type, empty, array, unknown machine, huge number, 1 MB of random bytes) during the replay; the count of processed messages kept growing, no exception in the log.
- **Schema check:** no two primary key names collide.

| Criterion | Evidence | Result |
|---|---|---|
| AC-1 | composed system, one pass of the recording; `RecordingAcceptanceTest` | all six machines as in Table 7.1 |
| AC-2 | `SimulationEngineTest`, `RunResultsTest.acceptanceRunAc2` | passes |
| AC-3 | `SimulationEngineTest`, `RunResultsTest.acceptanceRunAc3` | passes |
| AC-4 | `OverheatingTest`, `RunResultsTest.acceptanceRunAc4` | passes |
| AC-5 | `OverheatingTest`, `RunResultsTest.acceptanceRunAc5`; interface at s = 50 | 150 expected, 86 generated, 731.10 Wh, overheating 0, 1, 1, 5, 1, 1 |
| AC-6 | `OverheatingTest`, `RunResultsTest.acceptanceRunAc6` | passes |
| AC-7 | `RunControllerTest`; interface, stopped 15 s after the start at s = 20 | no longer running, 2 generated, 1 completed, 20.25 Wh |
| AC-8 | `RunControllerTest`; interface at s = 50 and s = 500 | both 86 generated and 731.10 Wh |
| AC-9 | `OptimizerTest`, `OptimizationStoreTest` | passes |
