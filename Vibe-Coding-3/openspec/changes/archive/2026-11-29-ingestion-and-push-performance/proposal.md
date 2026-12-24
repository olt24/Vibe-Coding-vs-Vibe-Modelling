# Proposal

## Why

The live path works at the pace of the recording, but nothing yet shows that it meets the two load targets: 500 MQTT messages a second for 10 minutes without losing one (PER-1), and a change in every one of 5 open UIs within 1 s in at least 95 % of cases (PER-2). This change proves both and fixes whatever the measurements show to be too slow (PLAN.md step 08).

## What Changes

- Add a load generator to the `replay` subproject, run as `gradle :replay:loadTest`, which publishes the lines of M-1 cyclically at a fixed rate and reports how many it published and the broker acknowledged.
- Add automated tests that measure, at 500 messages a second, the time from a message's arrival to its receipt by each of 5 WebSocket clients, with and without a stalled sixth client, and to its appearance in each of 5 open browser pages, whose cards and charts must update in place.
- Fix any part of the live path that misses a target.
- Record the measured results, and how to repeat them, in `README.md`.

Out of scope: simulation, run storage and their load (later steps).

## Capabilities

### New Capabilities

- `live-performance`: the load the live path must carry, how quickly a change reaches the open UIs under that load, and the load generator that produces it.

### Modified Capabilities

None. The behaviour that `live-push` and `live-monitoring` already require stays as it is.

## Impact

- Code: `replay/` (load generator and Gradle task), backend tests, browser tests, `README.md`. Production code changes only if a target is missed.
- No new dependencies and no API changes.
- The load generator publishes to the broker it is given. Its messages look like the line's, so it is for a test broker only (CON-3, I-1).
- Covers: PER-1, PER-2.
