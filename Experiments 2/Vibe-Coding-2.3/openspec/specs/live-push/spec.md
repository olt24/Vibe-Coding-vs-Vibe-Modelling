# live-push Specification

## Purpose
Defines how the backend pushes live changes of machines and statistics to open UIs, so that views update by themselves within one second.

## Requirements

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

### Requirement: Simulation messages
The backend SHALL push a message of type `simulation` whose data is the run as `GET /api/simulations/{id}` returns it, without the action logs, when a run starts, every 250 ms while it is active, when a slot ends, and when the run ends or is stopped.

#### Scenario: Run lifecycle
- **WHEN** a client is connected while a run starts, works and ends
- **THEN** it receives a `simulation` message with state RUNNING at the start, further messages during the run, and a final one with state FINISHED or FAILED

#### Scenario: No logs inside
- **WHEN** a `simulation` message arrives
- **THEN** its slots carry no action log

### Requirement: Simulation log messages
The backend SHALL push a message of type `simulationLog` with the run's id, the slot's id and key, and the whole current log window of that slot, every second for each slot that has new lines and once more when the slot ends, so that new log lines are never more than 5 seconds old.

#### Scenario: New lines
- **WHEN** a slot logs a line during a run
- **THEN** a `simulationLog` message with the window including that line arrives within about 1 second

#### Scenario: Slot end
- **WHEN** a slot ends
- **THEN** a final `simulationLog` message with its complete window arrives

#### Scenario: Quiet slot
- **WHEN** a slot has no new lines since the last message
- **THEN** no `simulationLog` message is sent for it
