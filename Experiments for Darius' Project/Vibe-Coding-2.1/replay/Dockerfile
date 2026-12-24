# Builds the replay on its own; the tests run in the root build ("gradle build").
FROM gradle:8.14-jdk21 AS build
WORKDIR /home/gradle/replay
COPY build.gradle ./
COPY src/main ./src/main
RUN gradle --no-daemon installDist

FROM eclipse-temurin:21-jre
COPY --from=build /home/gradle/replay/build/install/replay /opt/replay
ENTRYPOINT ["/opt/replay/bin/replay"]
