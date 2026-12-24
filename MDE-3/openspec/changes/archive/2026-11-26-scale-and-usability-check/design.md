# Design

## Context

The earlier steps have regular tests for the 20,000-run cases of single parts (`RunListLoadTest`, `RunCompareLoadTest`, `OptimizerScaleTest`). This step needs one `slow` test that runs all of them against the same 20,000 seeded runs, and the checks that only the running system can give.

## Decisions

1. **Slow scale test in the frontend test source set**, because it needs the page classes (`RunList`, `RunCompare`, `RunView`) and the backend classes (`OptimizationStore`, commands) at once. It seeds through the generated builders in the backend context (as `RunCompareLoadTest`), then times: (a) `OptimizationStore.loadIndex` plus the `RequestSuggestions` command, (b) `RunList` start (IDs, sort, batch load of 50), (c) `RunCompare` start, (d) `RunView` start for one run (parameters, six results, charts). Seeding is not timed. Tag `slow`; run with `-PincludeSlow=true`.
2. **Source rules as a regular backend test** that scans `backend/src/main/java` for `jdbc`, `prepareStatement`, `createStatement` and for `password`/`passwd`/`secret` outside comments. It finds the sources from the test's working directory (`src/main/java`, or `backend/src/main/java` from the project root).
3. **First-use test** on the page classes: the Simulation page with defaults can be started (Start enabled), after a Stop the banner has "Open results" and the click navigates to the run view. The clicks are counted in the test: navigation, Start, Stop, Open results.
4. **USE-1 path and the default run.** The default run takes 4500 s of real time (T = 150 min, s = 2), so "open its results from the banner" within five minutes is only possible after "Stop run"; the path is therefore Simulation, Start, Stop, Open results (four clicks), or three clicks if the user waits for the end. No new call-to-action is needed, because the path is shorter than five clicks. The pages carry labels only, plus a status line.
5. **Checks on the running system** use the compose system of step 23 and a headless browser: USE-1 timing and clicks, REL-1 with `mosquitto_pub` of a malformed payload and a bad topic while the endless replay runs (the log line "Ingest counts: processed=... ignored=... total=..." every 10 s must keep growing), the AC-5 run at s = 50 (180 s real) and another at s = 100 for AC-8, and the Stop run for AC-7.
6. **AC table.** The acceptance criteria are tied to the tests that check them (found by the `AC-n` names in the test sources) and all are run by the full build.

## Risks

- The 20,000-run seeding takes some time in the slow test; only the measured parts are timed.
- The browser checks depend on the machine's speed; the limits (3 s, 10 s, five clicks) have large margins as measured in earlier steps (52 ms, 170 ms).

## Results (measured)

Quality checks, 20,000 stored runs (`gradle test -PincludeSlow=true`):

| Check | Mock (`ScaleSlowTest`) | H2 SQL, restarted manager (`ScaleDbSlowTest`) | Limit |
| --- | --- | --- | --- |
| PER-4 optimization request (index load + `requestSuggestions`) | 766 ms | 1310 ms + 189 ms | 10 s |
| PER-5 first page of the run list | 41 ms | 851 ms (ID list + page of 50 + their parameters, `RunListLoadDbTest`) | 3 s |
| PER-5 run comparison data | 5 ms | 595 ms | 3 s |
| PER-5 load of one run view | 0 ms | 3 ms | 3 s |

Source rules (SEC-2, SEC-3): `SourceRulesTest` finds no SQL and no credentials in `backend/src/main/java`; the greps `jdbc|prepareStatement|createStatement` and `publish(` in service/ingest print nothing.

First-use path (USE-1), compose system, headless browser from the Monitoring page: navigation entry "Simulation", "Start run", "Stop run", "Open results" in the dialog "Run finished" = four clicks, 10 s including the pauses of the script, ending on `gui/RunView/<id>` without console errors. A run that ends opens the dialog "Run finished", which covers the banner; its own button "Open results" is the intended click. No page needs instruction text beyond labels.

REL-1, compose system with the endless replay: four bad messages (malformed JSON on a valid topic, a bad topic, an empty payload, a wrong value type) published with `mosquitto_pub`; the backend count line went from `total=416` to 3452, 4812 and 6306, the backend stayed up (0 restarts, 0 SEVERE lines).

AC-5 through the user interface (T = 150 min, defaults for g and m): s = 50 (twice, 180 s of real time), s = 100 (90 s) and s = 250 (36 s, typed by mistake) all stored 86 generated packages and 731.10 Wh (AC-8: independent of the speed). Three runs stopped after about 3 s are stored as ended with their partial results (AC-7).

Acceptance table, tests that check each criterion (all pass in the full run):

| AC | Checked by |
| --- | --- |
| AC-1 | `RecordingTest`; compose system, Table 7.1 values read from the database after one pass (step 23) |
| AC-2 | `MachineModelTest`, `RunResultsTest`, `SimulationEngineTest` |
| AC-3 | `RunControlAcceptanceTest`, `SimulationEngineTest` |
| AC-4 | `OverheatingTest`, `RunControllerTest`, `RunControllerTwinsTest`, `SimulatedTwinMirrorTest` |
| AC-5 | `RunControlAcceptanceTest`, `RunChartsPageTest`; user interface at s = 50 (above) |
| AC-6 | `OverheatingTest`, `RunResultsTest` |
| AC-7 | `RunControlAcceptanceTest`; stopped runs through the user interface (above) |
| AC-8 | `RunControlAcceptanceTest`; user interface at s = 50, 100, 250 (above) |
| AC-9 | `OptimizationCommandsTest`, `RunSuggestionPageTest`; browser check of step 22 |

No product code needed a change: every check passed.
