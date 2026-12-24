# Design

## Context

See proposal.md for motivation. The "MQTT client", "MQTT reconnect", "Connection settings" and "Broker tests" decisions of `PLAN.md` and Interpretations I-10 to I-13 apply and are not repeated.

Observed:

- `umlp.backendrte.service.mqtt.MqttService` (artifact `umlp.umlp-rte:backend:7.9.0-SNAPSHOT`) has a protected `Mqtt5BlockingClient client`, no Spring annotations, and a `connect(user, password)` with fixed port 1883, filter `#` and a random client ID, whose callback deserialises messages into backend commands and executes them.
- The HiveMQ client is not on the backend's runtime classpath.
- A simulation of the parsing rules over M-1 reaches the accepted counts of step 05 exactly only if signals without a rule in Table 3.1 are accepted with text values: `command` and `command_feedback` (122 messages) carry texts. All other signals of Table 3.1 occur with the expected type. `machine_feedback` values are JSON texts with three string fields. The largest payload has 603 bytes.
- SLF4J has no usable binding. `de.se_rwth.commons.logging.Log` prints info, warn and error, but keeps every warning and error in a list in memory.
- Program arguments stop the backend (Spring Shell, see the project notes); environment variables work.

## Goals / Non-Goals

**Goals:**

- Parsing, queueing and retry rules testable without a broker; reconnect behaviour testable without restarting a container.
- A clean point where step 05 plugs in its consumer.

**Non-Goals:**

- Changing monitored machines, counters, totals, health score or status lines (step 05).
- TLS, authentication, or any publishing.
- Changing the Spring Shell behaviour.

## Decisions

**Package `dtps.ingestion`, all classes erased from JSweet.**
- `MqttSettings`: the five settings, validated; builds from the property texts.
- `SignalEvent` (machine topic, signal, value, arrival time as `System.nanoTime()`) with a sealed `SignalValue`: flag, integer, text, feedback, unreadable.
- `MessageParser`: pure. Built with the topics of the registered machines. Returns *accepted* (with an optional problem to warn about, for unreadable `isExecuting`), *ignored* or *rejected*, each with its reason, so that the log level of I-11 is testable without capturing logs.
- `EventDispatcher`: one thread, an unbounded `LinkedBlockingQueue`, a consumer callback. It catches everything the consumer throws, logs it and continues. It exposes the queue length for step 05.
- `LineMqttService`: connection, subscription, and wiring of parser and dispatcher.

**The parser knows the signals' types by name.** Table 3.1's signal names are unique across machine types, so one table of boolean signals, integer signals and `machine_feedback` is enough. A signal outside it accepts boolean, integer or text; null, fractions, objects and arrays are invalid everywhere. An integer is a JSON number without fraction or exponent that fits 64 bits. This reading of ING-5 for unlisted signals ("a valid message of a signal not in Table 3.1 counts", I-10) is the one that yields the step 05 counts.

**Order of checks.** Topic first, so that foreign traffic stays at debug level whatever its payload; then the size limit; then UTF-8 (strict decoding, no replacement characters), JSON (one object, nothing after it) and type.

**Machine topics are a snapshot taken at start**, after registration. The receiving thread then never touches domain objects. Machines do not change while the backend runs.

**Each subscription brings its own consumer; HiveMQ's resubscription is off.** The connected listener subscribes with the callback that receives the messages. Changed while applying task 2.4: the first design registered one publish consumer for the life of the client, expecting it to survive reconnects. The broker test showed that it does not: HiveMQ drops all consumers when a session ends, which with a clean session happens at every disconnect, so after a reconnect the subscription was confirmed but no message arrived. Because the old consumer is gone and HiveMQ does not resubscribe by itself, there is exactly one consumer at a time. The broker test checks exactly-once delivery across two reconnects.

**Subscription QoS 2**, so that delivery is only limited by the publisher's QoS.

**Retries.** The first connect is asynchronous, so the server start never waits for the broker. The disconnected listener schedules another attempt through HiveMQ's reconnector while the service has scheduled fewer retries than the limit since the last successful connection, and never after the application itself disconnected. The service counts the retries itself (changed while applying task 2.3): the reconnector's attempt count includes the first attempt as long as no connection ever succeeded, but not the lost connection afterwards, so using it gave only 4 retries at start. Both cases are tested. This yields the first attempt plus up to 5 retries. The interval is the pause after a failure, so attempts are as far apart as the interval plus the time an attempt takes to fail. The service disconnects when the application context closes.

**The inherited `connect` is never called.** Besides its fixed settings, it would let anyone who can publish to the broker execute backend commands.

**Logging uses `java.util.logging`** in this package: debug is `FINE` (hidden by default), warnings and errors `WARNING` and `SEVERE`, progress `INFO`. Alternative: MontiGem's `Log`; rejected here, because it would keep one finding in memory for every invalid message of a live line. Logged topics and reasons are shortened and stripped of control characters, because they come from outside.

**Correction of step 03.** The start-up line there uses `Log.warn` with a comment that the backend shows no info messages. That was never checked and `Log` does print info. It is verified in the running backend and, if so, the line becomes an info message.

**Settings.** The five properties stand in `application.properties`. They are injected as texts and parsed by `MqttSettings`, which accepts `tcp://host[:port]` (default port 1883), a non-blank client ID, a valid topic filter, an interval above 0 and an attempt limit of 0 or more. Environment variables override them (`DTPS_MQTT_URL`, `DTPS_MQTT_CLIENT_ID`, and so on).

**Tests.** In `backend/src/test/java`, since nothing here needs the domain: parser rules, settings, dispatcher, and M-1 through the parser. Without a broker, a local server that closes every connection counts the attempts exactly. With the broker (skipped by assumption otherwise), under a topic prefix of their own: valid, invalid and oversized messages, and a small relay between client and broker that cuts and restores the connection to check renewed subscription, exactly-once delivery and the new attempt count. A source test keeps publish calls out of `backend/src/main`. Test code publishes (I-13).

## Risks / Trade-offs

- [The queue has no limit, so a consumer that stays slower than the line would use ever more memory] → Required by `PLAN.md`; the queue length is exposed and step 05 logs it.
- [After the last failed attempt the backend never reconnects until restarted] → Required (I-12); the error log says so.
- [Reconnecting makes the broker send retained messages again, which then count again] → Normal MQTT behaviour; they are real messages of the line's current values.
- [Two backends with the same client ID push each other off the broker] → The client ID is configurable; one DTPS is the intended use.
- [`java.util.logging` writes in another format than MontiGem's messages] → Accepted for the bounded memory use.
