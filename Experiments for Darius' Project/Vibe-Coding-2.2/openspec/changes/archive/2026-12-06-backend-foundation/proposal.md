# Proposal

## Why

The repository is a Spring Boot 4.1.2 template, but the DTPS stack is fixed at Spring Boot 2.7.18, Java 21, H2 and SLF4J Simple, built with plain `gradle` (no wrapper). Every later step (registry, ingestion, simulation, scheduling, UI) needs this base first.

## What Changes

- **BREAKING** `build.gradle`: Spring Boot 4.1.2 -> 2.7.18 (starters web, websocket, jdbc, test; `javax.*`); keep Java 21 toolchain, devtools (`developmentOnly`), JUnit platform launcher.
- Add H2 2.1.214 (in-memory `jdbc:h2:mem:dtps;DB_CLOSE_DELAY=-1`); exclude `spring-boot-starter-logging` everywhere and add `slf4j-simple:1.7.10`.
- Delete the Gradle wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`).
- Add `schema.sql` with table `global_stats` and its single row (`healthScore` -1, `totalCo2Emissions` 0, `totalEnergyConsumption` 0).
- Add `GET /api/stats` returning that row via `JdbcTemplate` and a hand-written SQL repository (no JPA).
- Server port 8080; no login, security filter or user accounts; no personal data.
- Do not add WebFlux, Spring Shell, java-jwt, PostgreSQL driver or Jib.
- Update `.gitignore`; write `README.md` with prerequisites and commands.

## Capabilities

### New Capabilities
- `backend-platform`: the backend builds and starts with `gradle` on JDK 21 using the fixed stack, in-memory H2 persistence, SLF4J Simple logging, no authentication, no personal data.
- `global-stats-api`: the global statistics entity is persisted and served by `GET /api/stats`.

### Modified Capabilities

## Impact

- Files: `build.gradle`, `settings.gradle`, `.gitignore`, `README.md`, `application.properties`, `schema.sql`, new Java classes under `com.SE.Vibe.Coding_Base` (`monitoring/`), tests; wrapper files removed.
- Dependencies: Spring Boot 2.7.18, H2 2.1.214, slf4j-simple 1.7.10.
- Covers SRS: CON-1, CON-4, CON-5, AS-3, SEC-1, DEP-1, DAT-1.
