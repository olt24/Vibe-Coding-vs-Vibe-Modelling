# Proposal

## Why

The system should start with one command on any machine that has Docker (SRS DEP-1): the broker, the database, the backend, the web frontend and the replay source of the recording. Today it is started by hand with several Gradle and Java commands and an H2 file database.

## What Changes

- `docker-compose.yml` at the project root with five services: `mosquitto` (broker), `postgres` (database with a named volume), `backend` (Spring Boot jar), `frontend` (Caddy serving the Angular app and proxying `/umlp/api/*`, WebSocket included, to the backend) and `replay` (the replay source from the backend image, publishing the recording M-1).
- `deploy/backend.Dockerfile` (multi-stage: Gradle builds the boot jar, a Java 21 JRE runs it, the image carries the recording), `deploy/frontend.Dockerfile` (multi-stage: Gradle builds the Angular app, Caddy serves it), `deploy/Caddyfile`, `deploy/mosquitto.conf`, `.dockerignore`.
- `.env.example` lists every variable; all configuration (database, broker, domain, seed, replay) comes from the environment (SEC-3). Defaults let `docker compose up --build` work without a `.env`.
- `README.md` gets an operator section: the command, the URL, the variables, `REPLAY_ENABLED=false` for a real line and `docker compose down -v` to reset the data.
- `.env` is added to `.gitignore`.
- Out of scope: TLS, CI image publishing, a schema migration (MontiGem has none, `docker compose down -v` resets).

## Capabilities

### New Capabilities
- `docker-compose-deployment`: the container deployment of the system with one command.

### Modified Capabilities

(none)

## Impact

- New files at the project root and in `deploy/`; no source, model or test change.
- Covers DEP-1, ING-6, CON-3, SEC-3, AC-1.
