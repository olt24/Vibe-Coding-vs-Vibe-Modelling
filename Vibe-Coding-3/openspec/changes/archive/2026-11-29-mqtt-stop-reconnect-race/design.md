# Design

## Context

`MqttSubscriber.stop()` already cancels Paho 1.2.5's reconnect timer through the private `stopReconnectCycle()`. The library's bytecode shows why that can be too early: `ClientComms.shutdownConnection` marks the client disconnected before it calls `connectionLost`, and that call ends in `startReconnectCycle()`, which creates the timer without a lock. A reconnect attempt that fails creates or schedules one too. If either happens after the cancel, the timer's thread stays for good: its next attempt fails on the closed client and nothing cancels it. PLAN.md Decision "MQTT session" requires the library's automatic reconnect.

## Goals / Non-Goals

**Goals:**
- No reconnect timer outlives a stop, and a stop takes no longer than before.

**Non-Goals:**
- Replacing the library's reconnect, or changing how a running subscriber reconnects.

## Decisions

### Cancel again for a while after the stop
After its first cancel, `stop()` starts a daemon thread that cancels again every 100 ms for 5 s. A late timer is created within moments of the stop, by threads of a connection that is being torn down, and its first attempt comes 1 s later at the earliest. If the private method cannot be called, that is logged once and the thread ends.
Alternatives: our own reconnect loop instead of the library's — against the binding decision. Waiting in `stop()` for the library's threads — it offers no way to find or join them, and every stop would be slower. Cancelling once after a delay — the same race, only rarer.

### Reproducing it
A package-private hook runs at the end of the subscriber's `connectionLost`, which the library calls just before it creates the timer on the same thread. A test holds it there, stops the subscriber, releases it, waits longer than a late timer takes to appear and be cancelled, and requires that no timer thread exists. Without the fix it fails every time.

## Risks / Trade-offs

- [A timer created more than 5 s after the stop would survive] → the threads that can create it belong to a connection that the stop has just torn down; process exit ends the thread anyway.
