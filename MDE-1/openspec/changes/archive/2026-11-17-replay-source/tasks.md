# Tasks

## 1. Dependency

- [x] 1.1 Add `implementation 'org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5'` to `backend/build.gradle`; verify `gradle :backend:compileJava` resolves it and `unzip -l backend/build/libs/backend-*.jar` (after `gradle :backend:bootJar`) lists the Paho jar under `BOOT-INF/lib`

## 2. Reading the recording

- [x] 2.1 Add `RecordedMessage` and `RecordingReader` in `ftdt.replay` (quoted fields with doubled quotes, six fields, retain flag True/False, gap in seconds converted to nanoseconds, error with file and line number for a missing file, wrong field count, unreadable flag or gap); verify with `RecordingReaderTest`: quoted payload, a comma inside a quoted payload, 31,911 messages from `material/simple_process.csv`, first topic and payload value 1770, exactly 118 retained messages, every QoS column ignored, a six-field line check, malformed line 7 reported with its number, missing file

## 3. Configuration

- [x] 3.1 Add `ReplayConfig` (variables `MQTT_BROKER_URL`, `REPLAY_FILE`, `REPLAY_ENABLED`, `REPLAY_REPETITIONS` read through a function, defaults per spec, invalid repetitions reported); verify with `ReplayConfigTest` for the defaults, each override, `REPLAY_ENABLED` false in any letter case, and an invalid number

## 4. Pacing and retry

- [x] 4.1 Add `Clock`, `MessageSink` and `ReplayPlayer` (nanosecond offsets, anchor, 1 ms sleep threshold, immediate first message, fresh anchor per pass, repetitions, retry with re-anchor on `PublishFailedException` after `awaitConnected`); verify with `ReplayPlayerTest` using a fake clock and fake sink: order of messages, no drift when each publish takes 3 ms and the gaps sum to 226 s, a burst of zero gaps causes no sleep, a late message catches up, the first message of a pass has no wait, passes repeat and then end, a failure retries the same message exactly once more after reconnect and keeps the order, and after a long outage the recorded gaps are applied again from the retried message

## 5. Program and Paho sink

- [x] 5.1 Add `PahoMessageSink` (`MqttClient`, MQTT 3.1.1, QoS 1, recorded retain flag, automatic reconnect, initial connect retried every 5 s, logs for connect, connection loss and reconnect) and `ReplayMain` (disabled path exits 0 before any I/O, unreadable recording exits 1, logs configuration at start and the number of every pass, no Spring types); verify with `ReplayMainTest` for the disabled path and the unreadable-recording path (exit codes through a testable `run(...)` method) and `gradle :backend:compileJava` without transpiler warnings for `ftdt/replay`

## 6. Manual broker check

- [x] 6.1 Start Docker Desktop, run `docker run --rm -p 1883:1883 eclipse-mosquitto:2 mosquitto -c /mosquitto-no-auth.conf`, run `gradle :backend:bootJar`, start the program with `java -Dloader.main=ftdt.replay.ReplayMain -cp backend/build/libs/backend-7.9.0-SNAPSHOT.jar org.springframework.boot.loader.PropertiesLauncher`, and verify with `docker run --rm --network host eclipse-mosquitto:2 mosquitto_sub -h localhost -t "PLC/#" -v` that messages arrive with the recorded spacing (one pass takes about 226 s) and that stopping and starting the broker produces a connection-loss and a reconnect log line and the replay continues; if Docker cannot be started, record that this broker round trip was not verified and rely on tasks 2 to 5

## 7. Final checks

- [x] 7.1 Run `gradle build -x testApp`, `grep -rn "org.springframework" backend/src/main/java/ftdt/replay` (must print nothing), the SEC-2 grep (`grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java`), `grep -rn "publish(" backend/src/main/java/ftdt/service backend/src/main/java/ftdt/ingest` (must print nothing, CON-3) and `grep -ri carrental backend/src frontend/src models`; verify all print nothing and the build passes

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code, then verify (`openspec-verify-change`) and archive (`openspec-archive-change`) the change.
