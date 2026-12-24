# Spec Delta

## MODIFIED Requirements

### Requirement: Acceptance values
The engine SHALL produce the expected values of SRS chapter 7 for AC-2 to AC-6, with every multiplier 1 unless a criterion says otherwise, within its tolerances: package counts ± max(1, 5 %), energies and times ± 5 %, overheating events ± 1 per machine. Neither the tolerances nor any duration of the model may be changed to meet them.

#### Scenario: AC-2
- **WHEN** a run with T = 5 min and g = 5 reaches its end
- **THEN** 1 package is expected, generated and completed, the average lead time is 173.28 s, the total energy 16.88 Wh, the energies in process order 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh, the processed steps 1, 1, 1, 2, 1, 1, and nothing overheats

#### Scenario: AC-3
- **WHEN** a run with T = 10 min and g = 3 reaches its end
- **THEN** 4 packages are expected and generated, 3 completed, the total energy is 39.78 Wh and nothing overheats

#### Scenario: AC-4
- **WHEN** a run with T = 60 min and g = 1.5 reaches its end
- **THEN** 40 packages are expected, 36 generated and 33 completed, the packages per hour are 36, the real throughput 36.00 per hour, the real time per package 1.67 min, the total energy 293.40 Wh, and there are 2 overheating events, both at `VacuumGripper01`

#### Scenario: AC-5
- **WHEN** a run with T = 150 min and g = 1.0 reaches its end
- **THEN** 150 packages are expected, 86 generated and 83 completed, the packages per hour are 36, 34 and 16, the total energy is 731.10 Wh and the overheating events in process order are 0, 1, 1, 5, 1 and 1

#### Scenario: AC-6
- **WHEN** a run with T = 1440 min, g = 2.5 and the multiplier 2.0 for both vacuum grippers reaches its end
- **THEN** 576 packages are expected, generated and completed, the total energy is 5578.14 Wh and the overheating events in process order are 0, 4, 4, 32, 4 and 4
