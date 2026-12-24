# Spec Delta

## ADDED Requirements

### Requirement: Unexpected failure of a slot
If a slot fails for an unforeseen reason, it SHALL end as a permanent failure with the reason `<slot machine name>: Internal error`: in ERROR, keeping the results reached, with its fatal and end lines logged. The backend and other runs SHALL carry on.

#### Scenario: Failure in the middle of a batch
- **WHEN** a slot fails unexpectedly after one workpiece
- **THEN** it is in ERROR, its log ends with `Fatal error: Internal error` and `Slot ended: 1/3 workpieces`, and its result counts one workpiece
