FROM gradle:8.14-jdk21

WORKDIR /app
COPY settings.gradle build.gradle ./
COPY src ./src
RUN gradle installDist --no-daemon --console=plain

# Start the generated launcher, so that no Gradle runs while replaying and stop signals reach the JVM.
ENTRYPOINT ["/app/build/install/replay/bin/replay"]
