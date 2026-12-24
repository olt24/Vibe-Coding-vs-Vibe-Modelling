# Backend image of the FT-DT system, also used by the replay service.
# Build context: the project root (docker compose does this).

FROM gradle:8-jdk21 AS build
WORKDIR /home/gradle/src
COPY --chown=gradle:gradle . .
# the build produces the boot jar and a "-plain" jar; keep the boot jar
RUN gradle :backend:bootJar -x test --no-daemon --console=plain \
 && cp "$(ls backend/build/libs/backend-*.jar | grep -v -- '-plain.jar' | head -n 1)" /home/gradle/app.jar

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /home/gradle/app.jar /app/app.jar
# the recording M-1 for the replay service
COPY material/simple_process.csv /data/simple_process.csv
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
