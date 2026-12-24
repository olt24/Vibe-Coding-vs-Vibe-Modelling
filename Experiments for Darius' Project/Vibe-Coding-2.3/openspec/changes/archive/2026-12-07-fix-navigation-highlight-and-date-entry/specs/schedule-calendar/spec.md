# Spec Delta

## ADDED Requirements

### Requirement: Unambiguous start dates
The start-date fields for creating and editing a schedule SHALL show dates as yyyy-MM-dd and accept typed dates only in that form. Any other text, or a date that does not exist, SHALL be reported and save nothing.

#### Scenario: Typed date
- **WHEN** the user types 2027-03-05
- **THEN** the schedule starts on 5 March 2027

#### Scenario: Ambiguous text
- **WHEN** the user types 05.03.2027, 3/5/2027 or 2027-02-30
- **THEN** a message asks for a date as yyyy-MM-dd and nothing is created
