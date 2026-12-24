# Design

## Context

A line message passes mosquitto, Paho's single callback thread and `MessageProcessor`, which only marks changed machines for the push and for the snapshot writer. Database writes and each client's sends run on other threads. Twin changes are pushed every 200 ms with the latest values (PLAN.md I-6), so at 500 messages/s many values are never sent. Reading the code shows no obvious bottleneck; this change measures. The `replay` subproject already has the M-1 reader and a QoS 1 publisher with at most 1,000 unacknowledged messages. All 31,911 lines of M-1 are under `PLC/`, so all of them reach the backend.

## Goals / Non-Goals

**Goals:**
- Measurements that would fail if a target were missed.
- Automated PER-2 checks in `gradle build`; PER-1 repeatable with one command against a running system.

**Non-Goals:**
- Finding the highest rate FT-DT can take.
- Performance of simulation, optimization and stored runs (PER-3 to PER-5).
- A guard that stops the load generator from reaching a real line broker; it cannot tell one apart. The default is `localhost` and the README warns.

## Decisions

### The load generator
A `LoadGenerator` beside `Replayer`, using the same `Recording`, `MessageSink` and `ReplayClock`, so that its timetable can be tested without waiting. Message n is due at `start + n * 1e9 / rate`, computed from n each time. As in the replay, time lost to restoring a connection moves the start. `Replayer` is not extended: its timetable comes from the recording.

`MqttPublisher` counts acknowledgements from Paho's delivery callback. Reporting "published" as "acknowledged" after waiting for the pending ones would print a number that was never counted.

The Gradle task is a `JavaExec` in `replay/build.gradle` that passes the three properties and the recording's path as arguments. The program validates them, as the replay does its settings.

### What "a change arrived" means
Under I-6 an intermediate value need not be shown, so a change counts as arrived when the receiver has its value or a newer one. To be able to say which that is, the tests send running numbers k = 1, 2, 3 … into three attributes that can carry them: `HighBay01.horizontal` (raw counts) and the two vacuum grippers' `height` (sending 15·k gives k mm). Receiving k settles every change up to k at that moment. A change never settled counts as late. Boolean signals and ignored signals fill the rest of the 500 messages/s, since the line's load is mostly those.

Alternative: time only the values that are actually sent. Rejected: it leaves out the replaced ones, which are the ones that waited longest.

### The push tests
They run the whole application on a random port and call `MessageProcessor` directly, on an absolute timetable of 500 per second for 10 s. Arrival is read just before the call; receipt when the client's handler gets the message. Each client has to reach the 95 % by itself.

For the stalled client, a raw socket completes the handshake and never reads. At normal traffic the operating system's buffers may take longer to fill than the test runs, so the test also takes activity samples very often until the backend disconnects that client. The disconnect is the proof that a send to it was really blocked (it happens 5 s after blocking), so the test requires it during the load and evaluates the changes of those 5 s separately. A fake-session test of the same property already exists; this one uses the real server.

### The browser test
Five pages, each in its own browser context. In each, a `MutationObserver` notes the three running numbers as shown, timestamped in the following animation frame, which is when the change is about to be painted. Browser and test run on one host, so `Date.now()` and `System.currentTimeMillis()` are the same clock. Before the load the test tags the card, chart and schematic elements, and afterwards looks for the tags. It is a Playwright test, so `gradle build` runs it and CI (`-x testApp`) does not.

### The 10-minute run
`gradle composeUp` with the replay off, plus a Compose override file kept outside the repository that pins broker and backend to CPUs 0 to 3 (`cpuset`) and limits the backend to 8 GB, so that the JVM sizes itself as on the target host. The limits must be there when the containers are created: the JVM reads them at start. The load generator and the browsers stand for the line and the users and run outside the limit. Five headless tabs are watched for the whole run: how long each goes without an update, whether it ever reports a lost connection, and whether at the end it shows the same states and values as a newly opened page, whose states are compared with `GET /api/twins`.

## Risks / Trade-offs

- [Timing tests are flaky on a loaded machine] → the limits are the requirement's own (1 s against a 200 ms cycle), and the new tests are repeated several times during apply.
- [A test that can never fail] → each latency test is run once against a deliberately slowed push and has to fail.
- [Four pinned CPUs of this host are not the target host's cores] → the README states the host and the limits with the results.
- [Duplicates after a lost connection would raise `received` above 300,000] → at least once is what QoS 1 gives; the exact count is claimed for an undisturbed run.
