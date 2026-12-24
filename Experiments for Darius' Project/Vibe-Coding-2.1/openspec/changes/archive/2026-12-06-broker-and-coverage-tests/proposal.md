## Why

The SRS asks for automated tests of topic and payload parsing, the machine registry, message processing against a real broker, and the simulation model (MAI-2). Everything but the real-broker part is tested in-process; nothing yet shows that the backend, subscribed to a real Mosquitto, ends up in the states AC-1, AC-2 and AC-3 expect.

## What Changes

- A Gradle task `brokerTest` runs JUnit tests tagged `broker` against a real broker: the AC-3 messages, then on a fresh backend context all of M-1, published in order with retain off and at most 2,000 messages a second.
- The tag is excluded from `test` and `build`. Without a reachable broker `brokerTest` fails at once with a message telling to run `docker compose up -d broker`.
- The existing tests are checked against the MAI-2 list; one test now asserts all six cycle times together.
- `README.md` documents the test commands.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `test-pipeline`: the broker tests, their task and the coverage MAI-2 names.

## Impact

Build script and tests only. The product code gets no publishing function (CON-3); the test publisher is test code.
