# Tasks

## 1. Backend push

- [x] 1.1 Add change listeners for saved machines and changed statistics and use `save` in every writer; verify `gradle test` passes
- [x] 1.2 Add `PushHandler` with per-client queues at `/ws`; verify tests that a stalled client does not delay others and is closed when its queue fills
- [x] 1.3 Add `MachinePush` with the timing rules; verify JUnit tests with a WebSocket client: state change within 1 s, every state in order, coalesced other changes, nothing when unchanged, stats on change

## 2. UI data

- [x] 2.1 Add the models, HTTP client and `LiveDataService`; verify Karma tests for snapshot after connect, held-back pushes, reconnect after 2 s and refetch
- [x] 2.2 Add the formatting functions and icons; verify Karma tests for every attribute rule of MON-3 and I-6

## 3. Views

- [x] 3.1 Add the details dialog and its opening service; verify Karma tests for content per type and live updates
- [x] 3.2 Build the overview with grid, list and dialog; verify Karma tests and a Playwright test for order, grid/list switching and the dialog from both layouts

## 4. Documentation

- [x] 4.1 Update `README.md` with the overview and the push messages; verify the described behaviour in the integration check

## 5. Integration check

- [x] 5.1 With broker, replay, backend and UI running, verify in a browser that states in the overview and gripper values in an open dialog change without reload, and that restarting the backend recovers
- [x] 5.2 With the replay stopped, publish `not json` to ConveyorBelt #1's `isExecuting` and verify ERROR appears in under 1 s
- [x] 5.3 Verify `gradle build` passes
