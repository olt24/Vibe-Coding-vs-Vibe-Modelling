# Frontend image of the FT-DT system: the Angular app served by Caddy.
# Build context: the project root (docker compose does this).

FROM gradle:8-jdk21 AS build
WORKDIR /home/gradle/src
COPY --chown=gradle:gradle . .
RUN gradle :frontend:buildApp --no-daemon --console=plain

FROM caddy:2
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /home/gradle/src/frontend/build/app/dist/client/browser /srv
EXPOSE 80
