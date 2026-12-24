# Tasks

## 1. Message rules

- [x] 1.1 Add `TopicParser` and `PayloadReader` with `SignalEvent`/`SignalValue`; verify backend tests for every topic rule and every payload rule, including the size limit and `isExecuting`
- [x] 1.2 Add `IngestionPipeline`; verify tests for arrival order, unregistered machines, a failing handler and that a test over all of M-1 accepts exactly the counts of the six machines

## 2. Connection

- [x] 2.1 Add the HiveMQ dependency, `MqttSettings`, the properties and `ReconnectPolicy`; verify tests for defaults, overrides, invalid values and attempt counting with reset
- [x] 2.2 Add `LineMqttService` and start and stop it from `DtpsServerApplication`; verify the closed-port test gives up after the configured attempts and `gradle :backend:test` passes without a broker
- [x] 2.3 Add the broker test; verify with `docker compose up -d broker` that it runs, is not skipped and passes
- [x] 2.4 Document the connection settings and the broker test in `README.md`; verify the documented command runs as written

## 3. Integration checks

- [x] 3.0 Add `simplelogger.properties` so that log lines carry a time; verify the reconnect attempts of 3.2 show it
- [x] 3.1 Verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` passes
- [x] 3.2 Start the backend without a broker; verify 5 attempts about 5 s apart are logged and the application stays up
- [x] 3.3 Restart the broker while the backend is connected; verify it reconnects, subscribes again and receives each message once
- [x] 3.4 Verify that searching `backend/src/main` for `publishWith` and `.publish(` finds nothing, and that backend and UI start

## Workflow follow-up

- Verify the change with `openspec-verify-change`.
- Archive the change with `openspec-archive-change`.
