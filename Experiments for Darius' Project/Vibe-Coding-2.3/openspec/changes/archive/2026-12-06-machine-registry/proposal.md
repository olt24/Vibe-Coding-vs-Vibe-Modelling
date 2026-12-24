# Proposal

## Why

The backend knows no machines yet. Ingestion (step 05), metrics (06) and every UI view need the six monitored machines, registered from a configuration file at start, with their initial attribute values and invented temperature and RPM.

## What Changes

- Add `config/machines.json` with exactly SRS Table 3.2 (types, instance topic suffixes, CO2 and electricity factors) in its order; its path is configurable with `dtps.machines-file`.
- Register the six machines at start, in file order, as monitoring machines of five types, each with the Table 3.1 attributes at their initial values, a display name, an MQTT topic and the factors of its type.
- Draw an invented temperature (43 to 65 °C, two decimals) and RPM (integer 100 to 140) once per machine at registration.
- Persist the machines in the in-memory database with generated unique IDs.
- Add `GET /api/machines` returning the machines in line order with `machineId`, `lineIndex` and `registrationIndex`.
- Stop startup with a clear message if the configuration file is missing or invalid.

## Capabilities

### New Capabilities
- `machine-registry`: the machine configuration file, the registration of the six machines at start and their initial values, including the invented temperature and RPM.
- `machines-api`: reading the registered machines over REST in line order.

### Modified Capabilities

## Impact

- New `config/machines.json`; new packages `config` (file reading, validation) and `monitoring` (machine model, repository, registry service, controller).
- `schema.sql` gets table `monitoring_machine`; `application.properties` gets `dtps.machines-file`.
- Tests for registry, validation and the endpoint.
- Covers ING-2, MON-7, MAI-1, DAT-1, DAT-2.
