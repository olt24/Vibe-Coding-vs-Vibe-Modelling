# Design

## Context

All 23 earlier steps are archived. The parts have their own tests: the engine and run control (steps 10 to 13), the optimizer (21), the windowed list and the compare page (18, 20), the ingest with malformed messages (03, 05), the deployment (23). What is missing is a measurement with 20,000 runs of the operations that a user triggers, and walks through the running system. See proposal.md.

## Decisions

**D1: One slow test.** `RunListLoadingTest` already seeds 20,000 runs through `RunStore.createRun` (the generated builders) into an H2 file and measures the first list page and the newest three. It gets an optimization request (`OptimizationStore.request` with the shared run index that `createRun` fills) and the load of one run with its parameters, results and lists, as the run view does. A view that fails is fixed by limiting what it loads, not by relaxing the limit.

**D2: Search.** The check is the `grep` of the plan; hits in comments are reported and judged.

**D3: Walk-through on the compose system.** A script drives the application at `http://localhost` like a new user: from the Monitoring page to Simulation, Start run with the defaults, and the results from the banner. Clicks are counted and the time is measured. The default run lasts 75 minutes real time at s = 2 (T = 150 min), which the page states next to the form; the walk therefore also stops the run, which stores its results up to that point, and the finding is recorded.

**D4: REL-1 end to end.** `mosquitto_pub` in the broker container publishes a malformed message to a topic the backend subscribes to while the replay runs; the counters of the periodic backend log line show one more error and a growing number of processed messages.

**D5: Acceptance table.** AC-1 on the compose system (done in step 23, repeated for the record), AC-2 to AC-9 through the named tests of steps 10 to 13 and 21, and AC-7/AC-8 once through the user interface with the default parameters at s = 50.

**D6: Records.** The measured values and findings are written into the change (`tasks.md`) and the final report; nothing is changed in the code where a check passes.

## Results

- **Scale (20,000 runs, after a restart so nothing is cached):** first page of the run list 5 ms, newest three runs 2 ms, one run view 1 ms, optimization request 320 ms (with the index loaded for all 20,000 runs in 969 ms at start-up). All far inside the limits (3 s and 10 s); no view had to be changed.
- **SEC-2, SEC-3:** `grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java` prints nothing; no other SQL calls were found. The connection comes from `database.properties` with environment overrides, the broker from `MQTT_BROKER_URL`, the seed from `FTDT_RANDOM_SEED`, the replay from `REPLAY_*`; the values in the code are defaults that the environment overrides.
- **REL-1 (compose system, replay running):** a malformed message and a message with a string instead of a number were published with `mosquitto_pub`; the error count rose from 0 to 1 and the processed count kept growing (3,500, 4,239, 4,981 in the next log lines); the other message was ignored.
- **USE-1 (scripted first-time walk, compose system):** Monitoring → "Simulation" → "Start run" (all defaults, one click) → "Stop run" → "Open results" (button of the offer after the run ended): 4 clicks, 11 s of script time, no instruction beyond labels; the page states the real duration of the defaults (4500 s). A default run lasts 75 minutes real time at s = 2, so the walk stops the run, which stores its results up to that point. The time of a human was not measured.
- **AC-7/AC-8 numbers through the UI (defaults, s = 50):** generated packages 86, total energy 731.10 Wh, packages per hour 36, 34, 16, overheating events 0, 1, 1, 5, 1, 1; the run took 181 s.
- **AC-1:** repeated in step 23 on the compose system (all six cards and the MultiProcessing01 details equal Table 7.1).
- **Acceptance table through tests:** AC-1 `RecordingM1Test`; AC-2 `RunResultsTest`, `SimulationEngineTest`; AC-3 `RunControllerTest`, `SimulationEngineTest`; AC-4 `RunControllerTest`, `OverheatingTest`, `RunSessionTest`; AC-5 `OverheatingTest.ac5…`, `RunResultsTest.ac5`; AC-6 `OverheatingTest`, `RunResultsTest`; AC-7, AC-8 `RunSessionTest`; AC-9 `OptimizerTest`, `OptimizationCommandsTest`.
- **Suites:** `gradle test -PincludeSlow=true` passes (331 backend tests including the three slow ones, 123 frontend tests) and `gradle build -x testApp` passes.

## Risks / Trade-offs

- [A default run at s = 2 takes 75 minutes] -> the form shows the real duration and speed can be raised; recorded as a finding of the walk-through.
- [Timings depend on the machine] -> the limits are far above what is measured; the values are recorded.
