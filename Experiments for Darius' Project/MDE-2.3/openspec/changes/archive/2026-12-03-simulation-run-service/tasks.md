# Tasks

## 1. Domain model

- [x] 1.1 Add the enums, `Simulation`, `SimConfig`, `SimMachine` with its five subclasses, `SimMachineResult`, the associations and the `SimulationService` singleton to `models/Dtps.umlp`; generate and check the schema (association tables, column type of `actionLog`)

## 2. Run service

- [x] 2.1 Implement `RunRequest` with checks, machine-key normalisation, unit conversion and `RunParameters`, with unit tests
- [x] 2.2 Implement the creation of run, configuration and slot objects with their initial values
- [x] 2.3 Implement `RunPublisher` with the publishing rhythm, results created at slot start, internals, logs, totals and final write
- [x] 2.4 Implement `SimulationRuns` with start, stop, restart, seed drawing and the registry of active runs
- [x] 2.5 Implement the three generated commands and wire the service into the backend start and shutdown

## 3. Tests

- [x] 3.1 Mock-setup tests by command asserting on a client: AC-5 results, slots and configuration, partial run keys, refused starts, failing first slot, internals
- [x] 3.2 Mock-setup tests for two concurrent runs, stop, restart with identical seed and plant results, duration while running, unchanged monitored machines and global metrics
- [x] 3.3 Test of a 1,000-workpiece gripper run at speed 10,000 with domain writes under 3 s, and a database-setup test storing a 400-line log

## 4. Verification

- [x] 4.1 Run `gradle build -x testApp`, start backend and UI, check a command-started run in the running backend and that the seven views still work
- [x] 4.2 Update `README.md` to the state after this step
