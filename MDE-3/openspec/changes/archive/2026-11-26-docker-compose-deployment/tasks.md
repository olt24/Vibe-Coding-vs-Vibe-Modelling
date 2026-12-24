# Tasks

## 1. Files

- [x] 1.1 Write `docker-compose.yml`, `deploy/backend.Dockerfile`, `deploy/frontend.Dockerfile`, `deploy/Caddyfile`, `deploy/mosquitto.conf`, `.dockerignore`, `.env.example` and add `.env` to `.gitignore`; verify `docker compose config` accepts the file and lists the five services
- [x] 1.2 Update `README.md` with the one command, the URL, the variables, `REPLAY_ENABLED=false` and `docker compose down -v`; verify every variable of the compose file appears in `.env.example` and in the README

## 2. Build and start

- [x] 2.1 Run `docker compose up --build -d` on the project; verify both images build and all five services are created (`docker compose ps`)
- [x] 2.2 Check the backend log with the greps of `montigem-deployment` §4; verify no "already exists" / "does not exist" line and that the schema was created

## 3. Behavior

- [x] 3.1 Open the user interface at `http://localhost` with a browser; verify the live twins change while the replay runs and there are no console errors
- [x] 3.2 Run one pass with `REPLAY_REPETITIONS=1` and no active run; verify the live twins equal SRS Table 7.1 (AC-1) and that the replay container exited with code 0
- [x] 3.3 Start a run through the user interface, run `docker compose down` and `docker compose up`; verify the run is still listed and the twins are kept
- [x] 3.4 Start with `REPLAY_ENABLED=false`; verify the `replay` container exits with code 0 and the twins do not change
- [x] 3.5 Run `docker compose down -v`; verify the volume is gone and the standing greps (`publish(` in service/ingest, SQL in backend) print nothing

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp`; verify it passes and `frontend/src` is intact

## Workflow follow-up

- [x] 5.1 Run the backend, jsweet and implementation reviewers, `/openspec-verify-change docker-compose-deployment`, then archive and validate the specs
