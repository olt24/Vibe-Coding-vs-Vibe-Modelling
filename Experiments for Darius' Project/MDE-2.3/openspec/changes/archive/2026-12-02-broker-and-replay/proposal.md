# Proposal

## Why

DTPS mirrors the production line from a replay of recording M-1 over MQTT, but the project has neither a broker nor anything that publishes. Build step 02 of `PLAN.md` provides both. Step 01 also left three toolchain defects that would block or distort later steps: backend SLF4J messages are discarded, the backend prints a `NoSuchFieldError` at start, and `quiet-gradle.py` cannot run on Windows.

## What Changes

- Add a Mosquitto broker (port 1883, anonymous, no persistence) as Compose service `broker`.
- Add the plain-Java replay source as Gradle subproject `replay/` with its Dockerfile and Compose service `replay`. It publishes all 31,911 messages of `material/simple_process.csv` unchanged and with the recorded spacing, in an endless loop or, with `REPLAY_LOOP=false`, once.
- Start both with `docker compose up --build`.
- Document in `README.md` how to start only the broker, run one pass and clear retained messages.
- Fix: backend SLF4J log messages appear on the console.
- Fix: remove the outdated `spring-boot-devtools` dependency that causes the error at backend start.
- Fix: `quiet-gradle.py` resolves the Gradle launcher on Windows and cleans up its temporary file.

## Capabilities

### New Capabilities

- `line-replay`: the local MQTT broker and the replay of recording M-1 that stands in for the physical line.
- `backend-logging`: log messages of the running backend are visible to its operator.

### Modified Capabilities

None. `application-shell` and `domain-data` keep their requirements.

## Impact

- Covers SRS requirements ING-1, DEP-1 and AS-1 (the publishing side).
- New: `docker-compose.yml`, `broker/`, `replay/`. Changed: `settings.gradle`, `backend/build.gradle`, `README.md`, `.agents/skills/quiet-gradle/scripts/quiet-gradle.py` (`.claude/skills` links to the same files).
- New dependencies: HiveMQ MQTT client 1.3.3 and an SLF4J 2 binding in `replay/`; the backend's SLF4J binding moves from 1.7 to 2.
- Needs Docker with Docker Compose to run broker and replay. The normal Gradle build does not need Docker.
- The skill script belongs to the SE AI Toolbox, so a later toolbox sync may overwrite the fix.
