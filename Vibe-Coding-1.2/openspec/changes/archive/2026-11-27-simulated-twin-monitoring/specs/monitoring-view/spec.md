# Spec Delta

## MODIFIED Requirements

### Requirement: Attribute summary
A card showing a live twin SHALL summarise its machine's current attributes: a vacuum gripper's rotation with one decimal in degrees and its height and forward position in mm; unset enumeration values as "none"; false and zero values as such.

#### Scenario: Vacuum gripper
- **WHEN** a vacuum gripper has rotation 343.529…, height 54 and forward 0
- **THEN** its card shows 343.5°, 54 mm and 0 mm

#### Scenario: Unset values
- **WHEN** the sorting line has no detected colour and no ejection branch
- **THEN** its card shows both as "none"

#### Scenario: Each type
- **WHEN** a card shows a sorting line, conveyor belt, multi-processing station or high bay
- **THEN** it summarises that type's attributes with their current values

#### Scenario: Simulated twin
- **WHEN** a card shows a simulated twin, which has no Table 3.1 attributes
- **THEN** it summarises instead the Table 4.2 state name and the held package with ID and colour, or "none" (PLAN.md I-8)

### Requirement: Source of the data
The view SHALL state at all times whether it shows live twins or simulated twins (MON-5), naming the run for simulated ones, and the two statements SHALL look clearly different.

#### Scenario: Label
- **WHEN** the monitoring view is open without an active run
- **THEN** it states that the cards show live twins

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** it states that simulated twins of that run are shown, and no longer that live ones are

## ADDED Requirements

### Requirement: Simulated twins during a run
While a run is active, the cards and the schematic SHALL show the simulated twins only: state, summary and activity chart (MON-5). They SHALL switch by themselves when a run starts or ends anywhere, keeping the same cards. After the run they SHALL show the live twins with their current values and live activity, which went on updating throughout (ING-9).

#### Scenario: Run starts
- **WHEN** a run starts while the view is open
- **THEN** every card and the schematic show that run's simulated states, without a reload

#### Scenario: Live messages during a run
- **WHEN** messages change live twins during a run
- **THEN** cards and schematic do not change because of them

#### Scenario: Run ends
- **WHEN** the run ends or is stopped
- **THEN** they show the live twins, including the changes made during the run

#### Scenario: Connection lost during a run
- **WHEN** the connection is lost during a run
- **THEN** the simulated values stay, labelled as simulated and marked as outdated

### Requirement: Packages in the schematic
While simulated twins are shown, the schematic SHALL draw each package in the line at the machine holding it, in the package's colour and with its ID, and a legend beside it SHALL name each drawn package's ID, colour and machine (MON-2). Both SHALL follow the run. A completed package SHALL be in neither. While live twins are shown, neither packages nor a legend SHALL appear.

#### Scenario: Window width
- **WHEN** the window is 1024 px wide or wider
- **THEN** the legend stands beside the schematic; in a window too narrow for both it stands below, and the page does not scroll sideways

#### Scenario: Package and legend
- **WHEN** a simulated machine holds package 4, which is BLUE
- **THEN** a blue package marked 4 is drawn at that machine, and the legend names package 4, BLUE and the machine

#### Scenario: Package moves
- **WHEN** a package moves to the next machine
- **THEN** it is drawn there instead, and the legend names that machine

#### Scenario: White package
- **WHEN** a WHITE package is drawn
- **THEN** it has an outline that sets it off from the machine, and the legend says WHITE

#### Scenario: No package
- **WHEN** no simulated machine holds a package
- **THEN** none is drawn, and the legend says that none is in the line

#### Scenario: Run ends
- **WHEN** the run ends
- **THEN** the packages and the legend are gone

### Requirement: Machine details during a run
While a run is active, the machine details SHALL show the simulated twin's state, Table 4.2 state name, held package, overload as a percentage of `HEAT_THRESHOLD` and overheating counter, and below them every Table 3.1 attribute with its live value, `state` included, under a heading that says these are live values (MON-3, PLAN.md I-8). Open details SHALL follow the run and its start and end.

#### Scenario: Overload and counter
- **WHEN** the details are opened during a run for a machine with heat level 7 that has overheated once
- **THEN** they show an overload of 35 % and an overheating counter of 1

#### Scenario: Live values during a run
- **WHEN** a message changes a live twin while its details are open during a run
- **THEN** the live part shows the new value and the simulated part is unaffected

#### Scenario: Run ends while open
- **WHEN** the run ends while details are open
- **THEN** they show the live state and attributes only, without overload, counter or package
