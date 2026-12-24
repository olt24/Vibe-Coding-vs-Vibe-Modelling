# Design

## Context

`MessageProcessor.process(topic, payload, arrivalTime)` exists, is synchronised and never fails on input; `counts()` returns the three counters. PLAN.md Decisions "MQTT client", "MQTT session", "Ingestion threading" and "Configuration" are binding. See proposal.md for motivation.

Reading Paho 1.2.5 showed: automatic reconnect does not apply to the first connect; its delay grows up to 128 s by default; `close()` does not cancel the reconnect timer; and the default persistence writes files into the working directory.

## Goals / Non-Goals

**Goals:** a connection that needs no attention, tested in `gradle build` without a broker or Docker.

**Non-Goals:** TLS settings beyond what an `ssl://` URL gives with the JVM defaults, MQTT 5, replay, deployment.

## Decisions

### One component: `MqttSubscriber` (`ingestion/`)
A `SmartLifecycle` bean owning one `MqttAsyncClient` with `MemoryPersistence`. `start()` only schedules the first attempt, so startup never waits for the broker. Step 05 restores twins before this lifecycle starts.
The asynchronous client is used so that no callback ever blocks on the client itself; subscribing from `connectComplete` with the blocking client risks a deadlock.

- **First connect:** a single daemon scheduler thread calls `connect` with a completion listener; on failure it schedules the next attempt after 2 s. The loop ends at the first success.
- **Later:** Paho's automatic reconnect, with `maxReconnectDelay` 4 s.
- **Subscribe:** in `connectComplete`, every time. If the subscribe fails or the broker refuses it (granted QoS 0x80), it is logged; a failure while still connected is retried after 2 s.
- **Messages:** `messageArrived` takes the arrival time from an injected `Clock`, calls the processor and catches every `Throwable`. It does nothing else. Paho acknowledges after it returns.
- **Connected:** `client.isConnected()`.
- **Stop:** end the retry loop, disconnect with a short timeout, then always call `disconnectForcibly` before closing. This is needed because Paho 1.2.5 cannot close a connecting client (`close(true)` throws `Connect already in progress`) and the attempt would still succeed after stop; a test reproduced that. As a backstop, a `connectComplete` that arrives after stop drops the connection. Stop must also work while an attempt or a reconnect is pending. A test showed that Paho's non-daemon reconnect timer thread survives `close()`; its only public cancel path (`reconnect()`) starts a new attempt, so stop calls the private `stopReconnectCycle()` by reflection, logs a warning if that is ever impossible, and a test asserts that the thread ends. (A JVM shutdown would end the thread anyway; closing only the application would not.)
- **Logging:** connect, loss, reconnect and the first failed attempt at INFO or WARN; repeated failed attempts at DEBUG, so an absent broker does not flood the log. The password is never logged.

### Settings
`MqttProperties` bound to `ftdt.mqtt` in `config/`, with the defaults written in `application.properties`; Spring's relaxed binding provides `FTDT_MQTT_URL` and the other environment variables. Connect options are built in one place: version `MQTT_VERSION_3_1_1`, clean session, automatic reconnect, no will; the user name is set only if non-empty, and the password only together with a user name, as MQTT 3.1.1 requires (a password alone is logged as ignored). The client ID is `ftdt-` plus 12 random hex digits (17 characters, within the 23 every 3.1.1 broker accepts) and does not use the seeded `Random` of later steps. An URL that Paho rejects fails startup with a message naming `ftdt.mqtt.url`.

### Status
`StatusController` returns a record `{status, mqtt:{connected, received, applied, ignored}}` from `MqttSubscriber.isConnected()` and one `counts()` call.

### Tests without a broker
`src/test/resources/config/application.properties` and the same file for `testApp` set `ftdt.mqtt.enabled=false`; this location adds to the main properties instead of replacing them. Connection behaviour is tested against `FakeBroker`, a small hand-written MQTT 3.1.1 server in the test sources that accepts one client, records CONNECT, SUBSCRIBE and every other packet type, answers with CONNACK, SUBACK and PINGRESP, delivers PUBLISH packets, and can be stopped and started on the same port. A closed port covers the absent broker.
Alternative: an embedded broker library — rejected, it adds a dependency outside the stack. Mocking the Paho client — rejected, it would not show what goes over the wire or how reconnect behaves.

### No-publish guard
A test reads every file under `src/main`, removes Java comments, and fails on a publish call or method reference (`publish(`, `::publish`) or on `setWill`, `MqttTopic` or `MqttPublish`. Spring's `publishEvent` does not match. The test also checks its own pattern against samples, so it cannot pass by matching nothing.

## Risks / Trade-offs

- [Cancelling the reconnect timer depends on a private method of Paho 1.2.5] → the version is pinned, and the test fails if a different version breaks it.
- [A source scan cannot catch publishing through reflection] → acceptable; `FakeBroker` additionally records that no PUBLISH packet is sent.
- [`FakeBroker` is not a real broker] → the manual check uses Mosquitto 2.0.18, including a broker restart.
