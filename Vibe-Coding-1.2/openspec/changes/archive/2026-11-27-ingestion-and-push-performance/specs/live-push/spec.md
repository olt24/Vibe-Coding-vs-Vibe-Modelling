# Spec Delta

## ADDED Requirements

### Requirement: Delivery time with several clients
While 500 messages per second arrive and 5 clients are connected, each client SHALL receive at least 95 % of the live twin changes within 1 s of the message's arrival (PER-2). A change counts as received when the client has the changed value or a newer one of the same attribute (PLAN.md I-6).

#### Scenario: Five clients under load
- **WHEN** 5 clients are connected while messages that change twin values arrive at 500 per second
- **THEN** for every one of the 5 clients at least 95 % of the changes arrive within 1 s, and each client ends with the latest values

#### Scenario: One stalled client among them
- **WHEN** one more client has stopped reading, so that sending to it blocks
- **THEN** the 5 others still meet the 95 % within 1 s while the send is blocked, and messages keep being processed at their rate
