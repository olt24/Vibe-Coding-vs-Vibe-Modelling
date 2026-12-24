# Tasks

## 1. Replay program

- [x] 1.1 Create the `replay` subproject (plain Java 21, Paho, JUnit; included in `settings.gradle`) with `Recording`; verify tests show that all 31,911 lines parse, quoting each payload again gives back the line, offsets follow field 5, CRLF yields the same bytes, bad lines fail with their number, and `gradle dependencies` shows no Spring in `replay` and no `replay` in the backend
- [x] 1.2 Add `Replayer` with its clock and publisher interfaces; verify tests with a simulated clock show file order, recorded offsets, no accumulated delay after a slow publication, the gap before a repeated pass and the number of passes
- [x] 1.3 Add `AckWindow` and `MqttPublisher`; verify tests show the 1001st message waits for an acknowledgement, a failure wakes and fails a waiting publisher, finishing waits for every acknowledgement, and messages have QoS 1 and no retain flag
- [x] 1.4 Add `ReplayMain` with the settings, the wait for the broker and the exit codes; verify tests cover defaults, overrides and invalid settings, and runs against a real broker show a wait for a later broker, exit code 0 after one repetition with every message delivered, and a non-zero code when the broker stops

## 2. Deployment

- [x] 2.1 Configure Jib for both projects and add the `composeUp` task; verify both `jibDockerBuild` tasks create `ftdt-backend` and `ftdt-replay` for the host architecture and that `gradle build` still passes without Docker
- [x] 2.2 Add `mosquitto/mosquitto.conf`, `compose.yaml` and `.env`; verify `docker compose config` shows the services, profile, ports, read-only mount, fixed replay broker and overridable backend broker, in both modes

## 3. Documentation

- [x] 3.1 Describe both modes, the broker of the physical line, the replay settings and the layout in `README.md`; verify the documented commands in the checks of group 4

## 4. Integration checks

- [x] 4.1 Run `gradle clean build`; verify it passes with the replay tests executed, and that it ran no Docker task
- [x] 4.2 With none of the project's containers or volumes present (images stay: the development host holds images under the same names that may not come from this work, so none is removed), run `gradle composeUp` alone; verify three services run and `received` rises, then `docker compose down` and a start with empty `COMPOSE_PROFILES` runs no replay container, and `.env` is restored
- [x] 4.3 AC-1: `docker compose down -v`, start with replay off, then `docker compose run --rm -e REPLAY_REPETITIONS=1 replay`; verify exit code 0, `received` 31911 and every value of SRS Table 7.1 from `GET /api/twins`

## 5. Fixes found in verification

- [x] 5.1 Stop the subscriber without leaving a reconnect thread when the connection is lost at that moment; verify a test that forces the race fails before the fix and passes after it, and `gradle clean build` passes repeatedly

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
