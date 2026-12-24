FROM gradle:8.14-jdk21 AS build
WORKDIR /src
COPY . .
RUN gradle --no-daemon installDist

FROM eclipse-temurin:21-jre
COPY --from=build /src/build/install/replay /opt/replay
ENTRYPOINT ["/opt/replay/bin/replay"]
