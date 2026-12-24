# Tasks

## 1. Deployment files

- [x] 1.1 `deploy/` (Dockerfiles, broker configuration), `docker-compose.yml`, `.dockerignore`, `.env.example` (D1–D6)
- [x] 1.2 `README.md` for operators; `.gitignore` for memory dumps; record `db_user` in PLAN.md

## 2. Verification on a copy of the checkout

- [x] 2.1 `docker compose up --build` without `.env` starts all five services; UI at `http://localhost` shows changing live twins; backend log without schema errors
- [x] 2.2 One replay pass: live twins equal Table 7.1, read from the monitoring page
- [x] 2.3 A run, suggestions and the run views work on PostgreSQL; `down` and `up` keep twins, snapshots and runs
- [x] 2.4 `REPLAY_ENABLED=false`; the UI under the host's address; a configured password and `down -v`
- [x] 2.5 `gradle build -x testApp` passes; no `publish(` in `ftdt.service` or `ftdt.ingest`
