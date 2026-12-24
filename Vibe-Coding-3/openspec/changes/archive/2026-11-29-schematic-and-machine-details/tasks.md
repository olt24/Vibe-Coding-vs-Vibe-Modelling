# Tasks

## 1. Schematic

- [x] 1.1 Move the state colours into CSS custom properties used by the card. Verify: `gradle testFrontend` passes, including the card's computed colours
- [x] 1.2 Add `SchematicComponent` with Karma tests: six machines with `VacuumGripper01` once; E1 to E6 each with an arrow that starts at its source and ends at its target; computed grey, green and red with the state written; updates in place; no state without a twin; no overlapping nodes or labels. Verify: `gradle testFrontend` passes
- [x] 1.3 Show the schematic in the monitoring view, marked stale with the cards, with Karma tests. Verify: `gradle testFrontend` passes

## 2. Machine details

- [x] 2.1 Add the attribute table and formatting with Karma tests for all five types: names and order of Table 3.1, units, `false`, 0, `none` and a missing value. Verify: `gradle testFrontend` passes
- [x] 2.2 Add `MachineDetailsComponent` with Karma tests that the dialog lists every attribute for each of the five types with name, state and values, updates while open, and shows the connection notice. Verify: `gradle testFrontend` passes
- [x] 2.3 Open the dialog from the card (click and "Details" button), with Karma tests: one dialog per click, the right machine, closing; adjust the step 06 no-button test. Verify: `gradle testFrontend` and `gradle buildFrontend` pass without new warnings

## 3. Browser tests and documentation

- [x] 3.1 Add the browser tests: a processed `isExecuting` turns the schematic node green and updates the open dialog without a reload; keyboard open and close; for all six machines the dialog's attribute names equal those of `/api/twins`. Verify: `gradle testApp` passes
- [x] 3.2 Describe the schematic and the details in `README.md`. Verify: the description matches the running UI

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, and start `gradle bootRun`. Verify: both pass; the UI shows the schematic
- [x] 4.2 With `gradle composeUp` and the replay, over more than one pass compare each schematic machine's colour and word with its card at every change, and open a details dialog while values change; check screenshots. Verify: no mismatch, the colours change, the dialog updates; then stop the system and leave other projects' Docker data unchanged

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
