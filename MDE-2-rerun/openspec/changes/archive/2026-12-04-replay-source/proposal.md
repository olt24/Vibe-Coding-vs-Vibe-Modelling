# Proposal

## Why

FT-DT must be usable and testable without the physical line. A replay source that publishes the recording M-1 to an MQTT broker as the line did is needed before the backend subscribes (PLAN.md step 04, ING-6).

## What Changes

- A standalone Java program publishes M-1 to a configurable broker with the recorded topics, payloads, order, retain flags and spacing, repeating the file many times.
- It is configured from the environment, can be switched off, and survives broker restarts.
- The Eclipse Paho MQTT 3.1.1 client is added to the backend module.
- The recording reader replaces the ad-hoc field parsing in the recording acceptance test.

Not included: the backend subscription (step 05) and the container setup (step 23). The backend itself still never publishes.

## Capabilities

### New Capabilities

- `replay-source`: replaying the recording to an MQTT broker, its configuration and its behaviour on connection loss.

### Modified Capabilities

None.

## Impact

- Backend module: new package `ftdt.replay`, tests, one new dependency in `backend/build.gradle`.
- No change to the running backend, the model or the UI.
- SRS coverage: ING-6.
