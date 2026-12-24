# Tasks

## 1. Model and spike

- [x] 1.1 Add `SimulationRun`, `SimulationParameters`, `MachineResult` and the two compositions (roles `run`, `params`, `results`) to `models/Ftdt.umlp` exactly as in PLAN step 09, with typed literals for initialisers; run `gradle :backend:build -x test`. Verify: the build passes.
- [x] 1.2 Write the 63-byte check over every identifier of `backend/build/umlp2java/resources/Ftdt.sql` (with `$` allowed) and run it. Verify: it prints nothing; if it does, stop and report which names collide.
- [x] 1.3 Spike (throw-away test): find the builder order for a run with its parameters and six results, whether `timeEnded` can stay unset (builder, setter, SQL layer), and how the three list attributes are built and read. Verify: the outcomes are written into design.md D1; if the plan's model cannot work, pause and ask.
- [x] 1.4 Remove the throw-away code. Verify: `gradle :backend:test` still passes.

## 2. RunStore

- [x] 2.1 Create `RunParameters`, `MachineOutcome`, `RunOutcome` in `ftdt.sim` (plain Java, `@jsweet.lang.Erased`, six outcomes in process order enforced). Verify: unit tests check the validation (six outcomes, process order, positive values where required).
- [x] 2.2 Create `RunStore.createRun` per D3 and the spike result (name, vector fields, parameters, six empty results, running, end time unset or its sentinel). Verify: a test reads back all stored values.
- [x] 2.3 Create `RunStore.finishRun` per D3 (writes all Table 5.1 values, end time, duration, `running=false`; rejects an unknown id, a finished run and a run that is not running, with no change). Verify: tests for the three rejections and for the written values.
- [x] 2.4 Write the restart test, the two-runs test, the unfinished-run test, and a test that no source file calls `deleteSimulationRun` (search of `backend/src` and `frontend/src`). Verify: `gradle :backend:test` passes, and a deliberately wrong write makes the restart test fail.

## 3. Wrap-up

- [x] 3.1 Delete the development database folder `backend/data/` (the backend runs from `backend/`) (old schema, no migration), start the backend once to check that the schema is created and the backend starts, then stop it. Verify: the log shows the schema creation and no error; port 8081 is free again.
- [x] 3.2 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 3.3 Run `gradle build -x testApp`, the 63-byte check, and `grep -rn deleteSimulationRun backend/src frontend/src`. Verify: build green, the check and the grep print nothing.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
