## 1. Replay project

- [x] 1.1 Create `replay/build.gradle` and `replay/settings.gradle`; include `replay` in the root `settings.gradle` and make root `build` depend on `:replay:build`
- [x] 1.2 Write `Message` and the hand-written `CsvRecordParser`
- [x] 1.3 Write `Schedule` (deadline and pass gap calculation)
- [x] 1.4 Write `Replayer` (connect retry loop, timed publishing, pass loop, published count) and `Main` (env settings)

## 2. Tests

- [x] 2.1 Write parser tests (M-1 example line with doubled quotes, True/False, field count, commas in quoted payload)
- [x] 2.2 Write schedule tests (deadlines, pass gap)

## 3. Docker and docs

- [x] 3.1 Write `docker/mosquitto.conf`, `replay/Dockerfile` and `docker-compose.yml`
- [x] 3.2 Document the commands in `README.md`

## 4. Verification

- [x] 4.1 Run `gradle build` and `gradle build -x testApp`
- [x] 4.2 Run `docker compose up --build`, check topics and payloads with `mosquitto_sub` and arrival after 230 s
- [x] 4.3 Restart the broker and run the one-pass replay: about 226 s, 31911 messages logged, exit
