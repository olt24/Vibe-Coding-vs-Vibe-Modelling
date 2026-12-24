# Proposal

## Why

The system knows the six machines and their signals but cannot interpret a single MQTT message. Processing must exist, and be proven against the recording M-1, before a broker is connected or twins are updated (PLAN.md step 03).

## What Changes

- A processor applies one message (topic, payload, arrival time) to an in-memory state of the six machines, following the rules of SRS Table 3.1.
- Invalid or irrelevant messages are ignored and logged, and never disturb later ones.
- The state counts `state` transitions per machine and marks machines changed since they were last read, for later persistence.
- The signal names in PLAN.md step 03 are corrected to those of the SRS (`highbayActUp`, `highbayActDown`).

Not included: the MQTT connection (step 05), writing to the live twins or snapshots (step 06).

## Capabilities

### New Capabilities

- `message-processing`: how an MQTT message changes the in-memory state of a machine, and which messages are ignored.

### Modified Capabilities

None. `machine-catalog` already defines the machines and signals used here.

## Impact

- Backend: new plain Java in `ftdt.ingest`, new unit tests that read `material/simple_process.csv`.
- No model, UI, database or dependency change (Jackson is already on the classpath).
- Documentation: `PLAN.md` step 03 signal names.
- SRS coverage: ING-2, ING-3, ING-4, ING-5, REL-1, AS-1, AC-1.
