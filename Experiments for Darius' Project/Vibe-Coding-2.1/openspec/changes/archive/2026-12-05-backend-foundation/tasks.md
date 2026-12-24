# Tasks

## 1. Build and stack

- [x] 1.1 In `build.gradle` switch to Spring Boot 2.7.18 with starters web, websocket, jdbc, test, add H2 2.1.214, exclude `spring-boot-starter-logging` and add `slf4j-simple:1.7.10`; verify `gradle dependencies --configuration runtimeClasspath` shows Boot 2.7.18, H2 2.1.214, slf4j-simple 1.7.10, no logback and none of the excluded components
- [x] 1.2 Add `simplelogger.properties` and set application name, port 8080 and the H2 URL in `application.properties`; verify `gradle build` passes with the kept context test
- [x] 1.3 Delete `gradlew`, `gradlew.bat`, `gradle/wrapper/` and their entries in `.gitignore` and `.gitattributes`; verify the files are gone and `gradle build` still passes

## 2. Global statistics

- [x] 2.1 Add `schema.sql` that drops, creates and fills `global_stats` with its single row (-1, 0, 0); verify the context test passes with the script applied
- [x] 2.2 Add `GlobalStats`, `GlobalStatsRepository` and `GlobalStatsController` (`GET /api/stats`) in package `monitoring`; verify the code compiles
- [x] 2.3 Add HTTP tests: `/api/stats` without credentials returns 200 with -1, 0, 0; a changed stored row is served; exactly one row exists; verify `gradle build` passes

## 3. Documentation

- [x] 3.1 Write `README.md` with prerequisites (JDK 21, Gradle 8.14) and the commands `gradle build` and `gradle bootRun` and the stats endpoint; verify each documented command runs as written

## 4. Integration check

- [x] 4.1 Run `gradle bootRun` and `curl http://localhost:8080/api/stats`; verify the values -1, 0, 0, a clean log without SLF4J binding warnings, and then stop the backend
