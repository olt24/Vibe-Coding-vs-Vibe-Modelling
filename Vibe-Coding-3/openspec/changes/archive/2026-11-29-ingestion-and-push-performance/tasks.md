# Tasks

## 1. Load generator

- [x] 1.1 Add the settings of the load generator with their defaults and checks. Verify: JUnit tests in `replay` for the defaults, each given value, non-positive and non-numeric rate and duration, and unknown arguments pass
- [x] 1.2 Add `LoadGenerator`: fixed-rate cyclic publishing, the in-flight limit, the wait for acknowledgements and the three failure cases, never sending twice. Verify: JUnit tests with a fake link and clock for due times, cycling, counts, lost connection, missing acknowledgements and a rate that cannot be kept pass
- [x] 1.3 Add `LoadTestMain` and the Gradle task `loadTest`. Verify: a JUnit test against the stand-in broker finds the published lines, QoS 1 and no retain flag, and exit codes 0, 1 and 2; `gradle :replay:loadTest -Pseconds=2` against a stand-in or this project's own broker reports 1,000 published and acknowledged

## 2. Push latency

- [x] 2.1 Move the stalled-client socket into a shared test helper. Verify: `StalledClientTest` still passes
- [x] 2.2 Add `PushLatencyTest` with five clients at 500 messages a second, including its checks of values, count and reached rate. Verify: it passes and prints the measured latencies per client; with the push interval set to 1.5 s for one trial run it fails
- [x] 2.3 Add the run with a stalled sixth client. Verify: it passes, and the stalled client is dropped during the load

## 3. Rendering

- [x] 3.1 Add `RenderingUnderLoadBrowserTest` with five pages. Verify: `gradle testApp` passes and the test prints the measured latencies per page
- [x] 3.2 Fix whatever misses a target in tasks 2.2, 2.3 or 3.1, and record the cause in `design.md`; if nothing misses, record that. Verify: all three pass

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, and start `gradle bootRun`. Verify: both pass and the UI is served
- [x] 4.2 With `gradle composeUp`, the replay off, the containers limited to 4 CPUs and 5 tabs open, run the 10-minute `loadTest` against this project's broker. Verify: 300,000 published and acknowledged, `mqtt.received` rises by exactly 300,000 and keeps pace during the run, all five tabs keep updating, no backend errors; then stop the system and leave other projects' Docker data and containers unchanged
- [x] 4.3 Add the performance section to `README.md`: results, the machine they come from, how to repeat them and the warning about the broker. Verify: its commands and figures match the runs

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
