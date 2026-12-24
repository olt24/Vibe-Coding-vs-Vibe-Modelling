# live-performance Specification

## Purpose

Defines the message load the live path must carry, how quickly changes reach the open user interfaces under that load, and the load generator that produces it.

## Requirements

### Requirement: Sustained message load
The backend SHALL process at least 500 MQTT messages per second for 10 minutes without losing one, on a host with 4 CPU cores and 8 GB of memory. (PER-1)

#### Scenario: Ten minutes of load
- **WHEN** 300,000 messages are published to the broker at 500 per second while nothing else publishes
- **THEN** the backend's count of received messages rises by exactly 300,000

### Requirement: Changes reach every client in time
While messages arrive at 500 per second and up to 5 clients are connected, at least 95 % of twin changes SHALL reach every client within 1 s of the message's arrival. A change counts as arrived at a client with the first update that holds its machine's values from that message or a later one. (PER-2, I-6)

#### Scenario: Five clients under load
- **WHEN** 5 clients are connected while changing messages are processed at 500 per second
- **THEN** each client receives at least 95 % of the changes within 1 s

#### Scenario: Stalled client under load
- **WHEN** a further client stops accepting data during that load
- **THEN** the 5 others still receive at least 95 % of the changes within 1 s, processing keeps the rate, and the stalled client is disconnected

### Requirement: Open views keep up
While messages arrive at 500 per second and up to 5 monitoring views are open, at least 95 % of changes SHALL appear in every view within 1 s of the message's arrival. The views MUST update their cards, activity charts and schematic in place, without creating them anew. (PER-2, MON-4)

#### Scenario: Five open views
- **WHEN** 5 monitoring views are open while changing messages are processed at 500 per second
- **THEN** each view shows at least 95 % of a machine's changes within 1 s and goes on updating until the load ends

#### Scenario: Updated in place
- **WHEN** a view has been updating under that load
- **THEN** its cards, charts and schematic machines are the same elements as before the load

### Requirement: Load generator
`gradle :replay:loadTest` SHALL publish the lines of the recording M-1 in file order, starting again after the last one, at a fixed rate for a fixed time, with QoS 1 and without the retain flag, including lines the backend ignores. `-PbrokerUrl`, `-Prate` and `-Pseconds` set the broker, messages per second and duration; the defaults are `tcp://localhost:1883`, 500 and 600. At the end it MUST print how many messages it published and how many the broker acknowledged.

#### Scenario: Default run
- **WHEN** the load generator runs with no settings against a broker that keeps up
- **THEN** it publishes 300,000 messages in about 600 s, reports 300,000 published and 300,000 acknowledged, and succeeds

#### Scenario: Longer than the recording
- **WHEN** a run needs more messages than the recording has lines
- **THEN** it goes on with the first line after the last one

#### Scenario: Unusable settings
- **WHEN** the rate or the duration is not a positive whole number, the broker URL is unusable or the recording cannot be read
- **THEN** it publishes nothing, says what is wrong and fails

### Requirement: Load results are trustworthy
The load generator SHALL publish each message of a run at most once. It MUST fail, saying why and how many messages were published and acknowledged, when it loses the connection, when not every message is acknowledged, or when it cannot keep the rate: the last message goes out more than 1 s after it was due.

#### Scenario: Lost connection
- **WHEN** the connection is lost during a run
- **THEN** it sends nothing again, stops, reports both counts and fails

#### Scenario: Missing acknowledgements
- **WHEN** the broker stops acknowledging
- **THEN** it keeps at most 1000 messages unacknowledged, gives up after a limited wait, reports both counts and fails

#### Scenario: Too slow
- **WHEN** the messages cannot be published at the requested rate
- **THEN** it reports the rate it reached and fails
