# Spec Delta

## MODIFIED Requirements

### Requirement: Status endpoint
`GET /api/status` SHALL return 200 with the JSON body `{"status":"UP","mqtt":{"connected":...,"received":...,"applied":...,"ignored":...}}`. `connected` says whether FT-DT is connected to the broker now; the three numbers count the messages processed since start. `status` is `UP` whether or not the broker is connected.

#### Scenario: Status request
- **WHEN** a client sends `GET /api/status` before any message and without a broker
- **THEN** the response is 200 with `status` `UP`, `mqtt.connected` false and the three counts 0

#### Scenario: Connection and counts
- **WHEN** FT-DT is connected and has processed messages
- **THEN** `mqtt.connected` is true and the counts show the messages received, applied and ignored

#### Scenario: Connection lost
- **WHEN** the broker connection is lost
- **THEN** `mqtt.connected` is false until FT-DT has reconnected
