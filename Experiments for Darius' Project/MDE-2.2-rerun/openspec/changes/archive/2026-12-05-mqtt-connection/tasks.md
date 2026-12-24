# Tasks

## 1. Signal acceptance

- [x] 1.1 Implement `SignalEvent` and `SignalParser` with tests for every topic and payload rule, the size limit and the log levels; verify the tests pass
- [x] 1.2 Add the M-1 test with the replay subproject as test dependency; verify 31,884 accepted with the per-machine counts
- [x] 1.3 Implement `EventDispatcher` with tests for order and for surviving a failing consumer; verify the tests pass

## 2. Broker connection

- [x] 2.1 Add the HiveMQ dependency, `MqttSettings` and the five properties with tests for defaults and invalid values; verify the tests pass
- [x] 2.2 Implement `LineMqttService` and start and stop it in `DtpsServerApplication`; verify with a test against a closed port that attempts are spaced and limited
- [x] 2.3 Add the broker tests (acceptance in order; reconnect and resubscribe through the relay); verify they pass with a broker and are skipped without

## 3. Documentation and integration

- [x] 3.1 Document the connection settings and broker tests in `README.md`; verify an override given as documented takes effect
- [x] 3.2 Verify `gradle build -x testApp` passes without a broker, the broker tests run with `docker compose up -d broker`, no generated TypeScript exists for `dtps.mqtt`, and `backend/src/main` contains no `publishWith` or `.publish(`
- [x] 3.3 Verify the running backend: without a broker 5 attempts about 5 s apart and it stays up; after a broker restart it reconnects and subscribes again; UI starts

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
