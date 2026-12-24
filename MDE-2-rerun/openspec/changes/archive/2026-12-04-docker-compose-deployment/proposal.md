# Proposal

## Why

Running FT-DT takes a Java and Gradle set-up, several terminals and a broker started by hand. DEP-1 asks for one command on one host.

## What Changes

- `docker compose up --build` builds and starts broker, PostgreSQL, backend, web frontend and replay source.
- An operator configures the system through an optional `.env` file: database, address, web ports, broker of a real line, replay on or off.
- The README tells an operator how to start, configure and reset the system.

## Capabilities

### New Capabilities
- `deployment`: starting and configuring the whole system on one host.

### Modified Capabilities

None.

## Impact

New `docker-compose.yml`, `deploy/`, `.dockerignore`, `.env.example`; `README.md` (the tutorial text of the template is replaced), `.gitignore`. First use of PostgreSQL instead of H2. No change of the application's code is intended.
