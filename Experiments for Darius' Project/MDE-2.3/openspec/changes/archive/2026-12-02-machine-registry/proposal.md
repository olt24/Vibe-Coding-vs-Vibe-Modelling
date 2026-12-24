# Proposal

## Why

DTPS has no notion of the machines of the production line yet. Ingestion, monitoring, simulation and scheduling all refer to the six machines, so build step 03 of `PLAN.md` introduces them as monitored machines that the backend registers from a configuration file.

## What Changes

- Add the abstract `MonitoringMachine`, its five type subclasses and the machine state enum to `models/Dtps.umlp`.
- Add `backend/src/main/resources/machines.json` with the machine types, instances and invented factors of SRS Table 3.2.
- Register one monitored machine per configured instance at backend start, in file order, with the initial values of Table 3.1 and an invented temperature and RPM.
- Make the configuration replaceable by an external file (`dtps.machines.config`) without code changes.
- Provide lookups of the machines in line order and by schedule key.

## Capabilities

### New Capabilities

- `machine-registry`: which monitored machines exist, where their configuration comes from, their names, initial values, invented values, order and identification by schedule key.

### Modified Capabilities

None.

## Impact

- Covers SRS requirements ING-2, MON-7, MAI-1 (machine instances and factors), DAT-1 and DAT-2 for the monitored machines.
- Changed: `models/Dtps.umlp`, `backend/src/main/java/dtps/`, `backend/src/main/resources/`, `README.md`, tests in `backend/src/test` and `frontend/src/test`.
- The database schema grows by the machine tables. The backend must be restarted after the model change.
- No UI change; views of the machines follow in later steps.
