# Tasks

## 1. Storage

- [x] 1.1 Add the four tables to the schema and `RunStore` with the start and end transactions. Verify: tests that a started run has its parameters, vector order, name and no results; that an ended run holds every Table 5.1 value, six machine results and every package; that IDs increase; that a failure during the end leaves nothing of it; and that all survives closing and reopening a file database with the schema run again. The SQL rules test passes.

## 2. Running

- [x] 2.1 Add the parameters with their validation. Verify: tests of every limit, of each kind of fault with a message naming the field, of exact decimals, and of the conversion to engine parameters.
- [x] 2.2 Add `progress()` to the engine. Verify: tests that it equals the results' figures during and after runs with overheating.
- [x] 2.3 Add the run service with the clock, the ticks, start, stop, end at T, status, failures and shutdown, and the `Random` bean. Verify: tests with a controllable clock of AC-7 at exactly 5.00 min, AC-8 paced tick by tick, the pace, the end at T, a stop at the time of an event, one run at a time under concurrent starts and during storing, failures at start and end, and shutdown.

## 3. API

- [x] 3.1 Add the three endpoints with their error answers. Verify: tests on the running application of 201, 400, 409, 415 and 500 with `{"message"}`, the progress fields during and after a run, AC-7 through HTTP, and a run that ends by itself in real time.
- [x] 3.2 Refuse changing requests of other origins. Verify: tests that a foreign `Origin` gets 403 without effect and that no `Origin` and FT-DT's own work.
- [x] 3.3 Verify with the whole application that a run leaves the live twins and ingestion alone, and that an orderly shutdown stores the active run while a killed one stays without results. Verify: tests of both.

## 4. Integration

- [x] 4.1 Measure storing and reading back a 365-day run in a file database, and memory used. Verify: every package is stored, and the time is well inside the grace period.
- [x] 4.2 Add the stop grace period to `compose.yaml` and document the API in the README. Verify: the README's commands work as written.
- [x] 4.3 Run `gradle clean build`, then AC-7 by hand with `curl` against `gradle bootRun`, and a restart showing the run is still stored. Verify: running is false after the stop, the stored values match AC-7, and the build passes.
- [x] 4.4 With `gradle composeUp`, stop the system during a large run and start it again. Verify: the run is stored with end time and results.
  - Result: a 365-day run stopped after a minute was stored complete (504 packages; at s <= 500 no more can be reached in a short check), and the backend has the 120 s stop timeout. The time to store the largest run is what 4.1 measured.

## 5. Verification fixes

- [x] 5.1 Make both run commits reach the disk before they are reported. Verify: a test that kills a second Java process right after each commit and finds the data, and that fails without the change.

## Workflow follow-up

- Verify the change, then archive it with the delta specs synced.
