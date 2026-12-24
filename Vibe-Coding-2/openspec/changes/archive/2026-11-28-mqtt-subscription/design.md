# Design

## Context

`MessageProcessor.process(topic, payload, arrivalTime)` and `counts()` exist (step 02). Nothing calls `process` in the running application. See proposal.md for motivation.

PLAN.md Decisions "MQTT client", "MQTT session", "Ingestion threading" and "Configuration" are binding and not repeated. This document covers what they leave open, mostly the defaults of Paho 1.2.5 that must be overridden.

## Goals / Non-Goals

**Goals:**
- A subscriber that survives any broker behaviour and any message.
- Connection behaviour tested by the build without a real broker.

**Non-Goals:**
- Publishing of any kind, the replay source, Compose and TLS setup.
- The full logging requirement MAI-1 (step 20). This step logs connection changes at a basic level.

## Decisions

### Classes
`config.MqttProperties` binds `ftdt.mqtt.*`. `ingestion.MqttSubscriber` owns the Paho `MqttAsyncClient` and is a Spring `SmartLifecycle`, so it starts after the other beans are ready and stops before they are destroyed. Step 05 can therefore restore the twins before the subscription starts. It is created only when `ftdt.mqtt.enabled` is not false. It delivers messages to a small functional interface, wired to `MessageProcessor::process`, so tests can substitute a failing handler. `StatusController` takes the subscriber as optional.

### Paho settings that differ from its defaults
- `MemoryPersistence`; the default writes files into the working directory.
- `MQTT_VERSION_3_1_1`; the default falls back to 3.1.
- Maximum reconnect delay 4 s; the default doubles up to about 128 s. Paho doubles whenever the delay is below the maximum, so only a power of two times 1 s is reached exactly.
- Connection timeout 10 s.
- The first connect is retried every 2 s on one scheduler thread of the subscriber, since automatic reconnect starts only after a first success.

Only non-blocking client calls are made from Paho callbacks; a blocking `subscribe` there can deadlock the client.

### Meaning of `connected`
`connected` is true only while the client is connected and the broker has accepted the subscription. Between connect and subscription a published message would not reach FT-DT; with this meaning, a message published after `connected` turns true arrives. If the broker rejects the subscription or the request fails while connected, the subscriber logs it and tries again after 2 s.

### Containment in the callback
`messageArrived` takes the arrival time first, then calls the handler inside `catch (Throwable)`. An exception leaving the callback would make Paho disconnect. Logging the failure is guarded too. Paho sends the QoS 1 acknowledgement after the callback returns, so a message is acknowledged once processed.

### Credentials and the URL
The password is used only with a user name, as MQTT 3.1.1 requires; a password alone is ignored with a warning. Whenever the broker URL is logged or put in an error message, any user-info part is removed. Exception messages from Paho are not repeated for an invalid URL, as they can contain it.
A URL that Paho cannot use is a configuration error, not an absent broker, and stops the start. Retrying it could never succeed.

### Ending a client, at shutdown
Stop marks the subscriber as stopping, shuts down the retry thread and discards the client: switch off automatic reconnect, so that an attempt under way schedules no further one; disconnect forcibly; close; then cancel Paho's reconnect timer. Errors that Paho throws when it was never connected or is reconnecting are tolerated.
Paho 1.2.5 cancels that timer in neither `disconnect` nor `close`; tests showed its thread surviving every stop during a reconnect. It has no public way to end it, so the private field `reconnectTimer` is cancelled by reflection. This is acceptable only because the version is fixed, and the tests that stop while reconnecting fail if the field changes.

### Unanswered connection attempts
Paho's connection timeout covers opening the socket, not the wait for CONNACK: tests showed both the first attempt and a reconnect attempt waiting for ever. A task on the retry thread checks every second, and when one attempt has been pending for 10 s it replaces the client: a new client replaces the current one, the old one is discarded without a DISCONNECT packet, and the subscriber's own retry loop connects the new one. Callbacks of replaced clients are ignored. After it connects, Paho's automatic reconnect applies again. The pending state is read through the `protected` field `comms` in a small subclass.
*Alternative:* only abort the attempt with `disconnectForcibly`. Rejected after trying it: Paho then reports no failure, so neither retry follows, and a CONNACK arriving at that moment would leave a closed connection that nothing reopens.

### Testing without a broker
A small fake broker in the test sources speaks just enough MQTT 3.1.1 (CONNECT, SUBSCRIBE, PUBLISH to the client, PING, DISCONNECT) over a local socket. It records what the client sends, so the build can check protocol level, flags, credentials, subscription, acknowledgements, resubscription and that nothing is published. It can be stopped and restarted on the same port. Real broker behaviour is checked by hand with Mosquitto.
*Alternative:* an embedded broker library. Rejected: it adds a dependency outside the stack, and it would hide the packet details the tests assert.

### No-publish check
A JUnit test reads every file under `src/main` and fails on calls or method references named `publish`, on `setWill`, and on Paho's `MqttTopic` and `MqttPublish`. It also checks its own patterns against samples, so that it cannot pass by matching nothing. Spring's `publishEvent` is not matched.

### Test configuration
`src/test/resources/config/application.properties` sets `ftdt.mqtt.enabled=false`. A file in `config/` adds to the main `application.properties` instead of replacing it. MQTT tests override it with their own properties. Browser tests already set the property.

## Risks / Trade-offs

- [The fake broker may accept what a real broker rejects] → the manual check runs the step's commands against Mosquitto 2.0.18, including a broker restart.
- [Paho 1.2.5 is old and its reconnect has edge cases] → reconnect, unanswered attempts and shutdown during reconnect are tested.
- [Two workarounds depend on Paho internals] → the version is fixed by the plan, and tests fail if either stops working.
- [Text scanning cannot see publishing through reflection or a library] → the wire-level test checks that no PUBLISH or will is sent in the tested lifecycle.
- [Processing on the callback thread limits throughput] → binding decision; step 08 measures it.
