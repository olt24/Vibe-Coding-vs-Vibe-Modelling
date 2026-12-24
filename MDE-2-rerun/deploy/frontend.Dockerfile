# The web frontend: the built Angular application served by Caddy, which also proxies to the backend.
# Build context: the project root.
FROM gradle:8-jdk21 AS build
WORKDIR /src
COPY . .
RUN gradle :frontend:buildApp --no-daemon --console=plain -Dorg.gradle.jvmargs=-Xmx3g

FROM caddy:2
COPY --from=build /src/frontend/build/app/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /src/frontend/build/app/dist/client/browser /srv
