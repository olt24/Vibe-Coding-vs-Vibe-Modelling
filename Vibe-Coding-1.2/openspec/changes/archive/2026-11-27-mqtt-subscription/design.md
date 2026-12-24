# Design

## Context

See proposal.md. Step 02 provides `MessageProcessor.process(topic, payload, arrivalTime)`, which is synchronized, never throws for bad input but lets serious errors such as `OutOfMemoryError` through, and counts messages. PLAN.md Decisions "MQTT client", "MQTT session", "Ingestion threading" and "Configuration" are binding. Step 05 will have to restore twins before the subscription starts; step 18 does not touch MQTT; step 20 adds the full MAI-1 connection logging.

## Goals / Non-Goals

**Goals:** a connection that heals itself, and tests of its real network behaviour without a broker installation.

**Non-Goals:** TLS settings beyond what a broker URL expresses, a connection state history, the once-per-outage logging rules of step 20, any buffering between receipt and processing.

## Decisions

**Two classes.** `ingestion.MqttIngestion` owns the Paho `MqttAsyncClient` and its life cycle. `ingestion.MqttMessageCallback` implements `MqttCallbackExtended`: it takes the arrival time first, calls the processor on Paho's callback thread and catches every `Throwable`, including one thrown while logging it. It depends on a one-method interface, so a test can make processing throw anything.

**Life cycle.** `MqttIngestion` is a `SmartLifecycle`: it starts after all beans exist and stops before they are destroyed. Step 05 can therefore restore twins during bean creation, before any subscription. `start` only launches a daemon thread, so startup never waits for the broker. That thread repeats `connect` with a 1 s pause until the first success, also after a refused login, and then ends even if the link has dropped again; from then on Paho's automatic reconnect works. `connectComplete` subscribes after every connection, using the asynchronous call, which is safe inside a callback. A failed or refused subscription is logged as an error.

**Client settings.** `MemoryPersistence` (the default would write files to the working directory), MQTT 3.1.1 set explicitly (the default may fall back to 3.1), clean session, automatic reconnect with the maximum delay lowered from 128 s to 5 s so that a restarted broker is found quickly, connection timeout 10 s. The client identifier is `ftdt-` plus 16 random hex digits, within the 23 characters every 3.1.1 broker accepts. It does not draw from the seeded random source of step 20, which is for simulation and optimization.

**Shutdown and Paho's reconnect timer.** Found during implementation: Paho 1.2.5 cancels its `MQTT Reconnect` timer only after a successful reconnect or inside `reconnect()`, which starts another attempt. Neither `disconnectForcibly` nor `close` cancels it, so stopping while the broker is away left a non-daemon thread behind. On shutdown FT-DT therefore first turns automatic reconnect off on the options object Paho holds, so that a failing attempt cannot start a new timer, then disconnects, cancels the private `reconnectTimer` field by reflection and closes. The library version is fixed, and a test fails if a thread remains. Alternative: replace Paho's automatic reconnect with an own loop; rejected, because the PLAN.md Decision "MQTT session" requires automatic reconnect. Alternative: leave the thread; rejected, because it contradicts the clean shutdown requirement.

**Back pressure.** Processing is synchronous, so Paho acknowledges a QoS 1 message only after it has been applied. Nothing is queued in FT-DT; the broker holds what is not yet acknowledged.

**Configuration.** `config.MqttProperties` binds `ftdt.mqtt.{enabled,url,username,password}`; defaults are in `application.properties`. Spring maps `FTDT_MQTT_URL` and the like onto them. Its `toString` masks the password and any user info in the URL, and also masks a query string; log and error messages use only this masked URL. Credentials are sent only when the user name is not empty (MQTT 3.1.1 allows no password without one). A malformed URL fails startup with a message that shows it only masked: this is a configuration error, unlike an absent broker. A URL from which `java.net.URI` reads no host also counts as malformed, for example one with a non-numeric port or an underscore in the host name. Paho 1.2.5 accepts such a URL and then tries to patch the JDK URI class by reflection, which JDK 17 and later forbid, so every attempt would fail. Alternative: open `java.base/java.net` to Paho with a JVM option; rejected, because every way of starting FT-DT would need the option, and an underscore is not valid in a host name.

**Status.** `StatusController` returns a record built from `MqttIngestion.isConnected()` and `MessageProcessor.counts()`. The counts are read so that `received` is never smaller than `applied + ignored`.

**Stand-in broker for tests.** A small MQTT 3.1.1 server in the test sources handles CONNECT, SUBSCRIBE, PINGREQ, DISCONNECT and delivery to the client, records what the client sends, and can drop connections, stop and restart on the same port. This tests the protocol requirements (version, session, will, subscription, no publication) and reconnection with the real Paho client. Alternative: only a closed port and calls to the callback, which leaves those untested; an embedded broker library would be another dependency. The step's live check uses a real Mosquitto.

**No-publish guard.** A JUnit test scans every file under `src/main` for calls or method references named `publish`, for `setWill`, `MqttPublish` and for `getTopic(`, the other route to publishing in Paho.

**Test isolation.** `src/test/resources/config/application.properties` sets `ftdt.mqtt.enabled=false`. It adds to the main properties file instead of shadowing it, and keeps tests from receiving data from a broker on the developer's port 1883. Tests of MQTT enable it against their own broker or a closed port.

## Risks / Trade-offs

- [The stand-in broker could differ from real brokers] → it only has to observe the client; the live check uses Mosquitto 2.0.18.
- [A broker that refuses the subscription leaves the backend connected but without data] → logged as an error; `received` stays 0 in the status.
- [Paho's behaviour when closed during reconnection is poorly documented] → tests assert that shutdown is quick and leaves no client threads, both connected and not.
- [A dead network without a connection close is noticed only after the keep-alive interval] → Paho's default keep-alive applies.
- [The pattern scan cannot see publishing through reflection] → the stand-in broker also asserts that nothing is published.
