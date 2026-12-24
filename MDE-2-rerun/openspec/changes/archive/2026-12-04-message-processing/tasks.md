# Tasks

## 1. State

- [x] 1.1 Add `MachineValues` and `TwinState` in `ftdt.ingest` with initial values of Table 3.1, copies on read, transition counters and changed markers; unit tests for initial values, copy isolation, transitions and change markers pass

## 2. Processing

- [x] 2.1 Add `MessageProcessor` with topic, payload and catalog checks, logging and the outcome value; tests for a 6-segment topic, non-JSON, trailing text, non-object, missing and unusable `value`, unknown machine, unknown signal (logged once), signal of another type, wrong value type, null input and malformed-then-valid pass
- [x] 2.2 Implement the Table 3.1 rules for all five machine types; tests for every signal, ejectors without colour, false position values, negative and large counts pass
- [x] 2.3 Add the AC-1 test feeding all lines of M-1 in file order; verify Table 7.1 and the transition counts 2, 4, 2, 14, 2, 4 pass

## 3. Documentation

- [x] 3.1 Correct the high bay signal names in `PLAN.md` step 03 to `highbayActCantileverForward/Backward`, `highbayActUp/Down`; verify `grep -n "CantileverForward/Backward/Up/Down" PLAN.md` finds nothing

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp`; verify success
- [x] 4.2 Verify `ftdt/ingest` imports no MQTT, database, Spring or manager types, and the SEC-2 search over `backend/src/main/java` finds nothing

## Workflow follow-up

- Run the MontiGem reviewers after apply, then `/openspec-verify-change` and `/openspec-archive-change`.
