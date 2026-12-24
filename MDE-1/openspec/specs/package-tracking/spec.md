# package-tracking Specification

## Purpose

Defines how the packages of an active simulation run are mirrored into persistent objects and shown in a tracking view with their statistics.

## Requirements

### Requirement: Packages are mirrored while a run is active
While a run is active, the run controller SHALL keep one `SimPackage` object per recent package of the engine, with the identifier, the colour, the machine holding it, the progress in percent and whether it is completed, and SHALL update them with every progress push.

#### Scenario: A package travels
- **WHEN** a package moves from one machine to the next during a run
- **THEN** its `SimPackage` shows the new machine and a higher progress, and no second object exists for it

### Requirement: At most MAX_PACKETS packages remain
At most `MAX_PACKETS` (100) `SimPackage` objects SHALL exist; they SHALL be the packages with the highest identifiers, and older ones SHALL be deleted.

#### Scenario: More than 100 packages
- **WHEN** 150 packages have been generated in a run
- **THEN** exactly 100 `SimPackage` objects exist and they have the 100 highest identifiers

### Requirement: Progress and machine of a package
The progress of a package SHALL be its number of transfers divided by 6 times 100, rounded down, and 100 when it is completed; the machine SHALL be the one holding it, or `HighBay01` when it is completed.

#### Scenario: Completed package
- **WHEN** a package is completed
- **THEN** its progress is 100 and its machine is `HighBay01`

### Requirement: Packages are cleared
All `SimPackage` objects SHALL be deleted when a run starts and when the application starts; the packages of an ended run stay until then.

#### Scenario: New run
- **WHEN** a new run starts after an earlier run left packages
- **THEN** the packages of the earlier run are gone

#### Scenario: Application start
- **WHEN** the application starts and `SimPackage` objects exist
- **THEN** they are deleted

### Requirement: Tracking view
While a run is active, the Simulation page SHALL list the packages, newest first, with ID, colour, current machine and progress, and SHALL show the packages per colour, the average lead time and the real throughput of the service singleton. While no run is active it SHALL show the hint "No run active" instead.

#### Scenario: A package appears
- **WHEN** a run is active and a package exists
- **THEN** the view contains a row with its ID, colour, machine and progress

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the view shows "No run active" and no rows
