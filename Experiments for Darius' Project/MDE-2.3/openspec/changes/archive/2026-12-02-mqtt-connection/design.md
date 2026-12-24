# Design

## Context

The backend registers monitored machines at start but opens no broker connection. MontiGem's `umlp.backendrte.service.mqtt.MqttService` holds a protected HiveMQ `Mqtt5BlockingClient client`; the HiveMQ library is not yet on the backend's runtime classpath. The decisions "MQTT client", "MQTT reconnect", "Connection settings", "Ingestion processing" and "Broker tests" and interpretations I-10 to I-12 of `PLAN.md` apply. See proposal.md for motivation.

Analysis of M-1: besides booleans, integers and `machine_feedback`, the signals `command` and `command_feedback` carry strings. Accepting every message of the six machines gives the per-machine counts that step 05 expects.

## Goals / Non-Goals

**Goals:**

- All topic and payload rules testable as pure Java.
- Events that step 05 can apply without parsing anything again, with their arrival time.

**Non-Goals:**

- No change to monitored machines, counting or totals (step 05).

## Decisions

### Package `dtps.ingest`
- `TopicParser`: topic to machine topic and signal, or nothing.
- `PayloadReader`: signal and bytes to a typed `SignalValue`, or a rejection with a reason.
- `SignalEvent(machineTopic, signal, value, arrivalNanos)` with `SignalValue` as a sealed interface: boolean, integer, feedback, unreadable execution state, or other (unlisted signal).
- `IngestionPipeline`: unbounded `LinkedBlockingQueue` of raw messages, one consumer thread that interprets them and calls a `Consumer<SignalEvent>`; every message is handled inside its own try block; exposes the queue length.
- `LineMqttService extends MqttService`: connection only; it puts topic, bytes and arrival time into the pipeline.
- `MqttSettings`: read from the Spring environment, validated; an invalid value stops the start.

Interpretation happens on the consumer thread, so the network thread only copies bytes.

### Which type a signal has
The signals of Table 3.1 and their types are one table in `PayloadReader`, keyed by signal name. An unlisted signal needs only a JSON object with a non-null `value`, which is carried as "other" and not interpreted. Alternative: demand boolean or integer for unlisted signals; rejected because `command` and `command_feedback` of M-1 are strings and have to count (I-10, step 05 totals).

### Registered machines
The pipeline gets the set of registered machine topics once at start, taken after registration on the starting thread. The consumer thread never reads domain objects.

### Connection
The client is an MQTT 5 client built on the inherited field; `connect(user, password)` and `MqttSerializer` are not used.

- The connected listener subscribes and registers the message callback with that subscription, and the reconnector's automatic resubscribe is switched off, so that exactly one callback exists per session. A global publish callback registered once before connecting was tried first and rejected: the client ends it when the session expires, which happens at every lost connection, so nothing arrived after a reconnect. The broker test covers this by taking the connection over twice.
- `ReconnectPolicy` counts consecutive attempts: each failed or lost connection asks it for the next attempt number; a successful connection resets it. When none is left, an error is logged and reconnecting is switched off.
- A disconnect requested by the backend itself (shutdown) never reconnects.

### Start and stop
`DtpsServerApplication.init()` starts ingestion after the machines are registered, and a `@PreDestroy` method stops it. Connecting is asynchronous, so the start never waits for a broker. Alternative: a bean listening for `ApplicationReadyEvent`; rejected because Spring Shell's runner executes before that event and could delay it.

Until step 05 the consumer of the events only logs them at debug level.

### Times in the log
The backend's log lines carried no time, so the spacing of reconnect attempts could not be seen. A `simplelogger.properties` switches the time on for all lines.

### Tests
Pure tests for topics, payloads, the pipeline's order and failure handling, the policy and the settings. One test runs `LineMqttService` against a closed port with a short interval and checks that it gives up after the configured attempts. The broker test publishes valid, invalid and oversized messages below a unique first topic segment and checks the accepted events in order; it is skipped by assumption without a broker.

## Risks / Trade-offs

- [The unbounded queue can grow if processing stalls] -> required by PER-1's design decision; step 05 logs the queue length.
- [On Windows a refused local connection takes about 2 s to be reported, so attempts are spaced by that plus the interval] -> accepted; the interval is the configured delay after a failure.
- [A second backend with the same client ID takes over the connection] -> client ID is configurable; the broker test uses its own.
