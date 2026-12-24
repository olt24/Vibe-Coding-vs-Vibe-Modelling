# Proposal

## Why

The simulation model of step 09 runs only in tests: nothing can start a run, and no run is part of the domain data that clients see. The simulation views of the following steps need runs as domain objects that update while they execute, and actions to start, stop and restart them.

## What Changes

- The domain model gains runs with their configuration, machine slots (five slot types with the internal attributes of SRS Table 5.1) and slot results, with their enums.
- A singleton service `SimulationService` offers `startSimulation` (all parameters of SRS Table 3.3 as scalar arguments), `stopSimulation` and `restartSimulation`; the backend implements the generated commands.
- The backend executes started runs with the engine and copies their progress into the domain objects, which clients receive through synchronisation.
- Invalid start parameters, a stop of an ended run and a restart of a running run are refused without changing anything.
- No view changes in this step.

## Capabilities

### New Capabilities

- `simulation-runs`: runs as domain data — how they are started, stopped and restarted, what is stored about them, and how their progress reaches clients while they execute.

### Modified Capabilities

(none; `simulation-engine` keeps its requirements)

## Impact

- `models/Dtps.umlp`: new classes, enums, associations and the service; the backend database schema grows and generated commands appear.
- Backend: new run service and publisher code, command implementations, wiring in the application start and shutdown, run on the single domain writer.
- Tests: domain tests with the mock setup and the database setup.
- Monitored machines and global metrics are not affected.
