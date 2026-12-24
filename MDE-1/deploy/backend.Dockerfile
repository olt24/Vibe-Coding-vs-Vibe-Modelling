# The backend of the digital twin, also the image of the replay source (same jar, other main class).
# Build context: the repository root (docker compose up --build).

# --- build: the Spring Boot jar --------------------------------------------------------------
FROM gradle:8-jdk21 AS build
WORKDIR /src
COPY . /src
# gradle.properties of the repository holds the repository and its credentials
RUN gradle :backend:bootJar -x test --no-daemon \
 && cp "$(ls backend/build/libs/*.jar | grep -v -- '-plain')" /app.jar

# --- run -----------------------------------------------------------------------------------------
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app.jar /app/app.jar
# the recording of the replay source (the service replay reads REPLAY_FILE)
COPY material/simple_process.csv /data/simple_process.csv
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
