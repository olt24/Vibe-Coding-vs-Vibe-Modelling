# Design

## Context

The template is a Spring Boot 4.1.2 Gradle project (`com.SE.Vibe.Coding_Base`, one application class, one context test, Gradle 9.8.2 wrapper). The installed Gradle is 8.14.4. See proposal.md for motivation. PLAN.md Decisions and Interpretations are binding.

## Goals / Non-Goals

**Goals:**
- A minimal, compiling, tested backend base on the fixed stack serving `GET /api/stats`.

**Non-Goals:**
- Any machine, MQTT, simulation or scheduling code; a frontend; Docker.

## Decisions

- **Boot 2.7.18 with `io.spring.dependency-management` 1.1.7**: fixed by the stack. Starters: web, websocket, jdbc, test. Alternative (keep 4.x) rejected.
- **Logging**: `configurations.configureEach { exclude group: 'org.springframework.boot', module: 'spring-boot-starter-logging' }` and `implementation 'org.slf4j:slf4j-simple:1.7.10'` (explicit version overrides the BOM). The `1.7.10` binding is compatible with Boot 2.7's slf4j 1.7.x API. Alternative: only exclude per starter - rejected, easy to miss transitive paths.
- **Persistence**: `spring-boot-starter-jdbc` + `JdbcTemplate`; `schema.sql` run by `spring.sql.init.mode=always` against `jdbc:h2:mem:dtps;DB_CLOSE_DELAY=-1` (explicit `spring.datasource.url`). Table `global_stats(id BIGINT PRIMARY KEY, health_score INT, total_co2_emissions DOUBLE, total_energy_consumption DOUBLE)` plus `INSERT` of one row. Alternative JPA rejected per PLAN.md.
- **Code layout**: package `...monitoring`: `GlobalStats` (plain class with the three fields, getters give the JSON names `healthScore`, `totalCo2Emissions`, `totalEnergyConsumption`), `GlobalStatsRepository` (hand-written SQL), `StatsController` (`GET /api/stats`).
- **No security**: no spring-security dependency, so nothing to configure.
- **Wrapper**: delete files; `.gitignore` drops the `!gradle/wrapper/gradle-wrapper.jar` exception.
- **Gradle**: `settings.gradle` keeps root project name; `bootRun` needs no extra config; port 8080 set explicitly in `application.properties`.
- **Tests**: context test and a `@SpringBootTest` + `@AutoConfigureMockMvc` test of `/api/stats` without credentials.

## Risks / Trade-offs

- [H2 2.x SQL dialect differences] -> use plain standard SQL.
- [slf4j-simple 1.7.10 is old] -> fixed by the stack; verify startup logs work.
- [JDK 21 with Boot 2.7.18 / Gradle 8.14] -> verified by build and bootRun.
