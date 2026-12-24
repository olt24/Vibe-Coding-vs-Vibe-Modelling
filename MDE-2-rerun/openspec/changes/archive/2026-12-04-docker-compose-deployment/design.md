# Design

## Context

The backend is a Spring Boot jar that also holds the replay program; `database.properties` takes `jdbc_driver`, `database_url`, `db_user` and `password` from the environment. The frontend build produces static files and a Caddy configuration that proxies `/umlp/api/*` to `backend:8081`.

## Goals / Non-Goals

**Goals:** DEP-1, ING-6, SEC-3 and AC-1 on the composed system.

**Non-Goals:** images built by CI, high availability, schema migration, securing the broker (SEC-1, AS-3: a trusted network).

## Decisions

**D1 – Both images are built from the checkout** with a Gradle image as first stage; the backend image also holds the recorded file and serves as the replay source.

**D2 – The database makes its password.** SEC-3 forbids one in the source and DEP-1 asks for one command. The database service writes `POSTGRES_PASSWORD`, if given, or a random one into a volume of its own when it is first started; the backend reads it from there. A later change of the variable has no effect until the data is removed. Trusting every connection was rejected as weaker, a default password as a credential in the source.

**D3 – The database user is passed as `db_user`**: the runtime ignores an environment variable `user`, which PLAN named.

**D4 – The web address is open by default.** Without `UMLP_DEPLOYED_DOMAIN` Caddy serves every host name and the backend gets no such variable, so it accepts pages from the host they were loaded from. An empty variable would make the backend refuse every page, so the backend's start removes it. With the variable set, both services get it, and `https://` makes Caddy obtain a certificate.

**D5 – The replay waits for the backend** to accept connections, so that its first pass is not lost, and is restarted only after a failure: disabled, it ends with success and stays ended.

**D6 – Only the web ports are published.** Broker, database and backend are reachable inside the composition; a real line is connected by pointing `MQTT_BROKER_URL` at its broker.

**D7 – The time zone is a setting.** The backend writes dates without a zone and the browser shows them as written, so in a container, which is on UTC, run names and timestamps are off by the user's offset (seen in the check). `FTDT_TIME_ZONE` sets the zone of the backend, UTC by default; a name of its own keeps a `TZ` of the operator's shell from deciding unnoticed.

**D8 – No fixed project name.** Containers, images and volumes are named after the folder of the checkout. A fixed name `ftdt` was found to collide on the test machine with another project of that name: two copies would share containers and image tags.

## Risks / Trade-offs

- [PostgreSQL has not been used before] → the whole system is started and checked on it, including restart and a run.
- [The first build downloads and compiles everything] → takes minutes; stated in the README.
- [`gradle.properties` with the repository credentials of the framework enters the build stage] → it is part of the checkout already; the final images do not contain it.

## Open Questions

None.
