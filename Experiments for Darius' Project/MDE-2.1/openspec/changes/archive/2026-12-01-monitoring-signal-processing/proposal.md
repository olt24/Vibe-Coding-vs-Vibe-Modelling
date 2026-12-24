# Proposal

## Why

The backend receives the line's signals as typed events but discards them: the monitored machines keep their initial values and the invented metrics stay at zero. This step makes the digital twin follow the line, which every monitoring view (steps 06 to 08) and the maintenance transfer (step 18) build on.

## What Changes

- Apply every accepted event to its monitored machine by the rules of SRS Table 3.1, each signal on its own and in arrival order, and write the results to the domain objects so that they reach connected clients.
- Count accepted messages per machine and add CO2 and energy to the global totals in steps of 100 messages.
- Compute the health score from the maintenance dates, recompute it on every state change, and offer the recomputation to later steps.
- Log every state change, and every 10 s with new messages one status line with counts, totals, queue length and processing delay.
- Make all domain changes outside commands on one writer thread; write states at once and other values in batches, only when they differ.
- Document what the backend log shows.

## Capabilities

### New Capabilities

- `machine-monitoring`: How the monitored machines follow the line: the rules that turn signals into machine values and states, the invented CO2, energy and health metrics, when changes become visible, and what the backend reports.

### Modified Capabilities

None. `line-ingestion` delivers the events unchanged; the start values of `machine-registry` and `domain-data` still hold until messages arrive.

## Impact

- `backend/`: new monitoring code; the server application feeds the events of `line-ingestion` into it. No model change.
- `GlobalStats` and monitored machines now change while the backend runs, and the backend sends these changes to subscribed clients. No view shows them yet.
- New tests process all of the recording M-1.
- No new dependencies.
- Requirements covered: ING-6, ING-7, MON-5, MON-6, PER-1, AC-1, AC-2, AC-3.
