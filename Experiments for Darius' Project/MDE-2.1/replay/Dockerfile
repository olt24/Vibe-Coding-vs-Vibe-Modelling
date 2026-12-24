# The build context is this folder: replay/settings.gradle lets it build on its own.
FROM gradle:8.14-jdk21 AS build
WORKDIR /home/gradle/replay
COPY settings.gradle build.gradle ./
COPY src ./src
# the tests need the recording and run in the root project's build instead
RUN gradle --no-daemon installDist

FROM gradle:8.14-jdk21
COPY --from=build /home/gradle/replay/build/install/replay /opt/replay
ENTRYPOINT ["/opt/replay/bin/replay"]
