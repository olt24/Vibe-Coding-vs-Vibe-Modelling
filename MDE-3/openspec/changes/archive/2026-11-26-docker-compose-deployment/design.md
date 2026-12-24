# Design

## Context

The backend (Spring Boot, MontiGem) reads `jdbc_driver`, `database_url`, `user` and `password` from the environment, `MQTT_BROKER_URL` through `@Value`, and `FTDT_RANDOM_SEED` through `SharedRandom`; `UMLP_DEPLOYED_DOMAIN` is read by the framework's WebSocket configuration (allowed origins). The replay source is a plain program in the backend jar. The frontend plugin writes a Caddyfile that proxies `/umlp/api` to `backend:8081`; the Angular app is built into `frontend/build/app/dist/client/browser`.

## Decisions

1. **Build context is the project root**, with the Dockerfiles in `deploy/`, because Gradle needs the whole multi-project build (`models/`, `backend/`, `frontend/`, `gradle.properties`, `settings.gradle`). `.dockerignore` keeps `build/`, `data/`, `node_modules/`, `.gradle`, `.git` and heap dumps out of the context.
2. **Backend image.** Stage 1 `gradle:8-jdk21` runs `gradle :backend:bootJar -x test --no-daemon`; two jars are produced (`-plain` and the boot jar), so the boot jar is chosen by excluding `-plain`. Stage 2 is `eclipse-temurin:21-jre`, with the jar at `/app/app.jar`, the recording at `/data/simple_process.csv` and `ENTRYPOINT java -jar /app/app.jar`. The `replay` service overrides the entrypoint with `java -Dloader.main=ftdt.replay.ReplayMain -cp /app/app.jar org.springframework.boot.loader.PropertiesLauncher`.
3. **Frontend image.** Stage 1 runs `gradle :frontend:buildApp`; stage 2 is `caddy:2` with `/srv` = the built app and an own `deploy/Caddyfile` (same behavior as the generated one: proxy of `/umlp/api/*`, WebSocket is supported by `reverse_proxy` by default, `try_files` fallback, no-cache for `index.html`), so the checked-in file does not depend on the generated one. Site address `{$UMLP_DEPLOYED_DOMAIN:http://localhost}`: with a scheme Caddy does not provision TLS (`montigem-deployment` §2).
4. **Defaults.** Every variable has a default in the compose file (`${NAME:-default}`), so a clean checkout starts without `.env`; `.env.example` shows them. The default database password is weak on purpose, the database is not published to the host, and the README tells operators to change it. `.env` is in `.gitignore`.
5. **Start order.** `backend` waits for `postgres` to be healthy (`pg_isready`); the backend and the replay program already retry the broker connection, so `mosquitto` is only `service_started`. `replay` depends on `backend` so the image exists and the live twins are being processed when messages arrive.
6. **Data.** `postgres` uses a named volume `ftdt-data`; `docker compose down -v` removes it (`umlp-database-schema`: no migration, a model change needs a reset).
7. **Replay settings.** `REPLAY_ENABLED` default `true`, `REPLAY_REPETITIONS` default empty (endless), `REPLAY_FILE=/data/simple_process.csv`; `restart: on-failure` so a finished or disabled replay (exit 0) stays stopped.
8. **Ports.** Only the frontend is published (`${FRONTEND_PORT:-80}:80`); the backend is reachable inside the network only, through Caddy.

9. **Database user is `db_user`, not `user`.** First start in the containers failed with "password authentication failed for user admin": the framework copies every environment variable into the database properties except one named `user` (the OS user), and takes the database user from `db_user`. The compose file therefore sets `db_user`; `password`, `jdbc_driver` and `database_url` are read by their own names. (`montigem-deployment` and the plan name `user`; the framework decides.) The comment in `backend/src/main/resources/database.properties` is corrected.

## Verification plan

Build both images, `docker compose up`, then: `docker compose ps`, the two backend log greps of `montigem-deployment` §4, the user interface in a browser (live twins change), a run with `REPLAY_REPETITIONS=1` for AC-1 (twin values read from the database after the pass, no run active), `docker compose down && up` keeps a stored run, `REPLAY_ENABLED=false` makes `replay` exit 0, and the grep `publish(` in service/ingest prints nothing.

## Risks

- Building the images downloads Gradle plugins, Node and npm packages; it needs network access to the project's package server and takes several minutes.
- `http://localhost` as site address answers only for the host name `localhost`; another host name or port needs `UMLP_DEPLOYED_DOMAIN` in `.env`.
