# Tasks

## 1. Load generator

- [x] 1.1 Add `LoadGenerator` with its timetable and result. Verify: tests with a fake clock and sink for the number of messages, the cyclic file order, due times without drift, a slow send, a restored connection and the rate-kept rule.
- [x] 1.2 Count acknowledgements in `MqttPublisher` and add the program with validated settings, report and exit code. Verify: tests against the test broker show equal published and acknowledged numbers, held-back acknowledgements counted only when sent, and a named error without publishing for bad settings.
- [x] 1.3 Add the Gradle task `:replay:loadTest` with the properties and defaults. Verify: `gradle :replay:loadTest -Prate=0` fails naming `rate`, a short run against a test broker reports and exits 0, and the existing replay tests pass.

## 2. Push under load

- [x] 2.1 Add the test with 5 WebSocket clients at 500 messages/s with running numbers, asserting 95 % within 1 s for each client and the latest values at the end. Verify: it passes, prints its figures, and fails when the push interval is temporarily set to 1.5 s.
- [x] 2.2 Add the stalled-client test on the real server: the stalled client is disconnected during the load, the 5 others keep the 95 % within 1 s also while its send is blocked, and processing keeps its rate. Verify: it passes and prints its figures, and fails if sending is made to run on one shared thread.

## 3. Browser rendering

- [x] 3.1 Add the browser test with 5 tabs at 500 messages/s that measures arrival to on-page for each tab and checks that cards, charts and schematic nodes are the same elements afterwards. Verify: `gradle testApp` passes, prints its figures, and the test fails when the push interval is temporarily set to 1.5 s.
- [x] 3.2 Fix whatever tasks 2.1 to 3.1 or the load run show to miss a target, with a test for each fix; if nothing does, record that. Verify: the tests of groups 2 and 3 pass.
  - Result: no target was missed by the tests or by the 10-minute run, so no application code was changed.

## 4. Measurement and integration

- [x] 4.1 Run `gradle clean build`, then the new tests three more times. Verify: no failure in any run.
- [x] 4.2 With `gradle composeUp`, replay off and the 4-CPU override, run the default `loadTest` with 5 tabs open and watched. Verify: 300,000 published and acknowledged, `mqtt.received` rises by exactly 300,000, all five tabs keep updating and end with the values of `GET /api/twins`, and CPU and memory use are noted.
- [x] 4.3 Record in the README the targets, the measured results with the host they came from, how to repeat them, and the warning about the line's broker. Verify: the commands as written are the ones used, and the figures match the logs.

## Workflow follow-up

- Verify the change, then archive it with the delta specs synced.
