# Tasks

## 1. Files

- [x] 1.1 Create `deploy/mosquitto.conf`, `deploy/backend.Dockerfile`, `deploy/frontend.Dockerfile`, `.dockerignore`, `.env.example` and `docker-compose.yml` (D1 to D6). Verify: `docker compose config` passes.
- [x] 1.2 Extend `README.md` (one command, URL, variables, `REPLAY_ENABLED=false`, `docker compose down -v`). Verify: every variable of the compose file is in `.env.example` and in the README.

## 2. Verification

- [x] 2.1 Start Docker and run `docker compose up --build`; check `docker compose ps`, the backend log (no "already exists"/"does not exist"), the Monitoring page (live twins change) and the grep for `publish(`. Verify: results recorded; anything that could not be run is stated.
- [x] 2.2 Check `docker compose down` and `up` keep the data, and `REPLAY_ENABLED=false` ends the replay container with exit code 0. Verify: results recorded.
- [x] 2.3 Stop what was started (`docker compose down`). Verify: no container of the project is left running.

## 3. Wrap-up

- [x] 3.1 Run `gradle build -x testApp` (no code changed) and review the files against the MontiGem deployment skill. Verify: the build passes; no open findings.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
