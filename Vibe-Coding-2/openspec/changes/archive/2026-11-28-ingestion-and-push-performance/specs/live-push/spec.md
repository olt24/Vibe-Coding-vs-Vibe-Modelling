# Spec Delta

## ADDED Requirements

### Requirement: Changes reach clients in time
With up to 5 connected clients and 500 messages per second, at least 95 % of live twin changes SHALL reach every client within 1 s of the message's arrival (PER-2). A change reaches a client when the client receives its value or a newer one of the same attribute (I-6). A change that never reaches a client counts as late.

#### Scenario: Five clients under load
- **WHEN** 5 clients are connected while messages change twins at 500 per second
- **THEN** for each client at least 95 % of the changes arrive within 1 s, and each client ends with the final values

#### Scenario: One of them stops reading
- **WHEN** one of the 5 clients stops reading its network connection under that load
- **THEN** the other 4 still get at least 95 % of changes within 1 s, messages are applied without delay, and the backend ends the stalled connection
