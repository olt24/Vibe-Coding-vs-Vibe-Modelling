# Proposal

## Why

The backend does not yet know the machines of the production line. Ingestion, monitoring, metrics and scheduling all work on registered machines, so these have to exist, with their initial values, before any message can be processed.

## What Changes

- New configuration file `config/machines.json` with the base topic, the five machine types with their invented factors, and the machine instances of Table 3.2.
- At start the backend registers the configured machines in file order, with the attributes of Table 3.1 at their initial values and an invented temperature and RPM.
- Machines are stored in H2 with generated identifiers.
- New endpoint `GET /api/machines` serving the machines in line order with `machineId`, `lineIndex` and `registrationIndex`.
- A missing or invalid configuration file stops startup with a message naming the problem.
- Property `dtps.machines-file` selects another file.
- `README.md` documents the file and the endpoint.

## Capabilities

### New Capabilities
- `machine-registry`: which machines the backend monitors, how they are configured, their attributes and initial values, and how they are read.

### Modified Capabilities

None. The requirements of the existing capabilities are unchanged.

## Impact

- Backend: new classes in `monitoring/` and `config/`; `schema.sql` gains the table `monitoring_machine`; `application.properties`.
- API: new `GET /api/machines`.
- The backend now needs `config/machines.json` relative to its working directory.
- Covers SRS ING-2, MON-7, MAI-1 (machines and factors), DAT-1 and DAT-2 (monitored machines).
