# Proposal

## Why

Monitoring, ingestion, health score and scheduling all work on the six machines of the line, but the application knows no machine yet. Before messages can be applied to machines (step 05) or shown (steps 06 to 08), the backend has to know which machines exist, hold their attributes and let other parts find them.

## What Changes

- Extend the domain model with the monitored machine: a common abstract machine with the attributes of SRS Table 5.1, one subtype per machine type with exactly the attributes of SRS Table 3.1, and the seven machine states.
- Add the machine configuration file `machines.json` with the base topic, rows, factors and order of SRS Table 3.2. An external file can replace it without code changes.
- At backend start, register one monitored machine per configured instance in file order, with its names, topic, initial values, and an invented temperature and RPM that stay fixed.
- Keep the registration order, and offer lookups of all machines in line order and of one machine by its schedule key.
- Stop the start with a clear message when the configuration is invalid; skip and log a configured machine type that DTPS does not support.
- Document how to use an external configuration file.

## Capabilities

### New Capabilities

- `machine-registry`: Which monitored machines DTPS knows: how they are configured, registered and initialised at start, what each holds, and in which order and by which key they are found.

### Modified Capabilities

None. The requirements of `domain-data` (in-memory data, system-generated identifiers, no personal data) apply to the new records unchanged.

## Impact

- `models/Dtps.umlp`: new enum, abstract class and five subclasses. First use of inheritance in this project.
- `backend/`: configuration loading and registration, `machines.json`, one new property `dtps.machines.config`; the server application registers the machines at start.
- No UI changes; no page shows machines yet.
- No new third-party dependency: JSON is read with the Jackson library the backend already has through Spring Boot.
- Requirements covered: ING-2, MON-7, MAI-1 (machine configuration part), DAT-1 and DAT-2 for monitored machines.
