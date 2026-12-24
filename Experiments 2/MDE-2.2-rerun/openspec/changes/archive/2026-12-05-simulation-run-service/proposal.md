# Proposal

## Why

The simulation engine runs in plain Java, but nothing can start a run and no run is stored or reaches a client. The simulation views of the following steps need runs as synchronised data with commands to control them.

## What Changes

- The domain model holds runs with their configuration, slots, results and logs (SRS Table 5.1).
- A `SimulationService` with the commands start, stop and restart.
- The backend runs the engine for each run and publishes its progress to the domain, from where it reaches every client.
- A run that fails inside the engine ends as FAILED instead of staying RUNNING.

## Capabilities

### New Capabilities
- `simulation-runs`: how runs are started, stopped and restarted, what is kept of them and how their progress reaches clients.

### Modified Capabilities
- `simulation-engine`: adds how a run ends when the engine itself fails.

## Impact

- `models/Dtps.umlp`: new classes, enums, compositions and the first singleton service.
- Backend: command implementations, a run service with publisher, application start and shutdown; the generated mock setup's hand-written manager.
- Tests in `frontend/src/test/java` with the generated mock setup.
- No UI change yet.
