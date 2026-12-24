# FT-DT: Fischertechnik Production Line Digital Twin

## Run it (one command)

Docker with Docker Compose is the only requirement (Linux, macOS, or Windows with Docker Desktop):

```
docker compose up --build
```

Then open **http://localhost**. The first start builds the backend and the frontend inside Docker
and takes several minutes. The services are `mosquitto` (the MQTT broker), `postgres` (the
database), `backend`, `frontend` (the web application, which forwards `/umlp/api/*` to the
backend) and `replay` (publishes the recorded production line to the broker). After a few
seconds the Monitoring page shows the live twins changing; the Simulation page starts simulated
runs, the Runs page lists them.

Stop with `docker compose down`. The data (twins, snapshots, runs) stays in the Docker volume
`postgres-data` and is there after the next `docker compose up`.

## Configuration (for an operator)

Every variable is listed with its meaning in [`.env.example`](.env.example). Copy it to `.env` to
change values; without a `.env` the defaults of the compose file apply.

| Variable | Default | Meaning |
|---|---|---|
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` | `ftdt`, `ftdt`, `change-me` | The database; change the password. |
| `UMLP_DEPLOYED_DOMAIN` | `http://localhost` | The address users open. With `http://` no certificate is requested; a bare host name makes Caddy request one. The backend accepts WebSocket connections from this origin. |
| `FRONTEND_PORT` | `80` | The host port of the frontend; for a port other than 80 also put it into `UMLP_DEPLOYED_DOMAIN` (`http://localhost:8080`). |
| `FTDT_RANDOM_SEED` | empty | A fixed seed makes runs and suggestions reproducible; empty is random. |
| `REPLAY_ENABLED` | `true` | `false` for a real production line: the replay service then exits with code 0 and the broker is fed from outside. |
| `REPLAY_REPETITIONS` | empty | How often the recording is repeated (at least 1); empty is the default. |

Reset the data (there is no schema migration, so a changed model needs a fresh database):

```
docker compose down -v
```

Check a deployment: `docker compose ps`, and
`docker compose logs backend | grep -ciE "already exists|does not exist"` must print `0`.

The broker port is not published. For a real production line publish port 1883 of `mosquitto`
in `docker-compose.yml` and add authentication to `deploy/mosquitto.conf`.

## Develop it locally

`gradle :backend:bootRun` (backend, port 8081, local H2 database in `backend/data`; delete
`backend/data/ftdt.mv.db` after a model change), then `gradle :frontend:runApp` (port 4200).
Start them one after the other, not at the same time. Build everything with
`gradle build -x testApp`.

---

## Tutorial

A guided tutorial through this projects can be found [here](https://monticore.pages.rwth-aachen.de/umlp/Tutorial.html)

The solution is part of this repo and marked with comments of the form `SOL start` and `SOL end`.
A zip where the solution is automatically removed is build by the pipeline and can be found [here](
https://git.rwth-aachen.de/monticore/umlp-anwendungen/montigem3-tutorial/-/jobs/artifacts/dev/raw/build/montigem3-training.zip?job=pack_training) 

This repository contains an exemplary MontiGem 3 project that guides through 
different functionalities of the tool providing a tutorial for getting started.

The tutorial uses an example project to explain available features. Keep in mind
that
- The tooling is experimental, i.e. quite a few features may not work perfectly.
- If you use a SNAPSHOT version of the tooling, it may get updated and even
  break your app.

## Running example

This tutorial develops a car rental system as
an example to explain MontiGem app setup.

## App architecture overview

Here the general MontiGem app architecture is described without going into
details. The details are explained in later parts of the tutorials.

![app architecture](./arch.png)

The app has a default configuration that can be changed for a use in production.

- Database implementation can be chosen between
  - in memory DB
  - PostgreSQL
  - Neo4J

  The configuration for the database can be found in the
  `backend/src/main/resources` folder and `backend/build/resources/main` folder
  after building the project.

- Backend uses Spring Boot.
- Frontend uses Angular.
- Gradle is used as build system.
- GitLab CI/CD is used for continous integration.

The database, backend, and frontend implementation is generated from the models
in the `models` folder.
