# FT-DT — Fischertechnik Production Line Digital Twin

FT-DT mirrors the six machines of the line from its MQTT data, simulates runs of the line, keeps
and compares them, and suggests better run parameters. It only reads from the line.

## Run it

Requirements: Docker with Docker Compose (Docker Desktop on Windows and macOS).

```
docker compose up --build
```

Then open **http://localhost**. The first start downloads and builds everything and takes several
minutes. By default the recorded line is replayed, so the machines on the monitoring page change
after the start.

Five services run: `mosquitto` (broker), `postgres` (database), `backend`, `frontend` (web server)
and `replay` (publishes the recorded line). Only the web server is reachable from outside.

Stop with `Ctrl+C`, or `docker compose down`. Twins, snapshots and runs are kept and are there again
after the next start.

## Settings

All settings are optional. To change one, copy `.env.example` to `.env` and edit it.

| Setting | Default | Meaning |
| --- | --- | --- |
| `HTTP_PORT`, `HTTPS_PORT` | 80, 443 | ports on the host; with `HTTP_PORT=8080` open http://localhost:8080 |
| `UMLP_DEPLOYED_DOMAIN` | none | the address the application is opened under, without a port; `https://…` obtains a certificate |
| `FTDT_TIME_ZONE` | `UTC` | **set this to your zone**, such as `Europe/Berlin`: dates and times are written in it |
| `MQTT_BROKER_URL` | the included broker | the broker to listen to |
| `REPLAY_ENABLED` | `true` | whether the recorded line is replayed |
| `REPLAY_REPETITIONS` | 1000000 | how often the recording is replayed |
| `POSTGRES_DB`, `POSTGRES_USER` | `ftdt` | database and its user |
| `POSTGRES_PASSWORD` | random | database password |
| `FTDT_RANDOM_SEED` | none | fixes the random draws, for testing |

**With a real line** set `REPLAY_ENABLED=false` and set `MQTT_BROKER_URL` to the line's broker, for
example `tcp://192.168.0.10:1883`.

FT-DT has no login and is meant for a trusted network.

## Reset the data

```
docker compose down -v
```

This removes all twins, snapshots, runs and the database password. There is no migration of stored
data: after an update that changes the data model, or to change a `POSTGRES_…` setting, reset the
data.

## If something is wrong

```
docker compose ps                 # are all services up? replay may have ended when disabled
docker compose logs backend       # what the backend reports
```

## Development

Java 21 and Gradle are needed; the backend uses a local H2 database in `backend/data/`.

```
gradle build -x testApp           # build and test
gradle test -PincludeSlow=true    # also the slow tests (some need Docker)
gradle :backend:bootRun           # backend on port 8081
gradle :frontend:runApp           # frontend on http://localhost:4200
```

The project notes for developers are in `AGENTS.md`, the plan in `PLAN.md`.
