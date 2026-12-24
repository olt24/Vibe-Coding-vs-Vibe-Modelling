# Proposal

## Why

The dashboard needs line-wide figures: how many messages each machine produced, the invented CO2 and energy totals derived from them, and a health score from maintenance dates. Step 05 made the "accepted message" hook available; this step uses it, adds the health score, and proves ingestion keeps up with the line's message rate.

## What Changes

- Count accepted messages per machine; at every 100th message of a machine add 100 × its CO2 and electricity factors to the global totals.
- Compute the health score from maintenance dates with the SRS formula (ERROR cap 25), and recompute it on every machine state change and whenever maintenance dates are applied.
- Add the operation that applies maintenance dates to a machine and recomputes (used by scheduling later).
- Persist totals and health score and serve them through the existing `GET /api/stats`.
- Log every machine's accepted-message count every 10 s while counts change.
- Verify that processing keeps up with 416 messages per second without loss.

## Capabilities

### New Capabilities
- `message-metrics`: counting accepted messages per machine, the update step and the invented CO2 and energy totals.
- `health-score`: the maintenance-based health score and when it is recomputed.

### Modified Capabilities
- `global-stats-api`: `GET /api/stats` now reflects the live totals and health score.
- `message-ingestion`: ingestion keeps up with the line's message rate.

## Impact

- Backend `monitoring` and `ingestion` packages: new stats and health services, a state-change hook in the message processor, a `Clock` bean, scheduled count logging, `GlobalStatsRepository.update`.
- Tests: formula table, counting, full pass of the recorded data, throughput.
- Covers MON-5, MON-6, ING-6, PER-1, AC-2.
