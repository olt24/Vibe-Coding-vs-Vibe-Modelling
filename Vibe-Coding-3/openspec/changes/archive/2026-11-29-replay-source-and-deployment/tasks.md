# Tasks

## 1. Replay program

- [x] 1.1 Add the `replay` subproject (Java 21, Paho 1.2.5) with `Recording`, tested on all 31,911 lines by rebuilding each line from the parsed fields, plus offsets, pass gap and malformed lines. Verify: `gradle build -x testApp` runs the replay tests and passes
- [x] 1.2 Add `Replayer` with `Link`, `Ticker` and the window, tested with fakes: file order over several passes, exact due times and pass gap, a late message, the 1000 limit, recovery from a lost link without loss or burst, and the end after the last acknowledgement. Verify: `gradle :replay:test` passes
- [x] 1.3 Add the settings from the environment and `ReplayMain` with exit codes, tested for defaults, bad values, a bad URL and a missing file. Verify: `gradle :replay:test` passes
- [x] 1.4 Add `PahoLink` and share `FakeBroker`, extended to acknowledge and record publishes. Tests: one full pass of M-1 arrives complete, in order, QoS 1 without retain on one connection; start before the broker; a broker restart. Verify: `gradle :replay:test` passes repeatedly
- [x] 1.5 Add the backend guard test that its sources and runtime classpath contain nothing of the replay. Verify: `gradle test` passes

## 2. Deployment

- [x] 2.1 Add Jib 3.4.2 to both projects (base image, host architecture, main classes, tag, file times) and the `composeUp` task. Verify: `gradle jibDockerBuild` produces both tagged images, and the `latest` tags that existed before keep their image IDs
- [x] 2.2 Add `mosquitto/mosquitto.conf`, `compose.yaml` and `.env`, with a JUnit test of their fixed points (profile, replay broker literal, overridable backend broker, queue limits, ports, read-only recording). Verify: `gradle test` passes and `docker compose config` shows the intended services with and without the profile
- [x] 2.3 Document both modes, the settings, stopping and the trusted-network note in `README.md`. Verify: the documented commands run as written

## 3. Integration

- [x] 3.1 Run `gradle clean build` and `gradle clean build -x testApp`. Verify: both pass with the replay tests executed, without starting containers
- [x] 3.2 Run `gradle composeUp`. Verify: three containers run, the UI answers, and `mqtt.received` of `/api/status` keeps rising
- [x] 3.3 Run `docker compose down`, start with the profile empty, and verify that no replay container exists; then restore `.env`
- [x] 3.4 AC-1: `docker compose down -v`, start without replay, run `docker compose run --rm -e REPLAY_REPETITIONS=1 replay`. Verify: it exits with code 0 after about 4 minutes, `received` is 31911 and `GET /api/twins` matches SRS Table 7.1; then stop the system

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
