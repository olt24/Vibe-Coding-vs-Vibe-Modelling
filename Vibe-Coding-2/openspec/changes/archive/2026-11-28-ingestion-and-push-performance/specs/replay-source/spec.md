# Spec Delta

## ADDED Requirements

### Requirement: Load generator
Subproject `replay` SHALL offer a load generator, run as `gradle :replay:loadTest -PbrokerUrl=<url> -Prate=<per second> -Pseconds=<duration>` (defaults `tcp://localhost:1883`, 500 and 600). It SHALL publish rate × seconds messages at that fixed rate: the lines of M-1 in file order, starting again after the last, none left out, each as the replay publishes it. `gradle build` SHALL NOT run it.

#### Scenario: Default load
- **WHEN** it runs with its defaults against a broker that keeps up
- **THEN** it publishes 300,000 messages evenly over 600 s, among them the lines that FT-DT ignores

#### Scenario: Cycle
- **WHEN** more messages are due than M-1 has lines
- **THEN** it continues with the first line

### Requirement: Load report
The load generator SHALL print how many messages it published and how many the broker acknowledged. It SHALL exit successfully only if both equal rate × seconds and it held the rate, and otherwise SHALL exit with a failure that says why. An unusable setting SHALL make it fail with a message naming it.

#### Scenario: All acknowledged
- **WHEN** the broker acknowledges every message and the rate is held
- **THEN** the report shows both counts equal to rate × seconds, and the task succeeds

#### Scenario: Rate not held
- **WHEN** the broker accepts messages more slowly than the rate, so that publishing takes more than 2 s longer than asked
- **THEN** the task fails and says that the rate was not held, with the counts

#### Scenario: Connection lost
- **WHEN** the broker cannot be reached or the connection is lost
- **THEN** the task fails and says why, with the counts so far
