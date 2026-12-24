# Design

## Context

Parsing, processing, registry and engine have unit tests. The broker is used by one test that stops at accepted signal events. `DtpsServerApplication` already reads `dtps.mqtt.topic-filter`, `dtps.mqtt.client-id` and `dtps.machines.config`, and the machine configuration holds the base topic.

## Goals / Non-Goals

**Goals:**
- Every rule named by the step has a test that would fail if the rule changed.

**Non-Goals:**
- Changing behaviour, browser or Karma tests, a coverage tool, a test container.

## Decisions

**End-to-end test starts the real application** in the backend test JVM, instead of wiring parser, dispatcher and service by hand, so that the properties and the start-up wiring are part of what is tested. Its test configuration is a free server port, a unique client ID, the topic filter `dtps-test/<uuid>/#` and a temporary copy of the shipped `machines.json` with `baseTopic` `dtps-test/<uuid>/`, set as system properties for the time of the test because the backend's shell would read command line arguments; the shell runners are off. The test learns that the backend has subscribed by telling the high bay to execute until it shows it. The two segments of the base topic keep the instances in segments 1-4. The broker is checked first, so that without it nothing is started. Values are read from the domain under the writer's lock, polling with a time limit.

**Totals** are asserted through the 100-message step: 99 accepted messages of one belt with invalid ones in between leave the totals at 0, the 100th gives 80 g and 0.1 kWh. A counted invalid message would break the first assertion.

**Parsing tests list the signals of Table 3.1 themselves**, not through the parser's sets.

**Simulation tests** run the engine at high speed and assert plant values, which do not depend on speed.

If a new test shows behaviour that contradicts a requirement, it is reported instead of being silently fixed, as the step changes no behaviour.

## Risks / Trade-offs

- Starting the application leaves its static managers in the test JVM; no other backend test uses them.
