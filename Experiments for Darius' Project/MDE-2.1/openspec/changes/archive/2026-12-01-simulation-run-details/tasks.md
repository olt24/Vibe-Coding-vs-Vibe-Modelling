# Tasks

## 1. Logic

- [x] 1.1 Add `RunDetailText` to `frontend/src/main/java/gui/logic` (summary, mode, slot key by process name, line order, processed text, state text, log cut) and `MAX_LOG_LINES` to `UiConstants`; verify with JVM tests for the four summaries, the six slot keys (equal to the backend's `SlotKey` and its process names), order, processed text with and without a result, all states, short, exact and long logs and `null`

## 2. The component

- [x] 2.1 Build `gui.simulation.RunDetails` (id, mode, summary, slots in line order with key, `processed / total`, state, a collapsed log per slot, stop only while running, restart only once ended) with its Java class; verify with mock tests for the four summaries, the slots and their texts, logs collapsed by default and shown after the toggle, the offers for each state and the commands sent for the run's id, and that `gradle build -x testApp` passes
- [x] 2.2 Open the details from the run list: each row is a button, the details are shown in a dialog with a close button; verify with tests that selecting a run shows its details, that the selection survives a re-sort and that a close hides them, and that the build passes

## 3. Acceptance in the browser

- [x] 3.1 Verify in the running application the values of AC-5 to AC-10 in the details (AC-5 without the comparison values), that the summary, states and logs follow a run live and after it ends, that stop shows `Stopped by user after d` with the stop as the last log line of an ERROR slot, that restart adds a run with equal results, and that the seven views open without browser errors
- [x] 3.2 Verify that a verbose run with 1,000 red and 1,000 blue workpieces at speed 10,000 leaves the page responsive with its details and a log open, shows new log lines at intervals of at most 5 s and a `lines skipped` line, and that the backend log shows no new errors

## 4. Documentation

- [x] 4.1 Record the component, the helpers and observed traps in the project notes of `AGENTS.md` and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
