# Proposal

## Why

Accepted signals are only traced; the monitored machines never change and the global metrics stay at their initial values. Every monitoring view from step 06 on of `PLAN.md` needs live machine data.

## What Changes

- Each accepted event updates its monitored machine by the rules of Table 3.1; state changes are written at once, other changes within 200 ms.
- Accepted messages are counted per machine; CO2 and energy totals grow in steps of 100 messages.
- The health score is computed from the maintenance dates, recomputed on every state change and on request.
- State changes and a status line every 10 s are logged at INFO.
- All domain changes made outside a command go through one single-threaded writer.

## Capabilities

### New Capabilities
- `monitoring-processing`: how accepted signals change the monitored machines, how quickly, and what is logged.
- `production-metrics`: message counts, CO2 and energy totals and the health score.

### Modified Capabilities

None.

## Impact

- New backend package `dtps.monitoring`, `dtps.DomainWriter`, `dtps.Constants`; `DtpsServerApplication`; tests in backend and `frontend/src/test/java`; `README.md`.
- No domain model, UI or dependency change.
- Covers ING-6, ING-7, MON-5, MON-6, PER-1, AC-1, AC-2, AC-3.
