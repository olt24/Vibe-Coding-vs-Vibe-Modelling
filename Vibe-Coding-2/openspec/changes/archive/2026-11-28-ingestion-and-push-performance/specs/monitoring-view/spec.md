# Spec Delta

## ADDED Requirements

### Requirement: Keeps up with frequent updates
The view SHALL keep up with twin updates every 200 ms and new activity every second: it SHALL show them by changing the cards, charts and schematic it has, without creating them anew, and handling an update SHALL take well under the 200 ms until the next.

#### Scenario: Many updates
- **WHEN** the view receives many successive updates of all six twins and their activity
- **THEN** the same cards, charts and schematic show the latest values

#### Scenario: Five tabs under load
- **WHEN** 5 tabs are open while 500 messages per second arrive
- **THEN** all five keep updating for as long as the load lasts
