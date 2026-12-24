# FT-DT: Fischertechnik production line digital twin

## Running the system (operators)

You need Docker with Docker Compose (Linux, macOS or Windows with Docker Desktop). One command
builds and starts everything:

```
docker compose up --build
```

The first build downloads the build tools and takes several minutes. When it is done, open
**http://localhost**. Five containers run:

| Service | Task |
| --- | --- |
| `mosquitto` | MQTT broker for the machine messages |
| `postgres` | database (data in the volume `ftdt-data`) |
| `backend` | the digital twin: processes the messages, runs the simulation, stores the runs |
| `frontend` | web server of the user interface; it forwards `/umlp/api/*`, WebSocket included, to the backend |
| `replay` | publishes the recording `material/simple_process.csv` to the broker, in place of a real line |

### Settings

All settings are environment variables. Copy `.env.example` to `.env` and change what you need
(`docker compose` reads `.env` by itself); without a `.env` file the defaults of `.env.example`
are used. Do not commit `.env`.

| Variable | Default | Meaning |
| --- | --- | --- |
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` | `ftdt` | database name, user and password. **Change the password** for anything but a local trial; the database is not reachable from outside the compose network |
| `FRONTEND_PORT` | `80` | port of the web frontend on the host |
| `UMLP_DEPLOYED_DOMAIN` | `http://localhost` | address the users open; the frontend uses it as its site address, the backend as the allowed origin. With `http://` no certificate is requested |
| `FTDT_RANDOM_SEED` | empty | fixed seed of the random numbers (empty: random) |
| `REPLAY_ENABLED` | `true` | `false` stops the replay: use it when a real production line publishes to the broker |
| `REPLAY_REPETITIONS` | empty | passes of the recording (226 s each); empty: endless |

The backend also gets `jdbc_driver`, `database_url`, `db_user`, `password` and `MQTT_BROKER_URL` from
`docker-compose.yml`; they are derived from the variables above and normally need no change.

### Operating

- **Stop and start again:** `docker compose down`, then `docker compose up`. The stored twins,
  snapshots and simulation runs stay in the volume.
- **Reset all data:** `docker compose down -v`. The database schema is created from the model at
  the first start and is never migrated, so a new version with a changed model needs this reset.
- **Real production line:** set `REPLAY_ENABLED=false` in `.env`; the `replay` container then
  exits at once, and the line publishes to the broker of the `mosquitto` service (port 1883 is
  not published to the host; add a `ports:` entry for `mosquitto` if the line is outside Docker).
- **Check a start:** `docker compose ps` shows five services, `docker compose logs backend |
  grep -ciE "already exists|does not exist"` prints `0`.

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
