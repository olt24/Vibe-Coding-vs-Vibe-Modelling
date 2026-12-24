# Tasks

## 1. Build base

- [x] 1.1 Rewrite `build.gradle` for Spring Boot 2.7.18 (web, websocket, jdbc, test starters, H2 2.1.214, slf4j-simple 1.7.10, global logging exclude, devtools, launcher); verify `gradle compileJava` succeeds
- [x] 1.2 Delete `gradlew`, `gradlew.bat` and `gradle/wrapper/`; update `.gitignore`; verify no `gradlew` file exists and `gradle build` still runs
- [x] 1.3 Verify `gradle dependencies --configuration runtimeClasspath` shows Spring Boot 2.7.18, H2 2.1.214, slf4j-simple 1.7.10 and no logback, webflux, shell, jwt, postgres or jib

## 2. Persistence and endpoint

- [x] 2.1 Write `application.properties` (port 8080, H2 URL, sql init always) and `schema.sql` with `global_stats` and its single row; verify through the context test
- [x] 2.2 Implement `GlobalStats`, `GlobalStatsRepository` (JdbcTemplate) and `StatsController` for `GET /api/stats`; verify with the code compiling
- [x] 2.3 Keep the context test and add a MockMvc test that `GET /api/stats` without credentials returns 200 with healthScore -1 and both totals 0; verify `gradle test` passes

## 3. Docs and integration

- [x] 3.1 Write `README.md` with prerequisites and commands; verify the documented commands run as written
- [x] 3.2 Run `gradle build`, then `gradle bootRun` and `curl http://localhost:8080/api/stats`; verify values -1, 0, 0

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
