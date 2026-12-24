# Builds the replay source from this folder alone.
FROM gradle:8.14-jdk21
WORKDIR /app
COPY . .
RUN gradle installDist --no-daemon --console=plain
ENTRYPOINT ["/app/build/install/replay/bin/replay"]
