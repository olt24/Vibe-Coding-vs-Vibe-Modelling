# Tasks

## 1. Subscriber

- [x] 1.1 Add `IngestionConfiguration` and `MqttSubscriber` in `ftdt.service` with counting, failure isolation and configuration; unit tests without a broker for counts, the count line, a failing handler and the arrival time pass
- [x] 1.2 Add the Testcontainers test dependency and `slow` broker tests: broker started after the subscriber, receipt including a retained message, broker restart with renewed subscription, no publication by the subscriber; verify `gradle :backend:test -PincludeSlow=true --tests '*MqttSubscriberBrokerTest'` passes
- [x] 1.3 Add the `slow` load test publishing 300,000 messages at 500 per second; verify it passes with a processed count of 300,000
- [x] 1.4 Document the subscriber and the slow tests in the project context of `AGENTS.md` and `openspec/config.yaml`; verify `openspec context --json` succeeds

## 2. Integration checks

- [x] 2.1 Run `gradle build -x testApp`; verify success without the slow tests
- [x] 2.2 Verify `grep -rn "publish(" backend/src/main/java/ftdt/service backend/src/main/java/ftdt/ingest` and the SEC-2 search find nothing
- [x] 2.3 Run the backend with Mosquitto and `ReplayMain`: backend starts without a broker, logs "connected", count lines every 10 s with growing processed count and separate ignored and total counts, and "connection lost" and "reconnected" around a broker stop and start

## Workflow follow-up

- Run the MontiGem reviewers after apply, then `/openspec-verify-change` and `/openspec-archive-change`.
