# Proposal

## Why

The repository is still the generic Spring Boot 4.1.2 template. DTPS needs a backend base on the fixed stack (Spring Boot 2.7.18, Java 21, in-memory H2, SLF4J Simple) that every later step builds on, with one command to start it and no access control.

## What Changes

- Replace Spring Boot 4.1.2 with 2.7.18 in `build.gradle` (starters web, websocket, jdbc, test; `javax.*`); keep the Java 21 toolchain, package, application class, devtools and JUnit platform setup.
- Add H2 2.1.214 as an in-memory database and initialise it from `schema.sql`.
- Replace the default logging with SLF4J Simple 1.7.10; no Logback on any classpath.
- **BREAKING**: delete the Gradle wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`); `gradle` 8.14 is used.
- Add table `global_stats` with its single row and `GET /api/stats` returning it, read with `JdbcTemplate` and hand-written SQL.
- Serve on port 8080 with no login, no security filter and no personal data.
- Update `.gitignore`; write `README.md` with prerequisites and commands.
- Not added: WebFlux, Spring Shell, java-jwt, PostgreSQL driver, Jib, JPA.

## Capabilities

### New Capabilities
- `backend-platform`: how the backend is built, started and exposed: single start command, port, in-memory storage, open access, no personal data.
- `global-stats-api`: the line-wide statistics record (health score and totals) and its read endpoint.

### Modified Capabilities

## Impact

- `build.gradle`, `settings.gradle` (unchanged name), `.gitignore`, `README.md`.
- New: `src/main/resources/schema.sql`, `application.properties` settings, stats model, repository and controller, tests.
- Deleted: Gradle wrapper files.
- Covers CON-1, CON-4, CON-5, AS-3, SEC-1, DEP-1, DAT-1.
