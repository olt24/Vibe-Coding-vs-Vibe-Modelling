## 1. Configuration

- [x] 1.1 Write `config/machines.json` (Table 3.2) and property `dtps.machines-file`
- [x] 1.2 Write `MachineConfig`, `MachineConfigLoader` with validation, `MachineConfigException` and a failure analyzer

## 2. Entities and persistence

- [x] 2.1 Write `MachineState` and the `MonitoringMachine` hierarchy with Table 3.1 attributes and initial values
- [x] 2.2 Extend `schema.sql` with `monitoring_machine` and write `MonitoringMachineRepository`

## 3. Registry and API

- [x] 3.1 Write `MachineRegistry` (register in file order, line order, display name, topic, invented temperature and RPM)
- [x] 3.2 Write `MachinesController` for `GET /api/machines`

## 4. Tests and docs

- [x] 4.1 Write loader tests (valid file and every error case)
- [x] 4.2 Write registry and API tests (order, line order, initial values, ranges, unique ids, changed factor via temp config)
- [x] 4.3 Update `README.md`; run `gradle build -x testApp` and check `curl /api/machines` and a factor change with restart
