# Proposal

## Why

DTPS has no monitored machines yet. Ingestion, monitoring, scheduling and the UI (steps 04 onwards of `PLAN.md`) all need the six machines of the line registered from configuration.

## What Changes

- Domain model: abstract `MonitoringMachine` with five subclasses holding the attributes of Table 3.1, and the machine state enumeration.
- `machines.json` with the base topic and the rows of Table 3.2; the location is configurable (`dtps.machines.config`) and may point to an external file.
- At backend start one machine per configured instance is registered in file order with its display name, topic, factors, initial values and an invented temperature and RPM.
- Backend lookups: registration order, line order, and machine by schedule key.
- `README.md` documents how to change the machine configuration.

## Capabilities

### New Capabilities
- `machine-registry`: which monitored machines exist, how they are configured, their initial values and the orders and keys under which they are found.

### Modified Capabilities

None.

## Impact

- `models/Dtps.umlp`, backend sources, resources and tests, domain tests in `frontend/src/test/java`, `application.properties`, `README.md`.
- No new dependency; no change to the UI.
- Covers ING-2, MON-7, MAI-1 (machine instances and factors), DAT-1, DAT-2.
