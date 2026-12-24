# Proposal

## Why

FT-DT is still an empty skeleton: it has no representation of the production line. PLAN.md step 02 adds the six live twins and the one path through which every MQTT message will change them, so that the MQTT subscription (step 03), persistence (05) and monitoring (06) have something to build on. Covers SRS ING-2 to ING-5, REL-1, AS-1 and AC-1.

## What Changes

- Six live twins in process order with the state, timestamp and Table 3.1 attributes of their type.
- A single message processor that takes a topic, the payload bytes and the arrival time, filters the message and applies the Table 3.1 rule to its twin. No input makes it fail.
- Counts of received, applied and ignored messages.
- Notification of listeners when a twin's state or an attribute changes.
- New `GET /api/twins`.
- Tests that feed the whole recording M-1 through the processor and check SRS Table 7.1.

Not included: any MQTT connection (step 03), the replay source (04), persistence (05) and any UI (06). Until step 03, nothing in the running application sends messages to the processor.

## Capabilities

### New Capabilities

- `live-twins`: the six live twins, their attributes and initial values, change notification and how clients read them.
- `message-ingestion`: how an MQTT message is filtered and how it changes a live twin.

### Modified Capabilities

None. `system-status` gains its MQTT counters in step 03.

## Impact

- Backend: new packages `twin` and `ingestion`, a new controller in `web`.
- API: new `GET /api/twins`.
- Tests: new JUnit tests that read `material/simple_process.csv` (not modified). `build.gradle` declares it as a test input.
- Documentation: `README.md`.
- No new dependency. No frontend change.
