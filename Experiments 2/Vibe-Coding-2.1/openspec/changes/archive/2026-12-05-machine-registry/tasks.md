# Tasks

## 1. Configuration

- [x] 1.1 Add `config/machines.json` with exactly Table 3.2 in its order and the property `dtps.machines-file`; verify by a loader test on the delivered file
- [x] 1.2 Add the loader with its validation and exception; verify tests cover a missing file, bad JSON, missing and unknown fields, bad factors, unknown type, bad and duplicate instances
- [x] 1.3 Add the failure analyzer; verify that `gradle bootRun` with `--dtps.machines-file=missing.json` stops with a report naming the file

## 2. Model and storage

- [x] 2.1 Add the state enum, `MonitoringMachine`, the five subtypes and `MachineType`; verify tests of the initial values and display names
- [x] 2.2 Add the table to `schema.sql` and the repository; verify a round-trip test that changes every attribute of every subtype and reads it back

## 3. Registry and API

- [x] 3.1 Add the line order and `MachineRegistry` with invented temperature and RPM; verify tests for registration order, line indexes, an additional instance, and value ranges
- [x] 3.2 Add `GET /api/machines`; verify HTTP tests for line order, attribute names per type, fixed values, and a changed factor from another configuration file

## 4. Documentation and integration

- [x] 4.1 Update `README.md` with the configuration file and the endpoint; verify the documented command runs as written
- [x] 4.2 Verify `gradle build` passes, `curl http://localhost:8080/api/machines` shows the six machines in line order, and after changing a factor in `config/machines.json` and restarting the served value changes, then restore the file
