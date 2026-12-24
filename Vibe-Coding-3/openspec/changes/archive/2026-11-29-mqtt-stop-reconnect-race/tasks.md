# Tasks

## 1. Fix

- [x] 1.1 Add the hook and a test that holds the loss handler across a stop. Verify: the test fails without the fix
- [x] 1.2 Cancel late reconnect timers after a stop. Verify: the new test and the existing subscriber tests pass, also repeated

## 2. Integration

- [x] 2.1 Run `gradle build` and the CI build on Linux. Verify: both pass

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it.
