# Design

## Context

The project is the unchanged Spring Initializr template: Boot 4.1.2, one application class, one context test, a Gradle 9.8.2 wrapper. `PLAN.md` (Decisions, Interpretations, project layout) is binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A backend base on the fixed stack that later steps extend without rework.
- One end-to-end slice (schema, repository, REST) that sets the persistence pattern.

**Non-Goals:**
- `config/machines.json`, MQTT, WebSocket endpoint, machine entities, UI and CI (later steps).
- Any write path for the statistics (step 06).
- Cleaning up untracked or ignored local files such as `HELP.md`, `bin/` and `build/`.

## Decisions

**Dependencies.** Plugin `org.springframework.boot` 2.7.18, `io.spring.dependency-management` 1.1.7 kept. `spring-boot-starter-web`, `-websocket`, `-jdbc`, `-test`; devtools `developmentOnly`; `junit-platform-launcher` kept; `com.h2database:h2:2.1.214` as `runtimeOnly` with an explicit version. WebFlux, Spring Shell, java-jwt, the PostgreSQL driver and Jib are left out because no requirement needs them.

**Logging.** `spring-boot-starter-logging` is excluded from all configurations and `org.slf4j:slf4j-simple:1.7.10` added. The BOM keeps `slf4j-api` at 1.7.36, which Spring needs and which binds the 1.7.10 provider; downgrading the API was rejected. Levels and format live in `src/main/resources/simplelogger.properties`, because Boot's `logging.*` properties do not drive SLF4J Simple.

**Persistence.** `jdbc:h2:mem:dtps;DB_CLOSE_DELAY=-1`, `JdbcTemplate`, hand-written SQL, no JPA. `schema.sql` runs through Boot's SQL initialisation. The named database can outlive one Spring context in the same JVM (cached test contexts, devtools restart), so the script drops and recreates its tables and then inserts the initial row. That is repeatable and always yields the initial data. `CREATE TABLE IF NOT EXISTS` was rejected because it would keep stale rows.

**Table `global_stats`.** `id BIGINT` identity, `health_score INT`, `total_co2_emissions DOUBLE PRECISION`, `total_energy_consumption DOUBLE PRECISION`, all `NOT NULL`. The single row is the one the schema inserts; the repository reads it without assuming a particular id value.

**Code structure.** Package `monitoring`: `GlobalStats` (a record whose component names are the JSON names of Table 5.1), `GlobalStatsRepository` (JdbcTemplate), `GlobalStatsController` (`GET /api/stats`). No service layer yet; step 06 adds one when there is logic. The id is not exposed in the JSON, which lists only the attributes of Table 5.1.

**Configuration.** `application.properties`: application name, `server.port=8080`, the datasource URL. The `dtps.*` properties arrive with the features that read them.

**Access.** No security dependency is added, so there is no filter and no login.

**Tests.** The context test is kept. A `@SpringBootTest` on a random port calls `/api/stats` with `TestRestTemplate`, so the check goes over real HTTP without credentials. A second test changes the row with `JdbcTemplate` and reads it back, then restores it because the context is shared.

**Wrapper removal.** Delete `gradlew`, `gradlew.bat`, `gradle/wrapper/`, and their lines in `.gitignore` and `.gitattributes`.

## Risks / Trade-offs

- [SLF4J Simple 1.7.10 is older than the managed API] -> Start the application and check the console for binding warnings.
- [Spring Boot 2.7 is past open-source support] -> Accepted; the stack is fixed.
- [The Boot 2.7.18 Gradle plugin may print deprecation warnings on Gradle 8.14] -> Acceptable as long as the build passes.
