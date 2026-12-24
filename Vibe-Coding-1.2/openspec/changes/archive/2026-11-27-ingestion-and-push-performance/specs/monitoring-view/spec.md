# Spec Delta

## ADDED Requirements

### Requirement: Keeps up with a busy line
While 500 messages per second arrive and 5 monitoring views are open, each view SHALL show at least 95 % of the live twin changes within 1 s of the message's arrival (PER-2), counting a change as shown when its value or a newer one is on the page. Cards, activity charts and the schematic SHALL be updated in place, not created again.

#### Scenario: Five open views
- **WHEN** 5 views are open while messages that change twin values arrive at 500 per second
- **THEN** in every view at least 95 % of the changes are shown within 1 s, and every view ends with the latest values

#### Scenario: Updated in place
- **WHEN** twins and activity change many times
- **THEN** the cards, their charts and the schematic's nodes are the same elements as before
