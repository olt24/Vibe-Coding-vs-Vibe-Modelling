# Proposal

## Why

Package colours and optimization candidates are random, so a result cannot be reproduced for testing (SRS SIM-11). And the log says little about what FT-DT did: runs start, end and overheat without a line (MAI-1). Beyond that, the current log breaks MAI-1's other half: Spring Boot's start line names the computer, the operating system account and the project's path.

## What Changes

- `ftdt.random.seed` (`FTDT_RANDOM_SEED`, passed through `compose.yaml`) fixes the seed of the one random generator.
- Run starts, run ends and overheating events are logged. The broker's connection changes are logged once each, not once per retry.
- No credentials and no personal data reach the log: Spring Boot's start-up messages are turned off, and the broker user name is hidden wherever settings are printed.

## Capabilities

### New Capabilities
- `seeded-randomness`: the one random generator of FT-DT and fixing its seed.
- `event-logging`: what FT-DT logs about runs and the broker, and what it never logs.

### Modified Capabilities
- `deployment`: the seed can be set for the system started with Compose.

## Impact

- Backend: the random bean, the run service's logging, the MQTT connection's logging, one setting in `application.properties`.
- `compose.yaml`, `.env` comments and the README.
- No API, database or UI change.
