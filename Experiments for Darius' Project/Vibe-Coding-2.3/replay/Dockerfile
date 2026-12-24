FROM gradle:8.14-jdk21 AS build
WORKDIR /src
COPY build.gradle settings.gradle ./
COPY src ./src
RUN gradle installDist --no-daemon -x test

FROM eclipse-temurin:21-jre
COPY --from=build /src/build/install/replay /opt/replay
ENTRYPOINT ["/opt/replay/bin/replay"]
