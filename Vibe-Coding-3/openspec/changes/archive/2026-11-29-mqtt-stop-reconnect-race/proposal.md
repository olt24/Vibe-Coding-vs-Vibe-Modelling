# Proposal

## Why

A stopped MQTT subscriber can leave Paho's non-daemon reconnect timer thread running. A Linux CI build failed on it once (`stopsPromptlyWhileTheBrokerIsGoneAndStaysAway`), and it can fail again at random.

## What Changes

- Stopping the subscriber also ends a reconnect timer that the library creates during or shortly after the stop.
- A test reproduces the race every time.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No specified behaviour changes, so the change declares `skip_specs`.

## Impact

- Code: `ingestion/MqttSubscriber` and its test. No API, dependency or configuration change.
