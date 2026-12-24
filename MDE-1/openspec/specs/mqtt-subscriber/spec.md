# mqtt-subscriber Specification

## Purpose
Defines how the backend receives messages from the MQTT broker: a continuous subscription to the topic `PLC/#`, delivery of every message to the shared message processor in arrival order, behaviour when the broker is unreachable or restarts, logging, and throughput.

## Requirements

### Requirement: Subscription to the line topics
The backend SHALL connect to the broker at the address given by `MQTT_BROKER_URL` (default `tcp://localhost:1883`) as an MQTT 3.1.1 client with a persistent session and SHALL subscribe to the topic `PLC/#` with QoS 1.

#### Scenario: Default broker
- **WHEN** `MQTT_BROKER_URL` is not set
- **THEN** the backend connects to `tcp://localhost:1883`

#### Scenario: Subscription
- **WHEN** the connection is established
- **THEN** the backend is subscribed to `PLC/#` with QoS 1

### Requirement: Delivery to the shared processor
Every message received SHALL be handed to the single shared message processor with its topic, its payload decoded as UTF-8 text and the time of its arrival, in the order in which the messages arrive.

#### Scenario: Message reaches the twin state
- **WHEN** a message `{"value": true}` arrives on the `isExecuting` topic of `HighBay01`
- **THEN** the state of `HighBay01` in the shared twin state becomes RUNNING

#### Scenario: Arrival order
- **WHEN** two messages for the same attribute arrive one after the other
- **THEN** the processor receives them in that order

### Requirement: Same path for replayed and live messages
Messages published by the replay source and messages published by the production line SHALL take exactly the same path through the subscriber and the processor.

#### Scenario: Replay
- **WHEN** the replay source publishes recording M-1
- **THEN** the shared twin state reaches the values of SRS Table 7.1

### Requirement: Continuous operation
The subscription SHALL start together with the application and SHALL stay active for as long as the backend runs, whether or not a user interface is connected or a simulation run is active.

#### Scenario: No user interface
- **WHEN** no browser is connected
- **THEN** messages are still received and processed

#### Scenario: Active run
- **WHEN** a simulation run is active
- **THEN** messages are still received and processed

### Requirement: Read-only towards the line
The backend SHALL NOT publish any message to the broker.

#### Scenario: No publishing code
- **WHEN** the backend source of the subscriber and the message processing is searched for publish calls
- **THEN** none is found

### Requirement: Faults do not stop ingestion
A failure while handling a message, including a payload that is not valid UTF-8, SHALL NOT end the connection and SHALL NOT affect the handling of later messages.

#### Scenario: Invalid bytes
- **WHEN** a message arrives whose payload is not valid UTF-8
- **THEN** it is handled without an exception and the next message is processed normally

#### Scenario: Failure in processing
- **WHEN** the processor fails on one message
- **THEN** the failure is logged and the connection stays up

### Requirement: Broker unreachable at start
The backend SHALL start and keep running when the broker is not reachable, and SHALL retry the first connection every 5 seconds until it succeeds.

#### Scenario: No broker
- **WHEN** the backend starts while no broker is running
- **THEN** the application starts, the subscriber is not connected and a connection attempt is made about every 5 seconds

#### Scenario: Broker appears later
- **WHEN** the broker becomes available after the backend has started
- **THEN** the subscriber connects and subscribes within about 5 seconds

### Requirement: Reconnection and resubscription
After a loss of the connection the subscriber SHALL reconnect automatically and SHALL subscribe to `PLC/#` again on every connection, including after a restart of the broker that has lost its sessions.

#### Scenario: Broker restart
- **WHEN** the broker is stopped and started again
- **THEN** the subscriber reconnects, subscribes again and later messages are processed

### Requirement: Connection logging
The backend SHALL log every change of the broker connection: connected, connection lost and reconnected.

#### Scenario: Outage
- **WHEN** the connection is lost and restored
- **THEN** one line is logged for the loss and one for the reconnect

### Requirement: Message statistics log
Every 10 seconds the backend SHALL log a line with the number of processed, ignored and erroneous messages and their total, and the connection state.

#### Scenario: Count line
- **WHEN** 10 seconds have passed
- **THEN** a line with processed, ignored, error and total counts is logged

#### Scenario: Failing statistics
- **WHEN** producing the line fails
- **THEN** the failure is logged and the next line is still produced

### Requirement: Throughput
The backend SHALL process at least 500 messages per second for 10 minutes without losing a message.

#### Scenario: Sustained load
- **WHEN** 300,000 valid messages are published at 500 per second over 10 minutes
- **THEN** the processed count equals 300,000 and no message is ignored or counted as an error

### Requirement: Configuration without literals
The broker address SHALL come from configuration and not from a literal in code, apart from the default value.

#### Scenario: Override
- **WHEN** `MQTT_BROKER_URL` is set to another address
- **THEN** the subscriber connects to that address

### Requirement: Shared state for other components
The shared twin state and message processor SHALL be available to other backend components as one single instance each.

#### Scenario: One instance
- **WHEN** two components ask for the shared processor
- **THEN** they receive the same instance

### Requirement: Clean shutdown
When the backend stops, the subscriber SHALL stop its connection attempts and disconnect from the broker.

#### Scenario: Shutdown
- **WHEN** the application context is closed
- **THEN** the subscriber disconnects and its background thread ends
