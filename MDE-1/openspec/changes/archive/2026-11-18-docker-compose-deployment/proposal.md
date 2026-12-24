# Proposal

## Why

The application runs only from Gradle on a developer machine, with an H2 file database and a manually started broker and replay. SRS DEP-1 asks for a one-command deployment on Linux, macOS and Windows, ING-6 and CON-3 for the broker and the replay as part of it, SEC-3 for the configuration to be documented, and AC-1 for the live twins to reach the values of Table 7.1 after one replay pass.

## What Changes

- `docker-compose.yml` with five services: `mosquitto` (eclipse-mosquitto:2, `deploy/mosquitto.conf`), `postgres` (postgres:16, data in a named volume, healthcheck), `backend` (multi-stage `deploy/backend.Dockerfile`: Gradle builds the Spring Boot jar, a Java 21 JRE runs it; database and broker settings from environment variables), `frontend` (multi-stage `deploy/frontend.Dockerfile`: Gradle builds the Angular app, Caddy serves it and proxies `/umlp/api/*` including the WebSocket to the backend) and `replay` (the backend image started through `PropertiesLauncher` with `ftdt.replay.ReplayMain`, the recording copied into the image).
- `.env.example` with every variable, `.dockerignore`, `deploy/mosquitto.conf`, and the Dockerfiles.
- `README.md`: the one command, the URL, the variables for an operator, `REPLAY_ENABLED=false` for a real line, and `docker compose down -v` to reset the data.
- No model or application code change.

## Capabilities

### New Capabilities
- `deployment`: the one-command deployment with its services and configuration.

### Modified Capabilities

None.

## Impact

- New files at the project root and in `deploy/`; `README.md` extended.
- Covers DEP-1, ING-6, CON-3, SEC-3 and AC-1.
