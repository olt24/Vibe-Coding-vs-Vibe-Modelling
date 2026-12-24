# Proposal

## Why

The global statistics never change: nothing counts the messages of the machines, and no health score is computed. The dashboard and the maintenance planning need both.

## What Changes

- Accepted messages are counted per machine; at every 100th message of a machine its type's factors are added 100 times to the CO2 and energy totals.
- A health score is computed from the machines that have maintenance dates, recomputed on every machine state change and when maintenance dates are set.
- A method to set the maintenance dates of a machine, for the scheduling steps.
- The accepted-message counts are logged every 10 s while they change.
- A throughput test shows that processing keeps up with the replay.

## Capabilities

### New Capabilities
- `machine-metrics`: counting accepted messages, the invented CO2 and energy totals, their logging and the processing throughput.
- `health-score`: how the health score of the line is derived from maintenance dates and machine states.

### Modified Capabilities

None. `global-stats` already requires that the stored values are served.

## Impact

- Backend: new classes in `monitoring/`; the global statistics become writable; message processing and maintenance changes share a lock.
- No API changes; `GET /api/stats` now shows live values.
- Covers SRS MON-5, MON-6, ING-6, PER-1 and AC-2.
