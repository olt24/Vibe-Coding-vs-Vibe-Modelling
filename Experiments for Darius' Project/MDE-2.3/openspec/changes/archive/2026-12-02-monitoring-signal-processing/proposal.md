# Proposal

## Why

The backend accepts signal events from the line but applies none of them: the monitored machines keep their initial values and the global metrics never change. Build step 05 of `PLAN.md` makes the monitored machines mirror the line and derives the invented metrics from it.

## What Changes

- Every accepted event updates its monitored machine by the rules of SRS Table 3.1, in arrival order.
- State changes are logged and written to the machine at once; other attributes and the totals follow within 200 ms.
- Accepted messages are counted per machine and add up to the CO2 and energy totals.
- The health score is computed from maintenance dates and states.
- While messages arrive, a status line every 10 s shows counts, totals, queue length and delay.

## Capabilities

### New Capabilities

- `machine-monitoring`: how monitored machines follow the line's signals, how messages are counted into CO2 and energy totals, how the health score is derived and what the backend reports about its processing.

### Modified Capabilities

None.

## Impact

- Covers SRS requirements ING-6, ING-7 (ingestion side), MON-5, MON-6, PER-1 and AC-1 to AC-3.
- Changed: `backend/src/main/java/dtps/`, tests in `backend/src/test` and `frontend/src/test`, `frontend/build.gradle` (test dependency), `README.md`.
- No model change and no UI change; views follow from step 06.
- From now on the backend changes domain data from its own threads; later commands must take the same lock.
