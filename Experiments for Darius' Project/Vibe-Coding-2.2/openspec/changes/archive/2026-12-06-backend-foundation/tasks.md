## 1. Build

- [x] 1.1 Rewrite `build.gradle` for Spring Boot 2.7.18 (starters web, websocket, jdbc, test; devtools; junit-platform-launcher; H2 2.1.214; slf4j-simple 1.7.10; global exclusion of spring-boot-starter-logging)
- [x] 1.2 Delete `gradlew`, `gradlew.bat` and `gradle/wrapper/`; update `.gitignore`

## 2. Application

- [x] 2.1 Set `application.properties` (port 8080, H2 URL, `spring.sql.init.mode=always`)
- [x] 2.2 Add `src/main/resources/schema.sql` with `global_stats` and its single initial row
- [x] 2.3 Add `GlobalStats`, `GlobalStatsRepository` (JdbcTemplate) and `StatsController` in package `monitoring`

## 3. Tests

- [x] 3.1 Keep the context test working on the new stack
- [x] 3.2 Add a MockMvc test that `GET /api/stats` returns -1, 0, 0 without credentials

## 4. Docs and verification

- [x] 4.1 Write `README.md` (prerequisites, `gradle build`, `gradle bootRun`, stats curl)
- [x] 4.2 Run `gradle build`, `gradle bootRun` + curl, and check `gradle dependencies --configuration runtimeClasspath`
