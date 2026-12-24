# Proposal

## Why

Several quality requirements can only be judged on the complete system: the response times with 20,000 stored runs (PER-4, PER-5), the handling of invalid MQTT messages end to end (REL-1), the absence of hand-written SQL and of configuration in code (SEC-2, SEC-3), the first-time use (USE-1) and the acceptance table of the SRS (AC-1 to AC-9). Earlier steps tested the parts; this step checks the whole and fixes only what fails.

## What Changes

- A `slow` scale test seeds 20,000 stored runs through the generated builders and measures: an optimization request (≤ 10 s), the first page of the run list, the data of the run comparison and the load of one run view (each ≤ 3 s).
- A check that the backend sources contain no `jdbc`, `prepareStatement` or `createStatement`, and that the settings come from properties and environment variables.
- On the compose system: a first-time walk through USE-1 from the Monitoring page to the results of a run (clicks counted, time measured), a malformed MQTT message published while the replay runs (REL-1), a run with the default parameters at s = 50 through the user interface (AC-7, AC-8 numbers), and AC-1 once more.
- A run of the whole acceptance table through the tests and of the complete test suites including the slow tests.
- Code changes only where a check fails; the findings are recorded.

## Capabilities

### New Capabilities
- `quality-checks`: the scale, usability and reliability checks of the complete system and what they require.

### Modified Capabilities

None.

## Impact

- `backend/src/test/java/ftdt/sim/RunListLoadingTest.java` (slow test extended); possibly fixes where a check fails.
- Covers PER-4, PER-5, USE-1, SEC-2, SEC-3, REL-1 and AC-1 to AC-9.
