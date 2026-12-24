# Spec Delta

## Purpose

Defines how the backend pushes live changes of machines and statistics to open UIs, so that views update by themselves within one second.

## ADDED Requirements

### Requirement: WebSocket endpoint
The backend SHALL accept WebSocket connections at `/ws` and send text messages of the form `{"type": <type>, "data": <data>}`. A client that connects SHALL receive every later push message while it stays connected.

#### Scenario: Client connects
- **WHEN** a client connects to `/ws`
- **THEN** the connection is accepted and later `machine` and `stats` messages arrive

#### Scenario: Several clients
- **WHEN** two clients are connected and a machine changes
- **THEN** both receive the message

### Requirement: Machine messages
When a monitored machine changes, the backend SHALL send a message of type `machine` whose data is the machine exactly as `GET /api/machines` lists it, including its identifier and all attributes.

#### Scenario: Message content
- **WHEN** ConveyorBelt #1 changes state
- **THEN** a `machine` message arrives whose `machineId` is ConveyorBelt01 and whose `state` is the new state

### Requirement: Immediate state changes
A change of a machine's state SHALL be sent at once, and in any case within 1 second of the arrival of the message that caused it.

#### Scenario: State change
- **WHEN** a message that changes a machine's state arrives
- **THEN** a client receives the `machine` message within 1 second

### Requirement: Coalesced other changes
Other changes of a machine (attributes other than its state) SHALL be sent at most 250 ms after the change, with one message per changed machine carrying its latest values, so that no value is lost and a burst of changes does not flood the client.

#### Scenario: Attribute change
- **WHEN** a message changes only an attribute such as `valve`
- **THEN** a client receives the `machine` message within 250 ms plus a small margin

#### Scenario: Burst
- **WHEN** hundreds of attribute changes of one machine arrive within a few hundred milliseconds
- **THEN** the client receives far fewer messages than changes, and the last one carries the latest values

### Requirement: Statistics messages
When the statistics change (CO2 total, energy total or health score), the backend SHALL send a message of type `stats` whose data holds `healthScore`, `totalCo2Emissions` and `totalEnergyConsumption`.

#### Scenario: Totals change
- **WHEN** a machine's 100th accepted message raises the totals
- **THEN** a `stats` message with the new totals arrives

### Requirement: Unchanged machines are quiet
A message that changes no attribute SHALL NOT cause a push message.

#### Scenario: Same value again
- **WHEN** a message repeats a value a machine already has
- **THEN** no `machine` message is sent
