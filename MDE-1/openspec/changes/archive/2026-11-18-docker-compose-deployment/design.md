# Design

## Context

The backend is a Spring Boot 2.7 jar (`gradle :backend:bootJar`, about 340 MB with its libraries) whose database access reads `database.properties` with environment overrides (`jdbc_driver`, `database_url`, `user`, `password`) and whose broker address comes from `MQTT_BROKER_URL`. The replay source is a separate main class in the same jar (`ftdt.replay.ReplayMain`, started through `PropertiesLauncher`), configured by `REPLAY_ENABLED`, `REPLAY_FILE` and `REPLAY_REPETITIONS`. The frontend is an Angular application built by `gradle :frontend:buildApp` into `frontend/build/app/dist/client/browser`; the framework generated a Caddyfile that serves it and proxies `/umlp/api/*` to `backend:8081` and reads `UMLP_DEPLOYED_DOMAIN`. The MontiGem deployment skill: the backend needs the same variable as an allowed WebSocket origin, a scheme in it keeps Caddy from requesting a certificate, the database is never migrated, and the deployment is verified from the running services. See proposal.md.

## Decisions

**D1: Builds in Docker.** Both images build with the `gradle:8-jdk21` image and the repository's `gradle.properties` (repository and credentials); the second stage of the backend is `eclipse-temurin:21-jre`, of the frontend `caddy:2-alpine`. The jar is copied under a fixed name (the build produces a plain and a boot jar).

**D2: One backend image, two entrypoints.** `replay` uses the image of `backend` with another entrypoint (`java -cp /app/app.jar -Dloader.main=ftdt.replay.ReplayMain org.springframework.boot.loader.PropertiesLauncher`); the recording `material/simple_process.csv` is copied to `/data`. `REPLAY_REPETITIONS` is passed through and empty means the default.

**D3: Order of start.** `backend` waits for a healthy `postgres` and a started `mosquitto`; `replay` and `frontend` wait for a started `backend`. The backend subscriber retries the broker connection, so a broker that is slower does no harm.

**D4: Data.** PostgreSQL data lives in the named volume `postgres-data`; `docker compose down -v` removes it, which is the only supported reset because the schema is never migrated.

**D5: Address and port.** The frontend listens on the port of `UMLP_DEPLOYED_DOMAIN` (default `http://localhost`, port 80); the compose file publishes `${FRONTEND_PORT:-80}` to the same port inside the container, and the backend gets `UMLP_DEPLOYED_DOMAIN` as the allowed origin. A different port needs both values (`FRONTEND_PORT=8080`, `UMLP_DEPLOYED_DOMAIN=http://localhost:8080`), as the README says.

**D6: Configuration.** All variables are in `.env.example` (database name, user and password, frontend address and port, random seed, replay switch and repetitions); `.env` is not committed. `.dockerignore` keeps `build/`, `data/`, `node_modules/` and the large material (video, PDF) out of the build context.

**D7: Verification.** `docker compose config` validates the file; with a running Docker the five services are started and the backend log, the replay and the twins on the Monitoring page are checked as in the MontiGem deployment skill; what could not be run is stated.

**D8: Verified result.** `docker compose up --build` built both images and started the five services; the backend log had 0 "already exists"/"does not exist" lines; the Monitoring page through `http://localhost` showed the twins changing (11 distinct states in 36 s); after one complete replay pass (31,911 messages, 227 s, replay exit code 0) all six cards and the MultiProcessing01 details equalled Table 7.1 (AC-1); `docker compose down` and `up` kept the schema, the twins (resumed 6 of 6 from snapshots) and a stored run; with `REPLAY_ENABLED=false` the replay container exited with code 0 and the twins did not change. The state of a fresh checkout was not rebuilt from an empty Docker cache.

## Risks / Trade-offs

- [The frontend build in Docker downloads Node and npm packages and takes several minutes] -> accepted, it happens once per image build.
- [The boot jar is large] -> accepted; the layers of the image change only when the code changes.
- [Docker may not be available where this is verified] -> the files are validated with `docker compose config` and the state of the verification is reported.
