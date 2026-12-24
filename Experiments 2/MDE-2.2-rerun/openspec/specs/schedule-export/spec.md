# schedule-export Specification

## Purpose
Defines the CSV file with which all schedules are exported.

## Requirements

### Requirement: Export of all schedules
The scheduling overview SHALL offer all schedules as a download named `schedules.csv` with the unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified` and one row per schedule in the order of creation. The file SHALL be UTF-8 with line feeds as line ends and one at the end.

#### Scenario: No schedules
- **WHEN** the user exports while there is no schedule
- **THEN** the file holds the header line only

### Requirement: Fields of a row
Every field of a row SHALL be in double quotes with quotes inside doubled. The machine SHALL be its schedule key, the start `yyyy-MM-ddTHH:mm` in local time, units lower-case words and booleans `true` or `false`.

#### Scenario: AC-13 row
- **WHEN** the user exports after creating "Belt check" for conveyorBelt from date D, 30 minutes, every 1 week
- **THEN** the row reads `"conveyorBelt","Belt check","DT00:00","30","minutes","1","weeks","false"` with D as `yyyy-MM-dd`

#### Scenario: Quotes and separators
- **WHEN** a description holds a quote and a comma
- **THEN** the field is quoted and the quote doubled
