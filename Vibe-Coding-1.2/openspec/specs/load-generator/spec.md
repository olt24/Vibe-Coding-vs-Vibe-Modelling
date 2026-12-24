# load-generator Specification

## Purpose

Defines the load generator, a program separate from FT-DT that puts a fixed rate of line messages on a test broker, so that FT-DT's performance can be measured and the measurement repeated.

## Requirements

### Requirement: Load at a fixed rate
The load generator SHALL publish `rate` times `seconds` messages, taking the lines of recording M-1 in file order and starting again at the first after the last, those the backend ignores included. Topics, payloads and publication settings SHALL be those of the replay. Message n SHALL be due n ÷ `rate` seconds after the start, so that delays do not accumulate.

#### Scenario: Number and content
- **WHEN** the load runs at 500 messages/s for 600 s
- **THEN** 300,000 messages are published with QoS 1 and without retain: the 31,911 lines over and over, in file order

#### Scenario: Steady rate
- **WHEN** publishing one message takes longer than the interval between two
- **THEN** the following ones are published as soon as possible and later ones are again on the original timetable

#### Scenario: Lost connection
- **WHEN** the connection to the broker is lost and restored
- **THEN** no message is left out, and the overdue ones are not sent in one burst

### Requirement: Report of the load
At the end the load generator SHALL print the number of messages published, the number the broker acknowledged, the time taken and the rate achieved. It SHALL exit with code 0 only if every message was acknowledged and the run kept the requested rate, taking at most 1 % or 1 s longer than requested, whichever is more.

#### Scenario: Successful load
- **WHEN** all messages are published in time and acknowledged
- **THEN** it prints equal published and acknowledged numbers and exits with code 0

#### Scenario: Rate not kept
- **WHEN** publishing takes clearly longer than requested, for example because the broker is slow
- **THEN** it says that the rate was not kept and exits with a non-zero code

### Requirement: Load settings
The load generator SHALL run as `gradle :replay:loadTest` with the properties `brokerUrl`, `rate` and `seconds`, by default `tcp://localhost:1883`, 500 and 600. It SHALL start its timetable once the broker is reachable. An unusable setting SHALL end it with a non-zero code and a message naming the setting, without publishing.

#### Scenario: Defaults
- **WHEN** no property is given
- **THEN** it publishes 300,000 messages to `tcp://localhost:1883` at 500 per second

#### Scenario: Invalid rate
- **WHEN** `rate` or `seconds` is not a positive whole number
- **THEN** it names the property and publishes nothing
