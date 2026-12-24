# Tasks

## 1. Scale

- [x] 1.1 Extend the slow test with an optimization request and the load of one run with 20,000 runs (D1). Verify: it passes with `-PincludeSlow=true`; the four times are recorded.

## 2. Static checks

- [x] 2.1 Search the backend sources for `jdbc`, `prepareStatement`, `createStatement` and check the configuration sources (D2). Verify: results recorded.

## 3. Running system

- [x] 3.1 Start the compose system; walk through USE-1 as a first-time user (D3). Verify: clicks and time recorded.
- [x] 3.2 Publish a malformed message during the replay (D4). Verify: error counter plus one, processed count keeps growing.
- [x] 3.3 Run the default parameters at s = 50 through the user interface (D5). Verify: 86 ± 4 generated packages and 731.10 Wh ± 5 %.
- [x] 3.4 Stop the compose system. Verify: no container of the project is running.

## 4. Whole suite

- [x] 4.1 Run `gradle build -x testApp` and `gradle test -PincludeSlow=true`; list the tests that carry AC-1 to AC-9 (D5). Verify: all pass.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
