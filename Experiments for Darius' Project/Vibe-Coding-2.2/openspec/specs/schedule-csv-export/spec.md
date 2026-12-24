# schedule-csv-export Specification

## Purpose
Defines the schedules.csv export: header, quoting, field formats and download as an attachment.

## Requirements

### Requirement: CSV export
`GET /api/schedules/export` SHALL answer an attachment `schedules.csv` in UTF-8 without BOM with `\n` line ends: the header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified` without quotes, then one row per schedule in creation order with every field in double quotes and inner double quotes doubled, the machine as schedule key and `startTime` as `yyyy-MM-ddTHH:mm`.

#### Scenario: AC-13 row
- **WHEN** the schedule "Belt check" for conveyorBelt from D, 30 minutes, every 1 week is exported
- **THEN** its row reads `"conveyorBelt","Belt check","DT00:00","30","minutes","1","weeks","false"` with D as yyyy-MM-dd

#### Scenario: Quotes
- **WHEN** a description is `say "hi", ok`
- **THEN** its field reads `"say ""hi"", ok"`

#### Scenario: No schedules
- **WHEN** no schedule exists
- **THEN** the file holds only the header line
