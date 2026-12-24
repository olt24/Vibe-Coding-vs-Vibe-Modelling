# Design

## Context

The backend has parser tests (`MessageParserTest`), processor tests, a CSV-driven pass of the recording M-1 (`RecordingMonitoringTest`, AC-1/AC-2), a broker test of the ingestion service (`LineMqttServiceBrokerTest`, with a unique topic prefix and an assumption that skips without a broker), and simulation tests (`ModelTest`, `SlotProcessTest`, `SimulationRunTest`, `SimulationRunLimitsTest`). The registry is tested in the frontend module (`MachineRegistryTest`), because it needs the domain manager. `LineMqttService(settings, machineTopics, consumer)` takes its topic filter from `MqttSettings`; `MachineConfig` carries a `baseTopic` and instances with full topics. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Every rule of ING-4, ING-5, the registry and the model named in MAI-2 is checked by a test that fails when the rule is broken.
- One end-to-end test through a real broker, isolated and skippable.

**Non-Goals:**
- Changing production code; new features; measuring line coverage with a tool.

## Decisions

1. **Audit first, then fill**: a matrix in the change (rule, existing test, new test) is built from the SRS text and the test sources. Only rules without a test, or with a test that would still pass if the rule were broken (found by reading the assertion), get a new test. Tests are added to the class that owns the topic (parser rules to `MessageParserTest`, model rules to the simulation tests), registry gaps to `MachineRegistryTest`.
2. **End-to-end test as its own class** `dtps.ingestion.IngestionEndToEndBrokerTest` in `backend/src/test/java`: no domain manager is needed, because the processor and snapshots are plain Java. It builds the machine list from `classpath:machines.json`, replaces the base topic `PLC` of every instance by a unique prefix `dtps-e2e-<uuid>` (the test's own base topic), creates `MqttSettings` with the filter `<prefix>/#`, starts `LineMqttService` with a consumer that feeds `MonitoringProcessor`, and publishes with a second HiveMQ client (the test's role as the line stand-in; DTPS itself never publishes, `ReadOnlyTowardsTheLineTest` only looks at main sources). The existing broker relay helper is not needed.
3. **Messages**: the test publishes a short fixed sequence built from the recording's own message shapes (a few `isExecuting` changes, boolean and integer measurements, `machine_feedback`), published in order with QoS 1 and waited for by counting the accepted events, never a fixed sleep. Expected states, values and totals are written out in the test by hand from the signal rules, not read back from the code under test.
4. **Invalid and foreign messages**: between the valid ones the test publishes an unreadable payload for a registered signal, a message for an unregistered machine (`PunchingMachine01`), an island-level event and an oversized payload; they must change no attribute and no total. The processor's counters show it.
5. **Skip rule**: the same `assumeTrue` socket probe as `LineMqttServiceBrokerTest`, extracted nowhere (no production change); the probe code is copied into a small package-private test helper `BrokerAvailability` used by both broker tests, so there is one place.
6. **Reporting**: the Gradle test report already lists skipped tests; the README states the two commands and where to look (`backend/build/reports/tests/test/index.html`, the "skipped" count, and the XML `skipped="n"` attribute).

## Risks / Trade-offs

- [Real-time waits make broker tests flaky] → wait for observed counts with a generous timeout, never a fixed delay.
- [A test that mirrors the code it tests proves nothing] → expected values are derived by hand from SRS Table 3.1 and written out; boundary tests use the SRS numbers (100 KiB = 102,400 bytes).
- [The audit finds no gap in an area] → the area is listed in the matrix with its existing test, and no test is added for it.
