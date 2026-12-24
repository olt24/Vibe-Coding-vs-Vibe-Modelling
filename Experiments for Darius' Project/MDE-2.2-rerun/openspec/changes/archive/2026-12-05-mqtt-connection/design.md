# Design

## Context

`MqttService` of the MontiGem runtime 7.9.0 holds a protected HiveMQ `Mqtt5BlockingClient`; its `connect` fixes port 1883, filter `#` and a random client ID and feeds `MqttSerializer`. Backend hand-written code is also transpiled to the frontend unless annotated `@jsweet.lang.Erased`. SLF4J is a no-op; `java.util.logging` is visible. `PLAN.md` fixes the Decisions MQTT client, MQTT reconnect, Connection settings, Ingestion processing and Broker tests, and I-10 to I-13.

## Goals / Non-Goals

**Goals:** a connection and an event stream that step 05 can consume without knowing about MQTT.

**Non-Goals:** changing domain objects, counting, health score or the 200 ms write cycle (step 05).

## Decisions

- **Parts, all in `dtps.mqtt` and erased.** `SignalParser` (pure: topic and payload to an optional `SignalEvent`), `EventDispatcher` (unbounded queue, one consumer thread, catches consumer failures, exposes the queue length), `MqttSettings` and `LineMqttService extends MqttService`.
- **Parsing on the receive callback, processing on the consumer thread.** Only accepted events are queued, each with its monotonic arrival time. The registered machine topics are read once at start; the registry does not change afterwards.
- **Types by signal name.** The signals of Table 3.1 are listed with their value type. For any other signal a boolean, integer or string `value` is valid: Table 7.1's counts include the string-valued `command` and `command_feedback` messages of M-1, so ING-5's three kinds cannot be restricted to `machine_feedback` there. A missing, null, fractional, array or object value is invalid.
- **`machine_feedback`** needs all three fields in the inner object and a textual `status`.
- **Strict UTF-8 and JSON.** Bytes are decoded with a reporting decoder, then parsed with Jackson without trailing tokens.
- **Client.** `LineMqttService.start()` builds the client into the inherited `client` field. The connected listener resets the attempt count and subscribes with QoS 2, so the publisher's QoS is kept, attaching the message callback to that subscription (a global callback registered once is dropped by the client when the session ends, as the relay test showed); the disconnected listener schedules the next attempt through HiveMQ's reconnector with automatic resubscription switched off, so no subscription is doubled. A disconnect requested by `stop()` is not retried.
- **Lifecycle.** `DtpsServerApplication` starts the service after the machines are registered, with the settings from Spring properties, and stops it on shutdown. Connecting is asynchronous, so start-up never waits for the broker.
- **Until step 05** the consumer logs each event at debug level.
- **Tests.** Parser, settings and dispatcher tests are pure; one parser test runs all of M-1, reading it with the replay subproject's `Recording` (test dependency). Retry exhaustion is tested against a closed port. Tests against Mosquitto at `127.0.0.1:1883` are skipped without it: message acceptance in order, and loss and recovery through a small TCP relay in the test that can be cut. Test clients use their own topic root.

## Risks / Trade-offs

- [After the last failed attempt DTPS stays without a broker connection until restarted] → as I-12 states; an error is logged.
- [The unbounded queue can grow if processing falls behind] → required by the Decision; step 05 logs its length.
- [Messages published while disconnected are lost] → acceptable for a monitoring mirror; retained values arrive again on subscription.
