# Proposal

## Why

Ingestion, statistics and the health score all act on the six machines of the line. They must exist first, configured from a file (MAI-1), with their Table 3.1 attributes and initial values, persisted in H2 and served to the UI.

## What Changes

- Add `config/machines.json` with exactly Table 3.2 (base topic, five types in order, instances, `co2PerEvent`, `electricityKwhPerEvent`); path in property `dtps.machines-file`.
- At start, register the six machines in file order as `MonitoringMachine` entities with the five subtypes of Table 5.1, all Table 3.1 attributes with initial values, the derived `displayName` and `mqttTopic`, and an invented temperature (43 to 65 °C, two decimals) and RPM (100 to 140), fixed while the backend runs.
- Persist them in H2 (single table `monitoring_machine`, generated unique ids) with hand-written SQL; serve `GET /api/machines` in line order with `machineId`, `lineIndex` and `registrationIndex`.
- A missing or invalid configuration file stops startup with a clear message.

## Capabilities

### New Capabilities
- `machine-registry`: configuration, registration, persistence and API of the monitored machines.

### Modified Capabilities

## Impact

- New: `config/machines.json`; Java packages `config` and `monitoring` (entities, repository, registry, controller, failure analyzer); `schema.sql` extended; tests; `README.md` notes.
- `GET /api/stats` and all other existing behavior are unchanged. No MQTT code.
- Covers SRS: ING-2, MON-7, MAI-1, DAT-1, DAT-2.
