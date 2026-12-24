# The backend, with the replay program and the recorded line in one image.
# Build context: the project root.
FROM gradle:8-jdk21 AS build
WORKDIR /src
COPY . .
RUN gradle :backend:bootJar -x test --no-daemon --console=plain -Dorg.gradle.jvmargs=-Xmx3g \
 && cp "$(ls backend/build/libs/*.jar | grep -v -- -plain)" /tmp/app.jar

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /tmp/app.jar /app/app.jar
COPY material/simple_process.csv /data/simple_process.csv
EXPOSE 8081
CMD ["java", "-jar", "/app/app.jar"]
