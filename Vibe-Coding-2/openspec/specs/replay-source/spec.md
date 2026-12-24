# replay-source Specification

## Purpose

Stands in for the physical production line by publishing its recording M-1 to an MQTT broker as it was recorded, so that FT-DT can be run and checked without the machines.

## Requirements

### Requirement: Recorded topics and payloads
The replay source SHALL publish every line of M-1 with the recorded topic and the payload bytes exactly as recorded, with only the CSV quoting removed (ING-6). It SHALL publish all messages over one connection, in file order, with QoS 1 and without the retain flag, whatever the recorded QoS and retain fields say.

#### Scenario: All lines
- **WHEN** the recording is read
- **THEN** all 31,911 lines yield a topic and payload that, quoted again, give back the line

#### Scenario: Publication
- **WHEN** one pass is replayed
- **THEN** 31,911 messages are published in file order, each with QoS 1 and retain false

### Requirement: Recorded spacing
The replay source SHALL publish each message of a pass at its recorded offset from the pass start: its receive time minus that of the first line. Offsets SHALL be measured from that fixed start, so that delays do not accumulate. A repeated pass SHALL start the first line's recorded gap after the last message of the previous pass.

#### Scenario: Offsets
- **WHEN** a pass is replayed
- **THEN** each message is due at the pass start plus its recorded offset

#### Scenario: Late message
- **WHEN** publishing a message takes longer than the gap to the next ones
- **THEN** the late messages follow at once and later ones are again published at their recorded offsets

#### Scenario: Second pass
- **WHEN** a second pass is replayed
- **THEN** its first message is due the first line's gap after the last message of the first pass

### Requirement: No message is dropped
The replay source SHALL have at most 1000 published messages unacknowledged, and SHALL wait when that many are, without dropping any. It SHALL end successfully only after the broker has acknowledged every message. If a publication fails or the connection is lost, it SHALL stop with a non-zero exit code rather than continue with a gap.

#### Scenario: Window full
- **WHEN** 1000 messages are unacknowledged
- **THEN** the next message is published only after an acknowledgement

#### Scenario: Connection lost
- **WHEN** the connection to the broker is lost during the replay
- **THEN** the replay source exits with a non-zero code and says why

### Requirement: Repetitions and settings
The replay source SHALL read `REPLAY_BROKER_URL` (default `tcp://localhost:1883`), `REPLAY_FILE` (default `material/simple_process.csv`) and `REPLAY_REPETITIONS` (default 1000000). It SHALL publish the file that many times and then exit with code 0. An unusable setting or recording SHALL make it exit with a non-zero code and a message naming the problem.

#### Scenario: One repetition
- **WHEN** `REPLAY_REPETITIONS` is 1
- **THEN** it publishes one pass and exits with code 0

#### Scenario: Invalid repetitions
- **WHEN** `REPLAY_REPETITIONS` is not a positive whole number
- **THEN** it exits with a non-zero code and names the variable

### Requirement: Waiting for the broker
The replay source SHALL keep trying to connect until the broker is reachable, also when the broker accepts the network connection but does not answer. The first pass SHALL start after the connection is made.

#### Scenario: Broker starts later
- **WHEN** the replay source starts before the broker accepts connections
- **THEN** it connects once the broker does and then replays from the first line

### Requirement: Separate from FT-DT
The replay source SHALL be a program of its own. The backend SHALL NOT depend on it, contain publishing code, or treat replayed messages differently from messages of the physical line (ING-7, CON-3).

#### Scenario: Backend dependencies
- **WHEN** the backend's runtime dependencies are resolved
- **THEN** they do not include the replay source

### Requirement: Load generator
Subproject `replay` SHALL offer a load generator, run as `gradle :replay:loadTest -PbrokerUrl=<url> -Prate=<per second> -Pseconds=<duration>` (defaults `tcp://localhost:1883`, 500 and 600). It SHALL publish rate × seconds messages at that fixed rate: the lines of M-1 in file order, starting again after the last, none left out, each as the replay publishes it. `gradle build` SHALL NOT run it.

#### Scenario: Default load
- **WHEN** it runs with its defaults against a broker that keeps up
- **THEN** it publishes 300,000 messages evenly over 600 s, among them the lines that FT-DT ignores

#### Scenario: Cycle
- **WHEN** more messages are due than M-1 has lines
- **THEN** it continues with the first line

### Requirement: Load report
The load generator SHALL print how many messages it published and how many the broker acknowledged. It SHALL exit successfully only if both equal rate × seconds and it held the rate, and otherwise SHALL exit with a failure that says why. An unusable setting SHALL make it fail with a message naming it.

#### Scenario: All acknowledged
- **WHEN** the broker acknowledges every message and the rate is held
- **THEN** the report shows both counts equal to rate × seconds, and the task succeeds

#### Scenario: Rate not held
- **WHEN** the broker accepts messages more slowly than the rate, so that publishing takes more than 2 s longer than asked
- **THEN** the task fails and says that the rate was not held, with the counts

#### Scenario: Connection lost
- **WHEN** the broker cannot be reached or the connection is lost
- **THEN** the task fails and says why, with the counts so far
