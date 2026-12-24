# Proposal

## Why

A test cannot yet repeat what the simulation and the optimization draw at random (SRS SIM-11), and the backend's log does not record what happened in the system (SRS MAI-1): overheating is not logged, and a run's start and end lack what the requirement asks for. The broker address is also logged as it is configured, so credentials inside it would reach the log.

## What Changes

- With `ftdt.random.seed` (`FTDT_RANDOM_SEED`, also passed through `compose.yaml`) set, the application's one random generator is seeded with that value; otherwise randomly. Package colours and optimization candidates draw from it, and nothing else random takes part in simulation or optimization.
- The backend logs with SLF4J, at INFO or WARN: each run start with ID and parameters; each run end with ID, reason (reached T, stopped or shutdown) and real and simulated duration; each overheating event with run ID, machine and simulated time; and each broker connection change: connected, connection lost, reconnected, and a first-connect failure once per outage.
- No log line or error message holds credentials, also not those written into a broker or database address, or personal data.

No change to the UI, the API or the database schema.

## Capabilities

### New Capabilities
- `reproducible-randomness`: one generator for all random draws, with a seed that configuration can fix.
- `event-logging`: what the backend writes to its log about runs, overheating and the broker connection, and what it never writes.

### Modified Capabilities

None.

## Impact

- Backend: `config/` (the generator, a seed setting, hiding secrets in addresses), `simulation/run/RunService` (log lines, overheating listener), `ingestion/MqttSubscriber` and the database's error message (addresses without secrets).
- `application.properties` and `compose.yaml`: the new setting.
- Tests that start the application in a process of its own, to read what it prints.
- A test of step 17: the counting generator of `OptimizationApiTest` is no longer an annotated configuration, so that tests that start the application themselves no longer pick it up in place of the application's generator.
- README: the setting and the log lines.
- No new dependencies.
