## Context

The backend subscribes with Paho (`PahoBrokerConnection`, QoS 0) and queues messages in an unbounded FIFO handled by one thread, so order is kept. `RecordingMirrorTests` already feeds M-1 through the real processor and database in-process and asserts Table 7.1. `src/test/resources/config` disables MQTT for the tests.

## Goals / Non-Goals

**Goals:** the same assertions with a real broker in between; a task that is easy to run and fails clearly. **Non-Goals:** a publishing function in the product (CON-3); running the replay container in tests.

## Decisions

- **`brokerTest` is a second `Test` task** with `includeTags 'broker'`; `test` excludes the tag. `check` and `build` do not depend on `brokerTest`.
- **Fail fast without a broker.** `brokerTest` first tries to connect to `127.0.0.1:1883` and throws a `GradleException` saying to run `docker compose up -d broker`. The test classes need no check of their own.
- **Two test classes, one context each,** both with `dtps.mqtt.enabled=true`, a client ID made unique per run and their own database; the first is closed after the class so only one backend subscribes at a time.
- **Knowing the backend is subscribed.** The backend shows no such signal, so the test publishes probes on an unregistered machine topic until a recording wrapper around `MessageHandler` sees one. Probes change no machine and are not counted.
- **Test publisher** is a Paho client in test code, QoS 1 with retain off, publishing synchronously. A 2,000 messages/s pacer sleeps whenever a second's budget is used up.
- **Waiting for the end of a pass** polls until the counted messages reach the total M-1 gives (31,884) and the queue is drained, with a timeout; then the AC-1 values are asserted, reusing the Table 7.1 assertions of `RecordingMirrorTests`, moved into a shared test helper.
- **State changes during the pass** are counted by a registry change listener added by the test.
- **Coverage audit:** the existing tests are checked against MAI-2; a single test asserting the six cycle times is added.

## Risks / Trade-offs

- [Broker tests are slower and need Docker] → they are opt-in and excluded from the build.
- [A leftover replay on the broker would add messages] → the task description says to stop the replay first.
