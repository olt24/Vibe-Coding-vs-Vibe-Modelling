# Tasks

## 1. Configuration

- [x] 1.1 Write `config/machines.json` with exactly Table 3.2, add the `dtps.machines-file` default to `application.properties`, and implement `MachineConfig`, `MachineTypeConfig`, `MachineConfigLoader` with validation (missing file, not JSON, missing base topic, type without name/factors/instances, negative factor, duplicate machine ID, unknown type); verify loader tests pass for the delivered file and each invalid case with a clear message

## 2. Model and persistence

- [x] 2.1 Implement `MachineState`, `MonitoringMachine` and the five subtype classes with the Table 3.1 attributes and initial values; verify unit tests check every initial value, including the boolean ConveyorBelt `forward` and numeric gripper `forward`
- [x] 2.2 Add table `monitoring_machine` to `schema.sql` and implement `MonitoringMachineRepository` (insert with generated id, update, find all, subtype columns); verify a repository test round-trips every subtype

## 3. Registry and API

- [x] 3.1 Implement `LineOrder`, `MachineTypes` and `MachineRegistry` (registration in file order, names, topics, display names, factors, invented temperature and RPM with injectable `Random`, persistence); verify tests for registration order, display names (`MultiProcessingwithOven #1`), topics, factors, unique ids and value ranges over many draws
- [x] 3.2 Implement `MachineController` `GET /api/machines` in line order with `machineId`, `lineIndex` and `registrationIndex`; verify a MockMvc test for six machines, field names, line order and index values, and an extra-machine test with a custom file
- [x] 3.3 Verify startup fails with a clear message for a missing configuration file, and that changing a factor in the file and restarting changes the served value (test with a temp file and a context restart)

## 4. Integration

- [x] 4.1 Update `README.md` (machine configuration, property, endpoint); run `gradle build`, then `gradle bootRun` and `curl http://localhost:8080/api/machines`; verify six machines in line order and the factor change after editing `config/machines.json`

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
