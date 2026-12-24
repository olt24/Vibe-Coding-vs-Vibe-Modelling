# Proposal

## Why

The repository is an empty Spring Boot 4.1.2 template that does not match the fixed technology stack of DTPS (`PLAN.md`). Every later step builds on a backend with the right stack, a relational database and a first REST endpoint, so that base has to exist first.

## What Changes

- **BREAKING**: Spring Boot 4.1.2 is replaced by 2.7.18 (starters web, websocket, jdbc, test; `javax.*` namespace). Java toolchain 21, package `com.SE.Vibe.Coding_Base`, the application class, devtools and the JUnit platform setup stay.
- **BREAKING**: The Gradle wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is deleted; an installed `gradle` 8.14 is used.
- H2 2.1.214 in-memory database, initialised from `schema.sql` with the table `global_stats` and its single row.
- Spring's default logging (Logback) is replaced by SLF4J Simple 1.7.10.
- New endpoint `GET /api/stats` returning health score (-1 = unknown), total CO2 emissions and total energy consumption.
- The backend serves on port 8080 and needs no login: no security filter, no user accounts, no personal data.
- `.gitignore` and `.gitattributes` lose their wrapper entries; a `README.md` documents prerequisites and commands.
- WebFlux, Spring Shell, java-jwt, the PostgreSQL driver and Jib are not added.

## Capabilities

### New Capabilities
- `backend-platform`: how the backend is built and started, its fixed runtime stack, its embedded relational database, and its open, personal-data-free access.
- `global-stats`: the single global statistics record (health score and totals) and its REST representation.

### Modified Capabilities

None; `openspec/specs/` is empty.

## Impact

- Build: `build.gradle`, removal of the wrapper files, `.gitignore`, `.gitattributes`.
- Code: new `monitoring/` package for the statistics entity, repository and controller; new `schema.sql` and `simplelogger.properties`; `application.properties`; the existing context test plus new tests.
- API: new `GET /api/stats` on port 8080.
- Developers need JDK 21 and Gradle 8.14 installed.
- Covers SRS CON-1, CON-4, CON-5, AS-3, SEC-1, DEP-1 (backend part) and DAT-1 (GlobalStats part).
