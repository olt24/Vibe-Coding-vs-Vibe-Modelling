# docker-compose-deployment Specification

## Purpose
Starts the whole system with one command from containers: broker, database, backend, frontend and replay source.

## Requirements

### Requirement: One command
The project root SHALL contain a `docker-compose.yml` with the services `mosquitto`, `postgres`, `backend`, `frontend` and `replay`, and `docker compose up --build` SHALL build the images and start all five services on Linux, macOS and Windows with Docker.

#### Scenario: Clean checkout
- **WHEN** `docker compose up --build` is run on a clean checkout without a `.env`
- **THEN** all five services are created and the user interface answers at `http://localhost`

### Requirement: Backend image
`deploy/backend.Dockerfile` SHALL be multi-stage: a first stage with Gradle and JDK 21 runs `gradle :backend:bootJar -x test` with the repository's `gradle.properties`, a second stage with a Java 21 JRE runs the Spring Boot jar on port 8081 and contains the recording `material/simple_process.csv` at `/data/simple_process.csv`.

#### Scenario: Boot jar
- **WHEN** the backend image is built
- **THEN** the final image contains the boot jar and the recording and no Gradle or source files

### Requirement: Frontend image
`deploy/frontend.Dockerfile` SHALL be multi-stage: a first stage builds the Angular app with `gradle :frontend:buildApp`, a second stage with Caddy serves the built app and proxies `/umlp/api/*` to `backend:8081`, WebSocket included, with a single page fallback to `index.html`.

#### Scenario: Proxy
- **WHEN** the user interface opens its WebSocket connection through the frontend container
- **THEN** the connection reaches the backend and the live twins are shown

### Requirement: Configuration from the environment
All configuration SHALL come from environment variables: the backend gets `jdbc_driver`, `database_url`, `db_user`, `password`, `MQTT_BROKER_URL`, optionally `FTDT_RANDOM_SEED`, and `UMLP_DEPLOYED_DOMAIN`; the frontend gets `UMLP_DEPLOYED_DOMAIN`; the replay service gets `MQTT_BROKER_URL`, `REPLAY_ENABLED`, `REPLAY_FILE` and `REPLAY_REPETITIONS`. No secret SHALL be written into an image.

#### Scenario: Database login
- **WHEN** the backend starts in the compose network
- **THEN** it connects to the PostgreSQL service with the user and password of the `.env` values

### Requirement: Variable list and defaults
The values SHALL come from a `.env` file. `.env.example` SHALL list every variable an operator may set, and every variable SHALL have a default in the compose file that makes the system start without a `.env`.

#### Scenario: Variables listed
- **WHEN** `.env.example` is read
- **THEN** it names every variable of the compose file that an operator may set

### Requirement: Persistent data
The database SHALL keep its data in a named volume, so that `docker compose down` followed by `docker compose up` keeps the stored twins, snapshots and runs, and `docker compose down -v` resets them.

#### Scenario: Restart
- **WHEN** a run is stored, `docker compose down` and `docker compose up` are run
- **THEN** the run is still listed

### Requirement: Replay service
The `replay` service SHALL use the image of the backend and start `ftdt.replay.ReplayMain` through the Spring Boot launcher. With `REPLAY_ENABLED=false` it SHALL exit with code 0 and the user interface SHALL show no changes of the live twins.

#### Scenario: Replay off
- **WHEN** `REPLAY_ENABLED=false` is set and the system is started
- **THEN** the `replay` container has exited with code 0 and the live twins do not change

#### Scenario: Table 7.1
- **WHEN** one complete pass of the recording (226 s) has been replayed and no run is active
- **THEN** the live twins have the values of SRS Table 7.1

### Requirement: Clean database start
The backend log of a fresh start SHALL contain no line with "already exists" or "does not exist".

#### Scenario: Fresh start
- **WHEN** the system is started with an empty database
- **THEN** `docker compose logs backend` has no line matching "already exists" or "does not exist"

### Requirement: Operator documentation
`README.md` SHALL name the one command, the URL, the variables of `.env`, `REPLAY_ENABLED=false` for a real line and `docker compose down -v` to reset the data.

#### Scenario: README
- **WHEN** an operator reads the README
- **THEN** it explains how to start, open, configure and reset the system
